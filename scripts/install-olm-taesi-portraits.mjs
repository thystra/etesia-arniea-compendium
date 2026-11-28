import fs from "node:fs";
import path from "node:path";
const dir="src/packs/olm-taesi-actors";
for(const f of fs.readdirSync(dir).filter(x=>x.endsWith(".json"))){const p=path.join(dir,f), a=JSON.parse(fs.readFileSync(p,"utf8"));const img=a.img.replace(/\.svg$/,".webp");if(img===a.img||!fs.existsSync(img.replace("modules/etesia-arniea-compendium/","")))continue;a.img=img;a.prototypeToken.texture.src=img;fs.writeFileSync(p,JSON.stringify(a,null,2)+"\n");console.log("Updated "+a.name);}
