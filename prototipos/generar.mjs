// Ejecutar con Node 24: node prototipos/generar.mjs [directorio de salida]
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { stripTypeScriptTypes } from 'node:module';
import { obtenerProductosVisibles, MEDIDAS_DISPONIBLES, MEDIDA_PENDIENTE } from '../lib/productos.ts';

const base = dirname(fileURLToPath(import.meta.url));
const out = resolve(process.argv[2] || join(base, 'vista-local'));
mkdirSync(out, {recursive:true});
const read = name => readFileSync(join(base,name),'utf8');
function photo(name) {
  const mime = name.endsWith('.png') ? 'png' : 'jpeg';
  return 'data:image/'+mime+';base64,'+readFileSync(join(base,name)).toString('base64');
}
const datos = obtenerProductosVisibles().map(p=>({...p,imagen:photo('../public'+p.imagen)}));
const precios = stripTypeScriptTypes(read('../lib/mayoreo.ts')).replaceAll('export ','');
const catalogo = read('coleccion.html').replace('/* DATOS */',()=>[
  precios, 'const productos='+JSON.stringify(datos)+';',
  'const medidas='+JSON.stringify([MEDIDA_PENDIENTE,...MEDIDAS_DISPONIBLES])+';',
  'const destacado='+JSON.stringify(photo('cobra-yunque.jpg'))+';'
].join('\n'));
writeFileSync(join(out,'Coleccion.html'),catalogo);
for(const [source,target] of [['portada.html','Memoria de la forja.html'],['Cobra.html','Cobra.html']]){
  const html=read(source).replaceAll('href="portada.html','href="Memoria%20de%20la%20forja.html')
    .replace(/(['"])([a-z0-9./-]+\.(?:jpg|png))\1/g,(_,quote,file)=>quote+photo(file)+quote);
  writeFileSync(join(out,target),html);
}
