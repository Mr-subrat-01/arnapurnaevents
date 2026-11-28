import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

// Load .env.local if CLOUDINARY_URL is not already in process.env
const envPath = path.resolve(process.cwd(), ".env.local");
if (!process.env.CLOUDINARY_URL && fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const match = line.match(/^([^#=]+)=(.*)$/);
    if (match) process.env[match[1].trim()] = match[2].trim();
  }
}

const rawUrl = process.env.CLOUDINARY_URL;
if (!rawUrl) {
  console.error("Missing CLOUDINARY_URL in environment or .env.local");
  process.exit(1);
}

const parsed = new URL(rawUrl);
const apiKey = parsed.username;
const apiSecret = parsed.password;
const cloudName = parsed.hostname;

const publicDir = path.resolve(process.cwd(), "public");
const files = [];

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (/\.(webp|png|jpe?g)$/i.test(entry.name)) {
      files.push(full);
    }
  }
}

walk(publicDir);

async function uploadFile(filePath) {
  const rel = path.relative(publicDir, filePath).replace(/\\/g, "/");
  const noExt = rel.replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9/_-]+/g, "-");
  const publicId = `arnapurna-events/${noExt}`;
  const timestamp = Math.floor(Date.now() / 1000).toString();

  const toSign = `overwrite=true&public_id=${publicId}&timestamp=${timestamp}${apiSecret}`;
  const signature = crypto.createHash("sha1").update(toSign).digest("hex");

  const form = new FormData();
  const buffer = fs.readFileSync(filePath);
  const ext = path.extname(filePath).slice(1).toLowerCase();
  const mime = ext === "jpg" ? "image/jpeg" : `image/${ext}`;

  form.append("file", new Blob([buffer], { type: mime }), path.basename(filePath));
  form.append("api_key", apiKey);
  form.append("timestamp", timestamp);
  form.append("public_id", publicId);
  form.append("overwrite", "true");
  form.append("signature", signature);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
    { method: "POST", body: form }
  );
  const data = await res.json();
  if (!res.ok) {
    throw new Error(`Upload failed for ${rel}: ${JSON.stringify(data)}`);
  }

  return {
    localPath: `/${rel}`,
    url: `https://res.cloudinary.com/${cloudName}/image/upload/f_auto,q_auto/v${data.version}/${data.public_id}`,
  };
}

const results = {};
for (const file of files) {
  const { localPath, url } = await uploadFile(file);
  results[localPath] = url;
  console.log(`Uploaded ${localPath} -> ${url}`);
}

const outFile = path.resolve(process.cwd(), "lib/cloudinary-images.json");
fs.writeFileSync(outFile, JSON.stringify(results, null, 2) + "\n");
console.log(`\nSaved ${Object.keys(results).length} URLs to lib/cloudinary-images.json`);
