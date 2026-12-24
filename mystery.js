(()=>{
const archive={
  start: {
    tag: "chapter one - the awakening",
    text: `It is your birthday. The room is quiet. Shoto is in his dog bed right next to you, exactly where he always is, breathing in that ridiculous dog way that somehow sounds like snoring and contentment at the same time.\n\nYour phone is right there.\n\nYou already know what you're going to do. You've known since before you were even fully awake. It calls to you. It always calls to you.`,
    choices: [
      { label: "Open the bird app. Obviously. First thing. Every day. Always.", next: "birdapp" },
      { label: "Resist. Just for one birthday morning. Lay here like a normal person.", next: "resist" }
    ]
  },
  resist: {
    tag: "chapter one - hubris",
    text: `You put the phone face-down. You breathe. You stare at the ceiling.\n\nShoto shifts. You look at him. He looks at you.\n\nThirty seconds pass.\n\nYou pick up the phone.`,
    choices: [
      { label: "Open the bird app.", next: "birdapp" }
    ]
  },
  birdapp: {
    tag: "chapter one - the daily ritual",
    text: `You open Finch. Your bird has needs. Your bird <em>always</em> has needs. You tend to them with the focus of someone managing a small but emotionally demanding portfolio.\n\nCraig is still asleep. Shoto has woken up and migrated from his dog bed to sitting directly beside you, doing his patient waiting thing.\n\nYou finish your bird duties. You set the phone down. You feel, inexplicably, like you've accomplished something.\n\nShoto looks up at you. Today he is wearing the little outfit. You put it on him last night because you knew it would make the morning better, and you were right, and you are always right about Shoto.`,
    choices: [
      { label: "Take approximately forty pictures of him in the outfit.", next: "shotopics" },
      { label: "Simply admire him for a moment. A serene birthday moment.", next: "shotoadmire" }
    ]
  },
  shotopics: {
    tag: "chapter one - documentation",
    text: `Good. Correct. He deserves to be documented. Every angle. He sits for exactly three of them before getting distracted by something that doesn't exist, but those three photos are <em>extraordinary</em>.\n\nYou scroll back through them. Your heart does something embarrassing.\n\nShoto was adopted from Leon County Humane Society however many years ago and has not stopped being the best decision you've ever made, not even once, not for a single day.`,
    choices: [
      { label: "Okay. Get up. Starbucks. The routine calls.", next: "starbucks_depart" }
    ]
  },
  shotoadmire: {
    tag: "chapter one - the quiet ones",
    text: `You look at him. He looks at you. His tail moves once, slowly, like a metronome set to 'content.'\n\nHe has no idea it's your birthday. He doesn't care. He loves you with the same unhinged totality every single day regardless of the occasion.\n\nHonestly? That's the correct approach to love.`,
    choices: [
      { label: "Get up. Starbucks awaits. It always awaits.", next: "starbucks_depart" }
    ]
  },
}
const slot='heather.quest.christmas.26'
const fresh=()=>({stage:'brew',doses:[0,0,0],whip:false,letters:[-1,-1,-1],years:1,hints:{},seen:[],badge:false})
let resumeAudio=false
window.addEventListener("message",e=>{
 if(e.origin!==location.origin||e.source!==parent)return
 if(e.data==="resume-case"&&resumeAudio&&state!=="intro"){resumeAudio=false;music()}
})
const exitCase=closeQuest
closeQuest=()=>{resumeAudio=!track.paused;exitCase()}
let save=fresh()
try{const saved=JSON.parse(localStorage.getItem(slot));if(saved?.stage)save=saved}catch{}
const persist=()=>{try{localStorage.setItem(slot,JSON.stringify(save))}catch{}}
const herbs=['OAK','PEPPERMINT','THYME']
const ingredients=['Caramel brûlée','Brown sugar','Blonde espresso']
const hints={
 brew:['You knew the recipe before your husband knew where he left the keys. Count the pumps and shots.','Three pumps of caramel brûlée. One fewer of brown sugar. As many shots as caramel pumps.','3, 2, 3. No whipped cream. I’ll notify the barista.'],
 cabinet:['The measurements are positions. Start counting each label at one.','Third letter of OAK. Second of PEPPERMINT. Third of THYME.','K, E, Y. This is the most trouble anyone has ever gone to for a spare key.'],
 memory:['Your birthday began with an extremely demanding bird.','Open Finch. Then photograph the suspect in his little outfit.','Take the forty pictures. Inspect the one with a glint of gold under his collar.'],
 wheel:['How long have you been married? Count anniversaries, not Christmases.','The wedding was in 2010. It’s Christmas 2026.','Set the dial to 16. I did the subtraction. You’re welcome.'],
 lock:['Your husband is being sentimental. Think of the day you married him.','Go back sixteen years from this Christmas.','2010. He really should change his locks.']
}
const originalDraw=draw
const normalClick=scene.onclick

const chapter={brew:1,cabinet:1,missing:2,album:2,found:3,wheel:3,vow:4,lock:4}
const hintId=k=>chapter[k]===2?'memory':k
const controls=(label,task,style='action')=>'<button class="'+style+'" data-task="'+task+'">'+label+'</button>'
const go=(label,next,style)=>controls(label,'go:'+next,style)
const dialogue=(line,snark=false)=>'<img alt="Maomao" '+(snark?'class="smug" src="smug.webp"':'src="inspect.jpeg"')+'><div><small>Maomao</small>“'+line+'”</div>'
function say(line,snark=false){
 const el=$('advice');el.innerHTML=dialogue(line,snark)
 const b=el.getBoundingClientRect()
 if(b.top<0||b.bottom>innerHeight)el.scrollIntoView({block:'center'})
}
function record(thing){
 if(!save.seen.includes(thing))save.seen.push(thing)
 if(!save.badge&&['whip','resist','shotoadmire','photo0','photo1','photo2'].every(id=>save.seen.includes(id))){
  save.badge=true;burst();maomao('Achievement unlocked: Professional Snooper. I respect it.')
 }
 persist()
}
function screen(title,words,inner){
 const n=chapter[state]||2
 $('tag').textContent='CASE 013   /   '+['I. The morning elixir','II. The suspicious familiar','III. The anniversary dial','IV. The final lock'][n-1]
 const hid=hintId(state)
 scene.innerHTML='<h2>'+title+'</h2><div class="trail">'+[1,2,3,4].map(i=>'<i class="'+(i<=n?'lit':'')+'"></i>').join('')+'</div>'+inner.replace('<!--advice-->','<div class="clue" id="advice" aria-live="polite">'+dialogue(words)+'</div>')+(hints[hid]?controls('Ask Maomao for a hint','hint','link'):'')+controls('Save & leave','exit','link')
 $('foot').textContent=save.badge?'✦ Professional snooper ✦':'Christmas 2026'
 scene.tabIndex=-1;scene.focus({preventScroll:true});window.scrollTo(0,0)
}
function brew(){
 const rows=ingredients.map((name,i)=>'<div class="mixrow"><span>'+name+'<i>'+(i===2?'shots':'pumps')+'</i></span><button data-task="minus:'+i+'" aria-label="Less '+name+'">−</button><output id="qty'+i+'">'+save.doses[i]+'</output><button data-task="plus:'+i+'" aria-label="More '+name+'">+</button></div>').join('')
 screen('The morning elixir','They made your usual wrong. I can see one mistake from here. Fix it, then fill in the missing doses.',
 '<img class="banner" src="coffee.webp" alt="Maomao inspecting a suspicious latte topped with whipped cream"><!--advice--><div class="paper"><small>Patient 013 · Daily prescription</small><p>Venti Caramel Brûlée Latte<br>Whole milk · Extra brûlée topping</p>'+rows+'<div class="mixrow"><span>Whipped cream</span><button id="whip" aria-pressed="'+save.whip+'" data-task="whip">'+(save.whip?'Added':'None')+'</button></div></div>'+controls('Brew my usual','mix'))
}
function cabinet(){
 const rows=herbs.map((word,i)=>'<div class="herb"><small>'+ingredients[i]+' · '+save.doses[i]+(i===2?' shots':' pumps')+'</small><div>'+[...word].map((letter,j)=>'<button aria-label="'+word+' letter '+(j+1)+' '+letter+'" data-task="letter:'+i+':'+j+'" aria-pressed="'+(save.letters[i]===j)+'">'+letter+'</button>').join('')+'</div></div>').join('')
 screen('The locked cabinet','Exactly right. Now use each dose to count along the label beneath it. Tap one letter per label, starting at the left.','<!--advice--><div class="paper">'+rows+'</div><div class="spaces" id="answer" aria-live="polite"></div>'+controls('Open the cabinet','unlock'))
 answer()
}
function answer(){$('answer').textContent=herbs.map((w,i)=>w[save.letters[i]]||'·').join(' ')}
function memory(k){
 const page=archive[k]
 record(k)
 const options=page.choices.map(c=>go(c.label,'past-'+c.next,'action alt')).join('')
 const end=k==='shotopics'?go('Inspect the three clear photos','album'):k==='shotoadmire'?go('Wait. I need photographic evidence.','past-shotopics'):options
 screen('Heather’s Quest','I’m sending you back to your birthday. Find photographic evidence before you leave for coffee.',
 '<div class="memory"><small>Birthday replay · '+page.tag.split(' - ')[1]+'</small><p>'+page.text.replaceAll('\n\n','</p><p>')+'</p>'+end+'</div><!--advice-->'+(k!=='start'?go('Rewind the morning','past-start','link'):''))
}
function album(){
 const photos=[-9,5,12].map((angle,i)=>{
 const dog=$('dog').cloneNode(true);dog.removeAttribute('id');dog.setAttribute('transform','rotate('+angle+' 198 233)')
 return '<button class="photo" data-task="photo:'+i+'" aria-pressed="false" aria-label="Inspect photo '+(i+1)+'"><svg viewBox="131 151 134 157" aria-hidden="true"><rect x="131" y="151" width="134" height="157" fill="'+['#b696be','#8a92c9','#9bc9c2'][i]+'"/>'+dog.outerHTML+(i===1?'<g transform="translate(212 256) rotate(35)" stroke="#ffe791" stroke-width="4" fill="none"><circle r="6"/><path d="M0 6v19m0-9h7m-7 7h7"/></g><path d="M222 244l2 8 7 2-7 2-2 9-2-9-7-2 7-2Z" fill="white"/>':'')+'</svg>'+["03","13","37"][i]+'</button>'}).join('')
 screen('The camera roll','Forty photographs. Three in focus. Look closely at his collar. What’s hanging from it?','<div class="strip">'+photos+'</div><p id="evidence">Tap a photograph to inspect it.</p><!--advice--><div id="collect"></div>'+go('Revisit the birthday scene','past-birdapp','link'))
}
function wheel(){
 screen('The anniversary dial','The key turns, but the inscription is missing. Set the dial to the number of years you’ve been married.','<div class="wheel" id="wheel"><div id="ring" aria-hidden="true">'+Array.from({length:24},(_,i)=>'<i style="left:'+(50+43*Math.sin(i*Math.PI/12))+'%;top:'+(50-43*Math.cos(i*Math.PI/12))+'%">'+(i%3===0?'✦':'·')+'</i>').join('')+'</div><div id="years"></div></div><div class="dial">'+controls('−','back','')+'<input type="range" id="range" min="1" max="24" aria-label="Years married" value="'+save.years+'">'+controls('+','forward','')+'</div><!--advice-->'+controls('Reveal the inscription','reveal'))
 const dial=$('wheel')
 $('range').oninput=e=>setYear(+e.target.value)
 let angle=null
 function polar(e){const b=dial.getBoundingClientRect();return Math.atan2(e.clientY-b.top-b.height/2,e.clientX-b.left-b.width/2)}
 dial.onpointerdown=e=>{dial.setPointerCapture(e.pointerId);angle=polar(e)}
 dial.onpointermove=e=>{
 if(angle===null)return
 const a=polar(e),d=a-angle,delta=Math.round(Math.atan2(Math.sin(d),Math.cos(d))*12/Math.PI)
 if(delta){setYear(save.years+delta);angle=a}
 }
 dial.onpointerup=dial.onpointercancel=()=>angle=null
 setYear(save.years)
}
function setYear(y){
 save.years=Math.min(24,Math.max(1,y));persist()
 $('years').innerHTML=save.years+'<small>years</small>'
 $('range').value=save.years;$('ring').style.transform='rotate('+(save.years-1)*15+'deg)'
}
function puzzle(k){
 if(k.startsWith('past-'))return memory(k.slice(5))
 switch(k){
 case 'brew':return brew()
 case 'cabinet':return cabinet()
 case 'missing':return screen('One very short hair','The key is gone. The velvet lining is marked by a single dog hair. Your husband says the suspect was photographed wearing it on your birthday.','<img class="banner" style="max-height:150px;object-position:50% 39%" src="smug.webp" alt="Maomao has a theory"><p>The drawer slides open. Inside, a perfect little dent in the shape of a key.</p><!--advice-->'+go('Rewind to my birthday','past-start'))
 case 'album':return album()
 case 'found':return screen('Evidence recovered','Apparently your husband attached the key to a dog and expected him to keep it a secret from his favorite person.','<div class="pin">🗝</div><p>A brass key slips off Shoto’s collar. There’s a tiny wheel set into its handle.</p><!--advice-->'+go('Examine the wheel','wheel'))
 case 'wheel':return wheel()
 case 'vow':return screen('The inscription','He spent a remarkably long time deciding what to put there. I’ll give you a moment.','<div class="quote">“Every era has been my favorite because you were in it.”<br><small>Craig</small></div><!--advice-->'+go('Turn the key','lock'))
 case 'lock':screen('One last lock','He insists this was the year his life began. Medically speaking, this is obviously incorrect.','<form id="lockForm"><label for="year"><small>Enter a four-digit year</small></label><input type="text" id="year" inputmode="numeric" maxlength="4" autocomplete="off" placeholder="••••"><!--advice--><button type="submit" class="action">Unlock my gift</button></form>')
 $('lockForm').onsubmit=e=>{e.preventDefault();if($('year').value==='2010'){draw('start');burst()}else{$('year').select();say('The lock didn’t move. Think wedding bells.',true)}};return
 }
}
function handle(button){
 const [task,a,b]=button.dataset.task.split(':'),i=+a
 switch(task){
 case 'go':return draw(a)
 case 'exit':return closeQuest()
 case 'hint':{
 const key=hintId(state),list=hints[key],n=Math.min(save.hints[key]||0,list.length-1)
 save.hints[key]=n+1;persist();say(list[n],n>0);break
 }
 case 'plus':case 'minus':
 save.doses[i]=Math.max(0,Math.min(9,save.doses[i]+(task==='plus'?1:-1)))
 $('qty'+i).textContent=save.doses[i];persist();break
 case 'whip':
 save.whip=!save.whip;record('whip')
 button.textContent=save.whip?'Added':'None';button.setAttribute('aria-pressed',save.whip)
 say(save.whip?'Interesting. An impostor.':'No whipped cream. Good. The topping stays.',save.whip);break
 case 'mix':{
 if(save.whip)return say('Whipped cream? Absolutely not. Who sent you?',true)
 const wrong=save.doses.findIndex((n,j)=>n!==[3,2,3][j])
 if(wrong>=0)return say('Check the '+ingredients[wrong].toLowerCase()+'. '+(save.doses[wrong]>[3,2,3][wrong]?'A little restraint, please.':'You usually have more than that.'),true)
 draw('cabinet');burst();break
 }
 case 'letter':
 save.letters[i]=+b;persist()
 Array.from(button.parentNode.children).forEach(el=>el.setAttribute('aria-pressed',el===button))
 answer();break
 case 'unlock':
 if(save.letters.join(',')!=='2,1,2')return say('One letter per label. The first letter counts as one, even if your husband insists on starting at zero.',true)
 draw('missing');burst();break
 case 'photo':
 record('photo'+i)
 scene.querySelectorAll('.photo').forEach(el=>el.setAttribute('aria-pressed',el===button))
 $('evidence').textContent=['A crumb. Origin unknown.','A little gold key tucked into his collar!','A loose thread. And some drool.'][i]
 if(i===1){$('collect').innerHTML=go('Recover the key','found');say('Of course it was picture thirteen. He’s been spending too much time with you.')}
 else say(i===0?'That’s a crumb. I’m shocked he left it there.':'No key here. Save this one anyway.',true)
 break
 case 'back':case 'forward':setYear(save.years+(task==='back'?-1:1));break
 case 'reveal':
 if(save.years===16){draw('vow');burst()}else say('Count the anniversaries you’ve already celebrated. Don’t round up.',true)
 }
}
draw=function(k){
 if(k==='intro'){save=fresh();persist()}
 else{save.stage=k;persist()}
 if(chapter[k]||k.startsWith('past-')){
 state=k;busy=false;aside.hidden=true
 document.body.className='case';globe.hidden=true;$('title').hidden=true
 puzzle(k)
 }else originalDraw(k)
}
scene.onclick=e=>{
 const button=e.target.closest('button')
 if(!button)return
 if(button.dataset.task)return handle(button)
 if(state==='intro'&&button.dataset.go==='start'){
  joke=false;track.currentTime=0;music()
  const next=save.stage
  if(next==='start')state='lock'
  draw(next);return
 }
 normalClick(e)
}
if(save.stage!=='brew'||save.doses.some(Boolean)||save.whip){
 scene.querySelector('.action').textContent='Resume quest  ›'
 $('tag').textContent='Christmas 2026'
}

})()
