import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";

const folderId = (pack, name) => createHash("sha256").update("etesia-folder:"+pack+":"+name).digest("hex").slice(0,16);
const collection = {Actor:"actors",Item:"items",JournalEntry:"journal"};
const read = file => JSON.parse(fs.readFileSync(file,"utf8"));
const sourceFiles = dir => fs.readdirSync(dir).filter(file=>file.endsWith(".json")).sort();

export function verifyPackFolders(manifest) {
  const seen = new Set();
  const known = new Set(manifest.packs.map(p=>p.name));
  function visit(nodes, depth) {
    if (depth>3 && nodes.length) throw new Error("Pack folder hierarchy exceeds three levels");
    const names = new Set();
    for (const node of nodes) {
      if (names.has(node.name)) throw new Error("Duplicate sibling folder "+node.name);
      names.add(node.name);
      for (const p of node.packs) {
        if (!known.has(p)||seen.has(p)) throw new Error("Unknown or duplicate pack folder assignment: "+p);
        seen.add(p);
      }
      visit(node.folders,depth+1);
    }
  }
  visit(manifest.packFolders,1);
  for(const p of known) if(!seen.has(p)) throw new Error("Pack missing from hierarchy: "+p);
}

export function planFolders(root, manifest) {
  verifyPackFolders(manifest);
  const config = read(path.join(root,"src","compendium-folders.json"));
  const plans = new Map();
  for (const [packName, groups] of Object.entries(config)) {
    const pack = manifest.packs.find(p=>p.name===packName);
    if (!pack || !collection[pack.type]) throw new Error("Unknown folder pack: "+packName);
    const dir = path.join(root,"src","packs",packName);
    const folderNames = new Set(groups.map(([name])=>name));
    if (folderNames.size !== groups.length) throw new Error("Duplicate folder name in "+packName);
    const parentByName = new Map(groups.map(([name,,parent])=>[name,parent??null]));
    for (const [name,parent] of parentByName) {
      let cursor=parent, depth=1; const seen=new Set([name]);
      while(cursor) {
        if(!folderNames.has(cursor)||seen.has(cursor)||++depth>3) throw new Error("Invalid folder parent or depth: "+packName+"/"+name);
        seen.add(cursor); cursor=parentByName.get(cursor);
      }
    }
    const folders = groups.map(([name,pattern,parent],i)=>{
      const id=folderId(packName,name);
      return {id,pattern:new RegExp(pattern),doc:{_id:id,_key:"!folders!"+id,name,type:pack.type,folder:parent?folderId(packName,parent):null,sorting:"a",sort:(i+1)*100000,color:null,description:"",flags:{}}};
    });
    if(new Set(folders.map(f=>f.id)).size!==folders.length) throw new Error("Duplicate folder ID in "+packName);
    const ids = new Set(folders.map(f=>f.id)), assignments=new Map(), used=new Set();
    for (const file of sourceFiles(dir)) {
      const doc=read(path.join(dir,file));
      if(doc._key!=="!"+collection[pack.type]+"!"+doc._id || ids.has(doc._id)) throw new Error("Unexpected or duplicate document: "+packName+"/"+file);
      ids.add(doc._id);
      const matches=folders.filter(f=>f.pattern.test(file.slice(0,-5)));
      if(matches.length!==1) throw new Error("Expected one folder for "+packName+"/"+file+"; found "+matches.length);
      assignments.set(file,matches[0].id); used.add(matches[0].id);
    }
    for(const f of folders) if(!used.has(f.id)) throw new Error("Empty folder: "+packName+"/"+f.doc.name);
    plans.set(packName,{folders:folders.map(f=>f.doc),assignments});
  }
  return plans;
}

// Work on a temporary staging directory: canonical source documents remain intact.
export function stagePack(root, packName, plan, destination) {
  const source=path.join(root,"src","packs",packName);
  fs.mkdirSync(destination,{recursive:true});
  for(const [file,folder] of plan.assignments) {
    const doc=read(path.join(source,file));
    doc.folder=folder;
    fs.writeFileSync(path.join(destination,file),JSON.stringify(doc,null,2)+"\n");
  }
  for(const folder of plan.folders) {
    fs.writeFileSync(path.join(destination,"_folder-"+folder._id+".json"),JSON.stringify(folder,null,2)+"\n");
  }
}
