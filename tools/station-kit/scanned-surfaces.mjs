import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
// Existing project Poly Haven CC0 scans, see public/assets/LICENSES.md.
// In addition to authored procedural materials, these preserve measured surface detail.
export const scanFamilies={oak:'rough_wood',steel:'rusty_metal_02',iron:'rusty_metal_02',olive:'green_metal_rust',red:'rusty_painted_metal'};
export const scanSources=[...new Set(Object.values(scanFamilies))].flatMap(name=>['diff','arm','nor_gl'].map(kind=>new URL(`../../public/assets/textures/${name}/${name}_${kind}_1k.jpg`,import.meta.url)));
const cache=new Map();
export function scannedSurface(material){const name=scanFamilies[material];if(!name)return null;if(cache.has(material))return cache.get(material);
 const read=kind=>readFileSync(new URL(`../../public/assets/textures/${name}/${name}_${kind}_1k.jpg`,import.meta.url));
 const maps={baseColor:read('diff'),metallicRoughness:read('arm'),normal:read('nor_gl'),source:name,license:'Poly Haven CC0',tint:material==='iron'?[.24,.27,.25]:material==='steel'?[.58,.60,.56]:[1,1,1]};cache.set(material,maps);return maps;
}
