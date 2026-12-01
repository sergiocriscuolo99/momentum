const ORIGIN='https://sergiocriscuolo99.github.io';
const STYLE='Sei JARVIS, assistente personale pragmatico. Parla in italiano con tono grave, autorevole, naturale, ritmo controllato e sfumatura futuristica. Non imitare persone reali. Risposte brevi e concrete. Non inventare dati personali e non fingere di modificare il planner. Consiglia senza promuovere privazione del sonno o allenamenti rischiosi.';
export default {async fetch(req,env){
 const url=new URL(req.url);
 if(url.pathname!='/live'||req.headers.get('Upgrade')?.toLowerCase()!=='websocket')return new Response('JARVIS Gemini backend. WebSocket /live.',{status:404});
 if(req.headers.get('Origin')!==ORIGIN)return new Response('Forbidden',{status:403});
 if(!env.GEMINI_API_KEY||!env.JARVIS_ACCESS_CODE||env.JARVIS_ACCESS_CODE.length<16)return new Response('Missing secrets',{status:503});
 const [client,server]=Object.values(new WebSocketPair());server.accept();
 let upstream=null,closed=false,authenticated=false,ready=false,timeout;
 function send(x){try{server.send(JSON.stringify(x))}catch{}}
 function close(code=1000,reason='Session ended'){if(closed)return;closed=true;clearTimeout(timeout);try{upstream?.close(1000,'Session ended')}catch{}try{server.close(code,reason)}catch{}}
 timeout=setTimeout(()=>close(1008,'Authentication timeout'),10000);
 server.addEventListener('close',()=>close());server.addEventListener('error',()=>close());
 server.addEventListener('message',async e=>{
 if(closed)return;
 if(typeof e.data!=='string'||e.data.length>100000){close(1009,'Invalid message');return}
 let msg;try{msg=JSON.parse(e.data)}catch{close(1008,'Invalid JSON');return}
 if(!authenticated){
 const provided=typeof msg.code==='string'?msg.code:'',expected=env.JARVIS_ACCESS_CODE;let diff=provided.length^expected.length;for(let i=0;i<expected.length;i++)diff|=expected.charCodeAt(i)^(provided.charCodeAt(i)||0);
 if(msg.type!=='auth'||diff){close(1008,'Invalid access code');return}
 authenticated=true;clearTimeout(timeout);timeout=setTimeout(()=>close(1000,'Session limit'),480000);
 try{
 const endpoint=new URL('https://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent');
 endpoint.searchParams.set('key',env.GEMINI_API_KEY);
 const response=await fetch(endpoint,{headers:{Upgrade:'websocket'}});
 if(closed){try{response.webSocket?.close()}catch{}return}
 if(!response.webSocket){send({error:'Gemini HTTP '+response.status+'. Verifica chiave, modello e quota.'});close(1011,'Gemini unavailable');return}
 upstream=response.webSocket;upstream.accept();
 upstream.addEventListener('message',event=>{if(closed)return;try{const data=typeof event.data==='string'?event.data:new TextDecoder().decode(event.data);const obj=JSON.parse(data);if(obj.setupComplete)ready=true;server.send(data)}catch{close(1011,'Invalid upstream message')}});
 upstream.addEventListener('close',e=>{send({error:'Gemini ha chiuso la sessione ('+e.code+'). Verifica disponibilita e quota.'});close(1000,'Gemini disconnected')});upstream.addEventListener('error',()=>{send({error:'Errore connessione Gemini'});close(1011,'Upstream error')});
 let context='';if(typeof msg.context==='string'&&msg.context.length<12000){try{context=JSON.stringify(JSON.parse(msg.context))}catch{}}
 upstream.send(JSON.stringify({setup:{model:'models/'+(env.GEMINI_MODEL||'gemini-3.8-live'),generationConfig:{responseModalities:['AUDIO'],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:'Charon'}}}},systemInstruction:{parts:[{text:STYLE+(context?'\nDati facoltativi, solo lettura: '+context:'')}]},inputAudioTranscription:{},outputAudioTranscription:{}}}));
 }catch{send({error:'Impossibile collegare Gemini. Controlla configurazione e disponibilità del servizio.'});close(1011,'Connection failed')}
 return;
 }
 if(!ready||!upstream)return;
 const r=msg.realtimeInput;if(!r||typeof r!=='object')return;
 try{if(typeof r.text==='string'&&r.text.length<=2000)upstream.send(JSON.stringify({realtimeInput:{text:r.text}}));
 else if(r.audio&&typeof r.audio.data==='string'&&r.audio.data.length<=60000&&r.audio.mimeType==='audio/pcm;rate=16000')upstream.send(JSON.stringify({realtimeInput:{audio:r.audio}}));
 else if(r.audioStreamEnd===true)upstream.send(JSON.stringify({realtimeInput:{audioStreamEnd:true}}));}catch{close(1011,'Send failed')}
 });
 return new Response(null,{status:101,webSocket:client});
}};