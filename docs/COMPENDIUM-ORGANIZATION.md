# Compendium organization

The native Foundry V14 manifest hierarchy has at most three levels:

- Etesia–Arniea Campaign Compendium
  - Etesia
    - Olm Taesi (Actors and Shop Signs)
    - Keywell Hag Encounter
    - Creatures & Factions (Etesia Actors and Orc Tribes)
    - Equipment & Lore (Etesia Items and Etesia Journals and Handouts)
  - World Transfer (Actors, Items, Journals)

Inside the larger packs, document folders are generated from `src/compendium-folders.json`. Rules match the filename stem and must match exactly one folder per document in a classified pack. Stable folder IDs derive from the pack name and folder name; do not rename these casually. The build stages copies of source documents with their `folder` property assigned and adds native Folder documents before invoking the Foundry CLI. The existing source layout, IDs, mechanics, assets, and permissions are unchanged. Small packs and transfer packs remain flat by design. When adding an Olm Taesi-specific Item, Scene, or Journal pack, register it in the manifest and add its name to the Olm Taesi pack folder; the compiler now derives its pack list from the manifest.

## Existing worlds

Foundry may retain a world's previous compendium folder configuration. Test in a fresh world and in a backup/test copy of an existing world. If the sidebar does not reflect the manifest defaults, create/move the folders and packs manually in the Compendium sidebar. Do not reset global core compendium settings automatically or delete existing world folders. Existing imported world documents and map notes are not reorganized by this release.

## Review checklist

Run `npm run validate` and `npm run build -- --version=0.1.8`. Open a built pack in Foundry V14 and confirm that all documents appear in their intended folders, that both Olm Taesi packs share a location folder, and that existing UUID links resolve. Verify player access is unchanged. This is a folder-only change, not a mechanics update.
