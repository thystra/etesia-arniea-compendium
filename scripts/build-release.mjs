import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { compilePack } from "@foundryvtt/foundryvtt-cli";
import { planFolders, stagePack } from "./compendium-folders.mjs";
import os from "node:os";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const outRoot = path.join(root, "dist", "etesia-arniea-compendium");
const versionArg = process.argv.find((a) => a.startsWith("--version="));
const tagArg = process.argv.find((a) => a.startsWith("--tag="));
const version = versionArg ? versionArg.split("=")[1] : JSON.parse(await fs.readFile(path.join(root, "module.json"), "utf8")).version;
const tag = tagArg ? tagArg.split("=")[1] : `v${version}`;

await fs.rm(path.join(root, "dist"), { recursive: true, force: true });
await fs.mkdir(outRoot, { recursive: true });
for (const entry of ["assets", "styles"]) await fs.cp(path.join(root, entry), path.join(outRoot, entry), { recursive: true });
await fs.mkdir(path.join(outRoot, "scripts"), { recursive: true });
await fs.copyFile(path.join(root, "scripts", "etesia.mjs"), path.join(outRoot, "scripts", "etesia.mjs"));

const manifest = JSON.parse(await fs.readFile(path.join(root, "module.json"), "utf8"));
const plans = planFolders(root, manifest);
const staging = await fs.mkdtemp(path.join(os.tmpdir(),"etesia-packs-"));
try {
  await fs.mkdir(path.join(outRoot,"packs"),{recursive:true});
  for (const pack of manifest.packs) {
    let source = path.join(root,"src","packs",pack.name);
    if (plans.has(pack.name)) {
      source=path.join(staging,pack.name);
      stagePack(root,pack.name,plans.get(pack.name),source);
    }
    await compilePack(source,path.join(outRoot,pack.path));
  }
} finally {
  await fs.rm(staging,{recursive:true,force:true});
}

manifest.version = version;
manifest.manifest = `https://github.com/thystra/etesia-arniea-compendium/releases/latest/download/module.json`;
manifest.download = `https://github.com/thystra/etesia-arniea-compendium/releases/download/${tag}/etesia-arniea-compendium-v${version}.zip`;
await fs.writeFile(path.join(outRoot, "module.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log(`Built ${manifest.title} v${version} at ${outRoot}`);
