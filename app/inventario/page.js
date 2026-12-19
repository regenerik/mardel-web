'use client'
import {useState,useEffect} from 'react'
import {ChevronDown,Waves} from 'lucide-react'
import {areas,jobs} from './items'
const key='mardel-control-1'
export default function Inventory(){
 const [data,set]=useState({})
 const [saved,status]=useState(false)
 useEffect(()=>{try{set(JSON.parse(localStorage.getItem(key)||'{}'));status(true)}catch{}},[])
 function update(next){
  set(next)
  try{localStorage.setItem(key,JSON.stringify(next));status(true)}catch{status(false)}
 }
 function row(id,name,count){
  return <label key={id}><input type="checkbox" checked={!!data[id]} onChange={e=>update({...data,[id]:e.target.checked})}/>{name}<b>{count}</b></label>
 }
 return <main className="staff"><small><Waves/> MAR DEL PLATA</small><h1>Inventario y limpieza</h1>
 <p>Actualizado al 19/12/2026 · {saved?'Guardado solo en este navegador':'Sin guardado local'}</p>
 <details open><summary>Tareas de recambio · {jobs.filter(j=>data[j]).length}/{jobs.length}<ChevronDown className="arrow"/></summary>{jobs.map(j=>row(j,j))}</details>
 <h2>Inventario por ambiente</h2><p>Marcá cada artículo después de verificar su cantidad y estado. Anotá las diferencias al final.</p>
 {Object.entries(areas).map(([area,groups])=>{
 const ids=Object.values(groups).flatMap(g=>g.split('|').map(x=>area+x))
 return <details key={area}><summary>{area} · {ids.filter(x=>data[x]).length}/{ids.length}<ChevronDown className="arrow"/></summary>
 {Object.entries(groups).map(([group,list])=><div key={group}>{group&&<h3>{group}</h3>}{list.split('|').map(x=>{const [name,n='1']=x.split(':');return row(area+x,name,n)})}</div>)}</details>})}
 <div className="panel"><h2>Registro de control</h2>
 {['Fecha','Responsable','Estado general','Artículos faltantes','Artículos deteriorados','Productos a reponer','Observaciones','Firma (nombre y apellido)'].map((field,i)=>{
 const Field=i>=2&&i<=6?'textarea':'input'
 return <label className="field" key={field}>{field}<Field type={i===0?'date':'text'} value={data[field]||''} onChange={e=>update({...data,[field]:e.target.value})}/></label>})}
 <button onClick={()=>window.print()}>Imprimir o guardar PDF</button>
 <button onClick={()=>{if(confirm('¿Borrar todas las marcas y el registro local para iniciar otro control?'))update({})}}>Nuevo control</button></div></main>
}
