'use client'
import Chat from './Chat'
import {useState} from 'react'
import {Wifi,Copy,Check} from 'lucide-react'
function WifiAccess(){
 const [open,setOpen]=useState(false)
 const password='0146033631'
 const [status,setStatus]=useState('')
 async function copy(){
  try{
   await navigator.clipboard.writeText(password)
   setStatus('Contraseña copiada')
  }catch{
   setStatus('Seleccioná la contraseña y copiala manualmente.')
  }
 }
 return <>
  <button className="wifi-toggle" aria-expanded={open} aria-controls="wifi-info" onClick={()=>{setOpen(!open);setStatus('')}}><Wifi aria-hidden="true"/>Obtener WiFi<ChevronDown className="arrow"/></button>
  <div className="wifi" id="wifi-info" hidden={!open}>
  <div><strong>Red</strong> Fibertel WiFi819 2.4GHz</div>
  <div><strong>Contraseña</strong> <code>{password}</code></div>
  <button type="button" onClick={copy}>{status==='Contraseña copiada'?<Check/>:<Copy/>}Copiar contraseña</button>
  <div role="status">{status}</div>
  <p>En los ajustes de WiFi de tu dispositivo, elegí la red indicada, pegá la contraseña y tocá «Conectar».</p>
  </div>
 </>
}
import {Waves,BookOpen,ListChecks,KeyRound,CookingPot,Sofa,Sun,Bath,Sparkles,ShieldCheck,ChevronDown,MessageCircle} from 'lucide-react'
const whatsapp='https://wa.me/5491149897969'
const report='Avisen al propietario ante cualquier incidente, desperfecto, rotura, faltante o pérdida de llaves.'
function WhatsAppLink(){
 return <a href={whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Avisar al propietario por WhatsApp" className="report">
 <svg viewBox="0 0 24 24" aria-hidden="true">
 <path fill="currentColor" d="M12 1a11 11 0 1 1-5.4 20.6L1 23l1.5-5.5A11 11 0 0 1 12 1Z"/>
 <path fill="white" d="M8 6c.5 0 .8.1 1 .6l1.1 2.6c.2.4 0 .7-.3 1.1l-.8 1c.9 1.7 2.1 2.8 4 3.6l1.3-1.5c.2-.3.5-.4.9-.2l2.8 1.3c.3.2.3.6.2 1.2-.3 1.5-2 2.5-3.5 2.2-4.4-.9-8.7-5.2-9-8.5C5.6 8 6.5 6 8 6Z"/>
 </svg></a>
}
const rooms=[
 [KeyRound,'Ingreso al departamento',[
 'Traigan sus propias sábanas y toallas. Hay almohadas, acolchados y una manta de invierno.',
 'Al llegar, revisen el estado del departamento y de todo el equipamiento.']],
 [CookingPot,'Cocina y electrodomésticos',[
 'El termotanque ya está encendido. No lo apaguen, manipulen ni cambien su regulación.',
 'Usen los electrodomésticos y utensilios con cuidado. No dejen artefactos funcionando sin supervisión.',
 'No introduzcan metales en el microondas ni apoyen recipientes calientes directamente sobre los muebles.',
 'No tiren aceite, grasa ni restos de comida por la pileta.']],
 [Sofa,'Living, comedor y dormitorio',[
 'El televisor y el TV Box tienen controles separados. Pueden usar sus cuentas de Netflix y otras plataformas.',
 'Eviten sentarse o acostarse con ropa mojada sobre camas, sillones y almohadones.',
 'No muevan ni manipulen los espejos. Cuiden los vidrios, ventanas, cortinas, persianas y aberturas.',
 'No cubran la estufa con ropa ni otros objetos. No saquen muebles ni accesorios del departamento.']],
 [Sun,'Balcón y fumadores',[
 'Cuiden las sillas y la mesa de vidrio. No se sienten ni se apoyen sobre la mesa.',
 'Si llueve o hay viento fuerte, guarden los almohadones adentro.',
 'El reflector solar tiene control remoto. Apáguenlo después de usarlo.',
 'Usen el tender solo para ropa y toallas. No lo sobrecarguen ni se apoyen o cuelguen de él.',
 'No cuelguen nada de la baranda exterior ni arrojen líquidos, residuos u objetos desde el balcón.',
 'Un adulto debe supervisar a los menores en todo momento.',
 'Solo se permite fumar al aire libre. Usen el cenicero de la cocina y no tiren cenizas ni colillas desde el balcón.']],
 [Bath,'Baño',[
 'Al ducharse, coloquen la cortina dentro de la bañadera y usen la alfombra para evitar resbalones.',
 'No tiren toallitas húmedas ni productos de higiene personal al inodoro.',
 'Después de ducharse, ventilen el baño y sequen el agua del piso.']],
 [Sparkles,'Higiene y limpieza',[
 'De cortesía dejamos jabón líquido, papel higiénico, rollo de cocina y artículos básicos de limpieza.',
 'Hay escobas, secador de piso y trapos. Usen los productos con cuidado y no mezclen químicos.',
 'Depositen la basura en bolsas cerradas en el contenedor al lado de la escalera después de las 19 h.',
 'Sacúdanse la arena antes de entrar.']],
 [ShieldCheck,'Convivencia y seguridad',[
 'Respeten las normas del edificio, el horario de silencio desde las 22 h y el máximo de 3 huéspedes. Eviten fiestas y ruidos molestos.',
 'Cuiden los espacios comunes y mantengan la puerta del departamento bien cerrada.',
 'No manipulen las instalaciones de electricidad, gas ni agua.',
 report,
 'No entren al departamento con arena. Antes de ingresar, sacúdanse la arena de los pies, el calzado y las pertenencias.',
 'No escriban, dibujen ni hagan marcas en las paredes o los muebles.',
 'Traten con cuidado los muebles, los utensilios y todos los objetos del departamento.',
 'Por seguridad, no se paren sobre mesas, sillas, camas, sillones ni ningún otro mueble.',
 'No saquen del departamento ningún mueble, equipo electrónico ni otro elemento del alojamiento.',
 'Si vienen con mascotas, limpien todo lo que ensucien, tanto en el departamento como en el resto del edificio.',
 'No está permitido pasear a las mascotas por las áreas comunes del edificio.',
 'Cada inquilino es responsable de su propia seguridad y de la de los niños y las mascotas a su cargo. Esta responsabilidad se extiende a todo el departamento y al edificio, incluidos el balcón, los ascensores, las escaleras y las demás instalaciones.']]
]
const tasks=['Dejar el departamento ordenado y sin suciedad excesiva','Lavar, secar y guardar la vajilla','Retirar los alimentos personales y la basura','Limpiar el cenicero','Guardar los almohadones del balcón','Devolver muebles, controles y accesorios a sus lugares','Cerrar sesión en todas las plataformas de streaming','Apagar hornallas, horno, TV, TV Box, estufa, luces y reflector exterior','Cerrar todas las canillas','Dejar la heladera conectada y el termotanque encendido','Cerrar las ventanas y la abertura del balcón','Revisar cajones, gavetas y placares para no olvidar pertenencias']
export default function Home(){
 const [exit,setExit]=useState(false)
 const [done,setDone]=useState([])
 return <>
 <header><div className="intro"><small><Waves/> MAR DEL PLATA</small>
 <h1>¡Bienvenidos a<br/>Mar del Plata!</h1>
 <p>Esperamos que disfruten de su estadía. Acá encontrarán todo lo necesario para cuidar el departamento.</p>
 <div className="quick-access">
 <a className="contact" href={whatsapp} target="_blank" rel="noopener noreferrer">
 <MessageCircle aria-hidden="true"/><span><strong>Escribinos por WhatsApp</strong>Dudas o emergencias del departamento</span>
 </a>
 <WifiAccess/>
 </div></div></header>
 <main>
 <p className="reminder">Para disfrutar de una buena estadía, es <strong>muy importante leer ambas secciones.</strong></p>
 <nav><button aria-pressed={!exit} onClick={()=>setExit(false)}><BookOpen/>Guía de estadía</button><button aria-pressed={exit} onClick={()=>setExit(true)}><ListChecks/>Antes de salir</button></nav>
 <section hidden={exit}>{rooms.map(([Icon,name,items],i)=><details key={name} open={i===0}><summary><span><Icon/></span>{name}<ChevronDown className="arrow"/></summary><ul>{items.map(t=><li key={t}>{t}{t===report&&<WhatsAppLink/>}</li>)}</ul></details>)}</section>
 {exit&&<section className="panel"><h2>Antes de retirarse</h2><p aria-live="polite">{done.length===tasks.length?'¡Todo listo! Buen viaje.':done.length+' de '+tasks.length+' tareas completas'}</p><progress value={done.length} max={tasks.length}/>{tasks.map(t=><label key={t}><input type="checkbox" checked={done.includes(t)} onChange={e=>setDone(e.target.checked?[...done,t]:done.filter(x=>x!==t))}/>{t}</label>)}</section>}
 <footer><Waves/>¡Gracias por cuidar nuestro departamento!</footer></main><Chat rooms={rooms} tasks={tasks} whatsapp={whatsapp}/></>
}
