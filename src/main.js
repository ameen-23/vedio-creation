import './style.css';

const topics = [
'Importance of Salah','Respecting Parents','Speaking the Truth','Trustworthiness','Cleanliness',
'Rights of Neighbours','Controlling Anger','Charity and Sadaqah','Kindness and Smiling','Remembering Allah',
'Sending Salawat','Reading the Quran','Seeking Knowledge','Halal Earnings','Caring for Orphans',
'Forgiveness','Patience','Gratitude','Good Character','Guarding the Tongue','Avoiding Backbiting',
'Keeping Promises','Spreading Salam','Hospitality','Compassion','Avoiding Arrogance','Valuing Time',
'Dua','Ramadan','Etiquette of Fasting','Mosque Etiquette','Honesty in Business','Helping the Weak',
'Kindness to Animals','Family Ties','Trust in Allah','Gentleness','Repaying Debts','Fajr Prayer',
'Tahajjud','Wudu','Wisdom in Dawah'
];
const $ = id => document.getElementById(id);
const KEY = 'ameen_gemini_key';
let resultData = null, voiceAudio = null, recorderBlob = null;
topics.forEach(t => { const o=document.createElement('option'); o.value=t; o.textContent=t; $('topic').append(o); });
const setStatus = t => $('status').textContent=t;
const setStage = (t,p,d='Please keep the app open.') => { $('stage').textContent=t; $('barfill').style.width=p+'%'; $('detail').textContent=d; };
function keyGate(){ $('keygate').classList.remove('hidden'); }
$('savekey').onclick=()=>{const k=$('apikey').value.trim();if(!k){$('apikey').focus();return;}localStorage.setItem(KEY,k);$('keygate').classList.add('hidden');$('apikey').value='';setStatus('Gemini connected. Choose a topic and tap Start.');};
if(!localStorage.getItem(KEY)) keyGate();

async function gemini(prompt, key){
 const r=await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key='+encodeURIComponent(key),{
  method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({contents:[{parts:[{text:prompt}]}],generationConfig:{responseMimeType:'application/json',temperature:0.7}})
 });
 const data=await r.json();
 if(!r.ok) throw new Error(data.error?.message||'Gemini request failed ('+r.status+').');
 return data.candidates?.[0]?.content?.parts?.map(p=>p.text||'').join('')||'{}';
}
function safeJSON(s){const clean=s.replace(/^\s*\`\`\`(?:json)?/i,'').replace(/\`\`\`\s*$/,'');return JSON.parse(clean);}
async function makeVoice(text){
 if(!('speechSynthesis' in window)) return null;
 return new Promise(resolve=>{const u=new SpeechSynthesisUtterance(text);u.lang='hi-IN';const v=speechSynthesis.getVoices();u.voice=v.find(x=>x.lang.toLowerCase()==='hi-in')||v.find(x=>x.lang.toLowerCase().startsWith('hi'))||null;voiceAudio=u;resolve(u);});
}
function svgArt(i,title){
 const palettes=[['#123d32','#d2f09a','#6cae87'],['#183650','#f3d28c','#6aa4a0'],['#402b4c','#e6c58a','#a67fbd'],['#26423c','#f5d99c','#82b69a']];
 const c=palettes[i%palettes.length];
 return '<svg class="art" viewBox="0 0 360 640" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g'+i+'" x2="0" y2="1"><stop stop-color="'+c[0]+'"/><stop offset="1" stop-color="#071b16"/></linearGradient></defs><rect width="360" height="640" fill="url(#g'+i+')"/><circle cx="'+(270-i*17)+'" cy="125" r="48" fill="'+c[1]+'" opacity=".85"/><path d="M0 450 Q90 360 180 450 T360 430 V640 H0Z" fill="'+c[2]+'" opacity=".35"/><path d="M0 490 Q90 420 180 490 T360 470 V640 H0Z" fill="#071b16" opacity=".65"/><g fill="'+c[1]+'" opacity=".7"><path d="M65 400V290Q65 240 110 240Q155 240 155 290V400Z"/><path d="M87 400V290Q87 260 110 260Q133 260 133 290V400Z" fill="'+c[0]+'"/><path d="M210 400V315Q210 265 250 265Q290 265 290 315V400Z"/><path d="M232 400V315Q232 285 250 285Q268 285 268 315V400Z" fill="'+c[0]+'"/></g><path d="M0 405H360" stroke="'+c[1]+'" opacity=".25" stroke-width="2"/></svg>';
}
function renderScenes(data){
 $('preview').innerHTML='';
 data.scenes.forEach((s,i)=>{const el=document.createElement('div');el.className='scene';el.innerHTML=svgArt(i,s.visual||s.caption)+'<div class="scene-copy"><small>SCENE '+(i+1)+'</small>'+escapeHTML(s.caption||'')+'</div>';$('preview').append(el);});
}
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
async function generate(){
 const key=localStorage.getItem(KEY); if(!key){keyGate();return;}
 $('start').disabled=true;$('progress').classList.remove('hidden');$('result').classList.add('hidden');
 try{
  const topic=$('topic').value;
  setStage('Writing your Short…',15,'Gemini is creating an opening hook, English captions and Hindi narration.');
  const prompt='Create an Islamic educational YouTube Short about: '+topic+'. Return ONLY JSON with keys title, hook, narrationHindi, scenes. narrationHindi must be natural spoken Hindi in Devanagari, about 45-60 seconds. hook and every scene caption must be concise English on-screen text. scenes must contain 5 objects with caption and visual (short visual description). Do not invent Quran verses or Hadith quotations, references, or authenticity grades. If religious source is needed, phrase the lesson generally and add no fabricated citation. Never depict Allah or Prophet Muhammad. Use respectful symbolic settings only. JSON schema: {"title":"...","hook":"...","narrationHindi":"...","scenes":[{"caption":"...","visual":"..."}]}.';
  const raw=await gemini(prompt,key); resultData=safeJSON(raw);
  if(!resultData.scenes?.length||!resultData.narrationHindi) throw new Error('Gemini returned an incomplete script. Please try again.');
  setStage('Preparing illustrated scenes…',55,'Creating a visual scene for each part of your script.');
  renderScenes(resultData);
  setStage('Preparing Hindi voice-over…',78,'The Hindi narration is ready. Your device Hindi voice will read it.');
  await makeVoice(resultData.narrationHindi);
  setStage('Your Short is ready',100,'Review the scenes, play the Hindi narration, then export the visual video.');
  $('result').classList.remove('hidden');$('resultnote').textContent='Illustrated scene artwork is generated inside the app. Hindi voice uses your Android/browser Hindi speech voice. Export creates a WebM video; voice playback is separate and may not be embedded in the exported file.';
  setStatus('Finished: script and illustrated scenes are ready.');
 }catch(e){setStatus('Could not create the Short: '+e.message);$('progress').classList.add('hidden');}
 finally{$('start').disabled=false;}
}
$('start').onclick=generate;
$('play').onclick=()=>{if(!resultData?.narrationHindi)return;if(!('speechSynthesis'in window)){setStatus('Speech is not supported on this device.');return;}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(resultData.narrationHindi);u.lang='hi-IN';const vs=speechSynthesis.getVoices();u.voice=vs.find(v=>v.lang.toLowerCase()==='hi-in')||vs.find(v=>v.lang.toLowerCase().startsWith('hi'))||null;speechSynthesis.speak(u);};
async function exportVideo(){
 if(!resultData)return;
 if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream){setStatus('Video export is not supported by this Android WebView.');return;}
 const canvas=document.createElement('canvas');canvas.width=720;canvas.height=1280;const ctx=canvas.getContext('2d');const stream=canvas.captureStream(25);
 const mime=['video/webm;codecs=vp9','video/webm;codecs=vp8','video/webm'].find(m=>MediaRecorder.isTypeSupported(m));
 if(!mime){setStatus('This device cannot export WebM video.');return;}
 const rec=new MediaRecorder(stream,{mimeType:mime});const chunks=[];rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};rec.onstop=()=>{const blob=new Blob(chunks,{type:mime});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='ameen-islamic-short.webm';a.click();setTimeout(()=>URL.revokeObjectURL(url),5000);setStatus('Video exported. Hindi voice playback is separate from this visual video file.');};
 const scenes=resultData.scenes;let idx=0,frame=0;rec.start();
 const draw=()=>{const s=scenes[idx];const grad=ctx.createLinearGradient(0,0,0,1280);const colors=[['#123d32','#071b16'],['#183650','#071b16'],['#402b4c','#071b16'],['#26423c','#071b16']][idx%4];grad.addColorStop(0,colors[0]);grad.addColorStop(1,colors[1]);ctx.fillStyle=grad;ctx.fillRect(0,0,720,1280);ctx.fillStyle='#d2f09a';ctx.globalAlpha=.7;ctx.beginPath();ctx.arc(570,220,100,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;ctx.fillStyle='#c8ff85';ctx.font='bold 25px sans-serif';ctx.fillText('AMEEN STUDIO',54,100);ctx.fillStyle='#fff';ctx.font='bold 58px sans-serif';wrapText(ctx,s.caption||'',54,850,610,74);ctx.fillStyle='#c5e8d2';ctx.font='28px sans-serif';ctx.fillText('Islamic reminder',54,1150);frame++;if(frame%75===0){idx++;if(idx>=scenes.length){rec.stop();return;}}requestAnimationFrame(draw);};
 draw();
}
function wrapText(ctx,text,x,y,maxWidth,lineHeight){let line='',yy=y;for(const word of String(text).split(' ')){const test=line+word+' ';if(ctx.measureText(test).width>maxWidth&&line){ctx.fillText(line,x,yy);line=word+' ';yy+=lineHeight;}else line=test;}ctx.fillText(line,x,yy);}
$('download').onclick=exportVideo;
