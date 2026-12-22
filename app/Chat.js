'use client'
import {useRef,useState,useEffect} from 'react'
import {Minus,X,Send,MessageCircle} from 'lucide-react'
import {knowledge} from './knowledge'

const key=process.env.NEXT_PUBLIC_GROQ_API_KEY

export default function Chat({rooms,tasks,whatsapp}){
 const [open,show]=useState(false)
 const [history,update]=useState([])
 const [draft,edit]=useState('')
 const [busy,wait]=useState(false)
 const [error,warn]=useState('')
 const request=useRef(null), log=useRef(null)
 useEffect(()=>{
  if(open) log.current.scrollTop=log.current.scrollHeight

 },[open,history,busy,error])
 function finish(){
  request.current?.abort()
  request.current=null
  update([]);edit('');warn('');wait(false);show(false)
 }
 async function send(e){
  e.preventDefault()
  const content=draft.trim()
  if(!content||request.current)return
  const next=[...history,{role:'user',content}]
  const controller=new AbortController()
  request.current=controller
  const timer=setTimeout(()=>controller.abort(),35000)
  let start=0
  let size=next.reduce((sum,m)=>sum+m.content.length,0)
  while(size>9000 && start+2<next.length){
   size-=next[start].content.length+next[start+1].content.length
   start+=2
  }
  update(next);edit('');wait(true);warn('')
  try{
   const response=await fetch('https://api.groq.com/openai/v1/chat/completions',{
    method:'POST',signal:controller.signal,
    headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},
    body:JSON.stringify({model:'openai/gpt-oss-20b',reasoning_effort:'low',max_completion_tokens:800,
     messages:[{role:'system',content:knowledge(rooms,tasks)},...next.slice(start)]})
   })
   if(!response.ok)throw new Error(String(response.status))
   const reply=(await response.json()).choices[0].message.content?.trim()
   if(!reply)throw new Error()
   if(request.current===controller)update([...next,{role:'assistant',content:reply}])
  }catch(err){
   if(request.current!==controller)return
   update(history);edit(content)
   warn(err.message==='429'?'Se alcanzó el límite de consultas. Probá más tarde o escribinos por WhatsApp.':'No pude responder. Reintentá o escribinos por WhatsApp.')
  }finally{
   clearTimeout(timer)
   if(request.current===controller){request.current=null;wait(false)}
  }
 }
 if(!open)return <button className="ia-launch" title="Para preguntas frecuentes" aria-label="IA para preguntas frecuentes" onClick={()=>show(true)}>IA</button>
 return <aside className="ia" aria-label="Preguntas frecuentes" onKeyDown={e=>{if(e.key==='Escape')show(false)}}>
  <div className="ia-top"><MessageCircle/><strong>Preguntas frecuentes</strong>
   <button title="Minimizar" aria-label="Minimizar" onClick={()=>show(false)}><Minus/></button>
   <button title="Cerrar y borrar conversación" aria-label="Cerrar y borrar conversación" onClick={finish}><X/></button>
  </div>
  <div className="ia-log" role="log" ref={log}>
   <div>¡Hola! Soy el asistente de IA. ¿Qué querés saber sobre tu estadía?</div>
   {!history.length&&key&&['¿A qué hora tengo que salir?','¿Dónde dejo la basura?','¿Cuál es la playa más cercana?'].map(q=><button key={q} onClick={()=>edit(q)}>{q}</button>)}
   {history.map((m,i)=><div className={m.role} key={i}>{m.content}</div>)}
   {busy&&<div>Escribiendo…</div>}
   {(!key||error)&&<div role="alert">{error||'El chat todavía no está disponible. Escribinos por WhatsApp.'}</div>}
  </div>
  <form onSubmit={send}>
   <input aria-label="Tu pregunta" placeholder="Escribí tu pregunta…" value={draft} maxLength={500} disabled={busy||!key} onChange={e=>edit(e.target.value)}/>
   <button aria-label="Enviar" disabled={!draft.trim()||busy||!key}><Send/></button>
  </form>
  <div className="ia-note">Groq procesa el chat. Evitá datos personales. La IA puede equivocarse. <a href={whatsapp} target="_blank" rel="noopener noreferrer">Consultar por WhatsApp</a></div>
 </aside>
}
