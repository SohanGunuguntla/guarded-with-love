const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const A=(u,t)=>`<a href="${u}">${t}</a>`, ul=a=>`<ul>${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;

/* ---------- ages ---------- */
const AGES={
5:["Screens are shared and watched together. Use hand-picked videos with autoplay off.",92],
6:["Reading opens up search. Keep search off in video apps and sit beside them online.",88],
7:["Teach the rule: if it feels strange, stop and tell. Explain what an advert is.",84],
8:["Online games begin. Turn chat off, or limit it to people you both know.",78],
9:["Friends may have phones. A basic phone can meet the need to call home.",72],
10:["Talk about bodies and accidental exposure before it happens, calmly and in advance.",66],
11:["Group chats arrive. Let them help write the rules, and check in every week.",58],
12:["Pressure to join social media grows. Many platforms set their minimum age at 13.",52],
13:["Google lets a child update their account at 13, and a parent must approve ending supervision until 18. Plan it together.",45],
14:["Shift from checking for them to checking in with them. Talk about sextortion directly.",37],
15:["Let them manage more of their own limits. Practice judging AI, news and influencers.",29],
16:["Keep device-free sleep and safety alerts, and let them run most of the rest.",22]};
const BANDS=[
{n:"5 to 7",h:"Sit beside them",p:"Young children cannot reliably tell adverts, fantasy and fact apart. You choose the media and share it.",
set:["Child account with an age-appropriate app rating","Approved websites only, or YouTube Kids with approved content","Autoplay and search off, purchases locked","Screens used in shared rooms; none in the bedroom or at meals"],
teach:["Stop, turn it over, tell a grown-up","What an advert is","Never share name, school, address or photos"],
allow:["Choosing from a list you made together","Video calls with family while you are near"],
say:"If you ever see something yucky or scary, you can show me. I won't be cross and you can still play later."},
{n:"8 to 10",h:"Set clear fences",p:"Research supports more hands-on monitoring here, with limits on time and content, alongside playing and watching together.",
set:["App approval and web filter on","Game chat off or friends only, spending blocked","Daily time limits and a device bedtime","Safe search on every browser"],
teach:["Strong passwords, kept private from friends","People online may not be who they say","Calm, factual talk about bodies and accidental adult content","How to block and report"],
allow:["Some choice of games after you check the rating","A calling-only phone or watch if they travel alone"],
say:"Some websites show grown-up pictures that aren't for kids. If one pops up, it isn't your fault. Close it and come find me."},
{n:"11 to 13",h:"Write the rules together",p:"Peers matter more and limits get tested. Regular check-ins and fair, consistent consequences work better than surprise searches.",
set:["Filters and app approval stay on","Private accounts, strangers cannot message","Linked parent account before any social app","Phones charge outside bedrooms"],
teach:["How feeds choose what they see","Group-chat kindness and screenshots","Never send intimate images; what to do if asked","Checking claims with SIFT"],
allow:["Input on rules and consequences","Approved messaging with real-life friends","Earned extra time"],
say:"What would you do if someone in the group chat was being picked on? What would make it hard to speak up?"},
{n:"14 to 16",h:"Coach from closer to the sideline",p:"Control gives way to coaching. Children whose parents support their independence are more likely to talk openly.",
set:["Teen account protections and device bedtime","Limits they help choose","Location sharing that goes both ways","Safety alerts in place of reading messages"],
teach:["Sextortion: stop replying, save proof, tell someone","Spotting manipulation, deepfakes and sponsored posts","Healthy relationships, consent and what porn gets wrong","AI chatbots are tools, and cannot replace friends or therapists"],
allow:["Private conversations","Managing their own feed and time","Fewer app approvals as trust builds"],
say:"I trust you. I don't trust everyone who can reach you. Which rules still make sense, and which are ready to go?"}];
const bandOf=a=>a<8?0:a<11?1:a<14?2:3;
let age=store.get('age',8); if(!AGES[age])age=8;
$('#marks').innerHTML=Object.keys(AGES).map(a=>`<button type="button" data-a="${a}" aria-label="Age ${a}">age ${a}</button>`).join('');
function showAge(){$$('#marks button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.a===+age));const[t,p]=AGES[age];
drawPlant();$('#note').innerHTML=`<div class="age">Age ${age}</div><p>${t}</p><div class="who"><div class="track" aria-hidden="true"><span class="you" style="flex:${p}"></span><span class="them" style="flex:${100-p}"></span></div><div class="key"><span>You decide</span><span>They decide</span></div><span class="small soft">A guide to the direction of travel, not a measurement.</span></div><a href="#ages">Full plan for ages ${BANDS[bandOf(age)].n}</a>`}
/* The plant: 14 leaves that always exist, so age changes can animate. h is the current height in "years". */
const calm=matchMedia('(prefers-reduced-motion: reduce)');
$('#plant').innerHTML=`<defs>
<linearGradient id="gPot" x1="0" x2="1"><stop offset="0" stop-color="#000000"/><stop offset=".35" style="stop-color:var(--p2)"/><stop offset=".6" style="stop-color:var(--p1)"/><stop offset="1" stop-color="#000000"/></linearGradient>
<linearGradient id="gRim" x1="0" x2="1"><stop offset="0" stop-color="#111111"/><stop offset=".35" style="stop-color:var(--p2)"/><stop offset="1" stop-color="#111111"/></linearGradient>
<linearGradient id="gA" x1="0" y1="1" x2="1" y2="0"><stop offset="0" style="stop-color:var(--l1)"/><stop offset=".55" style="stop-color:var(--leaf)"/><stop offset="1" style="stop-color:var(--leaf2)"/></linearGradient>
<linearGradient id="gB" x1="0" y1="1" x2="1" y2="0"><stop offset="0" style="stop-color:var(--l1)"/><stop offset=".6" style="stop-color:var(--leaf)"/><stop offset="1" style="stop-color:var(--l3)"/></linearGradient>
<radialGradient id="gSh"><stop offset="0" stop-color="#000000" stop-opacity=".38"/><stop offset="1" stop-color="#000000" stop-opacity="0"/></radialGradient></defs>
<ellipse cx="68" cy="470" rx="52" ry="8" fill="url(#gSh)"/><path id="stem" fill="none" stroke="#222222" stroke-width="3.5" stroke-linecap="round"/><g id="leaves"></g>
<path d="M32 416h66l-8 48q-1 6-7 6H47q-6 0-7-6z" fill="url(#gPot)"/><ellipse cx="65" cy="412" rx="33" ry="4" fill="#000000"/><path d="M27 410h76v8q0 5-5 5H32q-5 0-5-5z" fill="url(#gRim)"/>`;
const LEAF='M0 0C6 -16 24 -22 42 -14C34 2 18 10 0 0Z', N=14;
$('#leaves').innerHTML=Array.from({length:N},(_,i)=>`<g class="lf"><path d="${LEAF}" fill="url(#${i%3?'gA':'gB'})"/><path d="M2 -1Q20 -10 38 -13" fill="none" stroke="#ffffff" stroke-opacity=".5" stroke-width="1"/></g>`).join('')+'<ellipse id="bud" rx="6" ry="11" fill="url(#gB)"/>';
let ph=3.6, raf=0, t0=0, wind=0;
function paint(time){
 const top=391-33*(ph-5), len=418-top, sway=calm.matches?0:Math.sin(time/1400)*5+Math.sin(time/610)*1.6+wind*9;
 const pt=t=>[65+Math.sin(t*5)*7*t+sway*t*t*(len/390), 418-len*t];
 $('#stem').setAttribute('d','M'+Array.from({length:21},(_,i)=>pt(i/20).map(v=>v.toFixed(1)).join(' ')).join('L'));
 const lfs=$$('.lf');
 lfs.forEach((g,i)=>{const born=3+i*.9, k=Math.max(0,Math.min(1,(ph-born)/1.4)), t=Math.min(.97,(i+1)/Math.max(ph-1.2,i+1.3)), [x,y]=pt(t), d=i%2?-1:1;
  const sz=k*(.62+ph*.028)*(1.08-t*.38), flutter=calm.matches?0:Math.sin(time/520+i*1.7)*4;
  g.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${(d*sz).toFixed(3)} ${sz.toFixed(3)}) rotate(${(flutter-4).toFixed(1)})`)});
 const [bx,by]=pt(1);$('#bud').setAttribute('transform',`translate(${bx.toFixed(1)} ${by.toFixed(1)}) rotate(${(sway*1.5).toFixed(1)})`);
}
function frame(now){const dt=Math.min(50,now-(t0||now));t0=now;ph+=(age-ph)*(1-Math.exp(-dt/420));wind*=Math.exp(-dt/700);paint(now);raf=requestAnimationFrame(frame)}
function drawPlant(){cancelAnimationFrame(raf);t0=0;if(calm.matches){ph=age;paint(0)}else{if(Math.abs(age-ph)>.3)wind=Math.sign(age-ph)*.8;raf=requestAnimationFrame(frame)}}
calm.addEventListener('change',drawPlant);
/* stop the loop when the plant is off screen */
new IntersectionObserver(([e])=>{cancelAnimationFrame(raf);if(e.isIntersecting)drawPlant()}).observe($('#plant'));
function showBand(i){$('#bandtabs').innerHTML=BANDS.map((b,j)=>`<button type="button" aria-pressed="${i===j}" data-i="${j}">Ages ${b.n}</button>`).join('');const b=BANDS[i];
$('#band').innerHTML=`<div class="stack"><h2>${b.h}</h2><p>${b.p}</p></div><div class="cols"><div><h3>Set</h3>${ul(b.set)}</div><div><h3>Teach</h3>${ul(b.teach)}</div><div><h3>Allow</h3>${ul(b.allow)}</div></div><div class="say">"${b.say}"<small>A way to start the conversation</small></div><div class="row"><a class="btn" href="#phone">Set up the device</a><a class="btn ghost" href="#agreement">Write an agreement</a></div>`}
$('#marks').onclick=e=>{const b=e.target.closest('button');if(b){age=+b.dataset.a;store.set('age',age);showAge();showBand(bandOf(age))}};
$('#bandtabs').onclick=e=>{const b=e.target.closest('button');if(b)showBand(+b.dataset.i)};

/* ---------- what to watch ---------- */
const PK="https://pbskids.org/";
const WATCH=[
{n:"Under 18 months",h:"Faces, songs and books first",p:"Pediatricians advise avoiding screens at this age, apart from video calls with people who love them. Babies learn best from real people.",l:[
["Video call","Call a grandparent","Real back-and-forth conversation with someone they know.","Any video call app","Wave! Who is that? Can you blow a kiss?",""],
["Audio","Songs you sing","Nursery rhymes with actions give you something to share.","Your own voice","Where are your hands? Clap with me.",""],
["Books","Board books","Point, name and wait for them to answer.","Your local library","Where's the dog? What does it say?",""]]},
{n:"18 months to 2",h:"A little, slow, and together",p:"If you start now, choose high-quality programs, keep them short and watch together. Name what you see, then do it in real life.",l:[
["Show","Sesame Street (short clips)","Letters, numbers and kindness in small pieces.","PBS KIDS, and some streaming services","Elmo is sad. What could help him?",PK+"sesame"],
["Audio","Music and movement","Dancing to songs gives the fun without the screen.","Any music player, screen face down","Can you stomp? Can you tiptoe?",""],
["Books","Read-aloud picture books","Let them turn pages and repeat favorites.","Your local library","What do you think comes next?",""]]},
{n:"3 to 4",h:"Feelings, routines and play",p:"For ages 2 to 5, pediatric guidance is about one hour a day of quality programs, watched together when you can.",l:[
["Show","Daniel Tiger's Neighborhood","Short songs for big feelings. Ages 3+.","PBS KIDS","What was Daniel's song? When could we use it?",PK+"daniel"],
["Show","Bluey","Imaginative family play in short stories.","Disney+ in many countries","Shall we play that game?","https://www.bluey.tv/"],
["Show","Numberblocks","Playful, clear early counting.","BBC iPlayer, Netflix or YouTube, by country","Can you find three things here?","https://www.blocksuniverse.tv/"],
["App","Khan Academy Kids","Free early reading and math activities.","Phone or tablet","Show me how you solved it.","https://www.khanacademy.org/kids"]]},
{n:"5 to 6",h:"Curiosity and first facts",p:"They can follow a story and ask why. Begin asking what is real, what is pretend and what is an advert.",l:[
["Show","Molly of Denali","An Alaska Native girl's adventures celebrate her heritage. Ages 5+.","PBS KIDS","How did Molly find that out?",PK+"molly"],
["Show","Odd Squad","Young agents solve mysteries with math. Ages 5+.","PBS KIDS","What clue would you look for?",PK+"oddsquad"],
["Show","Emily's Wonder Lab","Science experiments that inspire wonder. Ages 5+.","Netflix","Which one shall we try at home?",""],
["Audio","Circle Round","Folktales from around the world, about 20 minutes.","Any podcast app","What would you have done?","https://www.wbur.org/podcasts/circleround"],
["Make","ScratchJr","Children make their own animated stories.","Tablet","Tell me your story.","https://www.scratchjr.org/"]]},
{n:"7 to 8",h:"How the world works",p:"Interests get strong. Feed them with nature, science and making things, and start comparing two sources.",l:[
["Show","Wild Kratts","Animal science with cartoon adventure.","PBS KIDS","Which part is true, and which is made up?",PK+"wildkratts"],
["Show","Brainchild","Lively science of everyday life. Ages 7+.","Netflix","Did anything surprise you?",""],
["Audio","Wow in the World","Funny science for roughly 5 to 12.","Any podcast app","How could we check that fact?",""],
["Explore","Nat Geo Kids","Animals, places and quizzes. Sit nearby; there may be adverts.","Website","Which fact should we look up?","https://kids.nationalgeographic.com/"]]},
{n:"9 to 10",h:"Making, questioning, choosing",p:"Let them pick from options you both checked. This is a good time to make media as well as watch it.",l:[
["Make","Scratch","Build games and animations, designed for 8 to 16. Shared projects and comments are public, so set it up together.","Website","What were you trying to make people feel?","https://scratch.mit.edu/"],
["Audio","Brains On!","Science answers to questions from children.","Any podcast app","What would you ask them?","https://brainson.org/"],
["Show","A nature documentary","Pick one and preview it. Some hunting scenes can upset.","Your streaming service or library","How do you think they filmed that?",""],
["Family film","Film night, one vote each","Check the Common Sense Media age rating, then let them choose.","Your streaming service","Whose side of the story was missing?","https://www.commonsensemedia.org/movie-reviews"]]}];
function showWatch(i){$('#watchtabs').innerHTML=WATCH.map((b,j)=>`<button type="button" aria-pressed="${i===j}" data-i="${j}">${b.n}</button>`).join('');const w=WATCH[i];
if(!calm.matches)setTimeout(()=>$$('#watchlist article').forEach((c,i)=>c.animate([{opacity:.2,transform:'translateY(18px) scale(.97)'},{opacity:1,transform:'none'}],{duration:480,delay:i*70,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})));$('#watchlist').innerHTML=`<h2>${w.h}</h2><p>${w.p}</p><div class="watch">${w.l.map(([k,t,d,v,q,u])=>`<article><span class="kind">${k}</span><h3>${u?A(u,t):t}</h3><p>${d}</p><p class="small soft">Find it: ${v}</p><p class="ask">"${q}"</p></article>`).join('')}</div><p class="small soft">Services differ by country and change often. "Ages 3+", "5+" and "7+" are Common Sense Media ratings. Other placements are suggestions, so preview an episode first.</p>`}
$('#watchtabs').onclick=e=>{const b=e.target.closest('button');if(b)showWatch(+b.dataset.i)};
showWatch(2);

/* ---------- effects ---------- */
const acc=(rows,body)=>rows.map(r=>`<details><summary><b>${r.t}</b><span>${r.s||''}</span></summary><div class="inside">${body(r)}</div></details>`).join('');
const EFFECTS=[
{t:"Short videos and endless feeds",s:"TikTok, Shorts, Reels",e:["Recommendations can lead from a harmless clip to extreme or upsetting ones.","Autoplay and endless scroll remove the natural stopping point. The AAP warns that some designs encourage compulsive use.","Time goes from sleep, play and homework."],w:["Distress when asked to stop","Cannot say what they watched","Tired or less interested in old hobbies"],d:["Turn autoplay off and set a daily limit for short video","Set the YouTube Shorts limit to zero for younger children","Use 'not interested' together and reset the feed"],q:"How do you feel after twenty minutes of scrolling? Better, worse or the same?"},
{t:"Social media and comparison",s:"Likes, filters and followers",e:["More than three hours a day was linked with double the risk of mental health problems. It can also connect isolated teens and support creativity.","Edited photos can feed worry about looks and belonging."],w:["Checks likes again and again","Harsh comments about their body","Withdraws from friends"],d:["Delay accounts, then begin with private ones","Hide like counts and mute accounts that hurt","Keep use out of the bedroom"],q:"Which accounts make you feel good? Which should we unfollow?"},
{t:"Sexual content",s:"Often found by accident",e:["73% of US teens in a 2022 survey had seen pornography, at an average first age of 12, and 58% by accident.","It can confuse or frighten young children, and give older ones false ideas about bodies, consent and relationships."],w:["Sudden secrecy or hidden browsing","Sexual language beyond their age","Upset or avoiding devices"],d:["Web filter, safe search and Communication Safety on","Talk before it happens, from about age 8, earlier if online alone","React calmly and without shame"],q:"Lots of kids see things online made for adults. If it happens, I'd want to help, not punish."},
{t:"Violence, gore and frightening news",s:"Games, clips and real events",e:["Can bring fear, bad dreams and worry, especially in younger children.","Repeated exposure may make cruelty seem more normal. Research on violent games and real-world violence is debated."],w:["Nightmares or new fears","Acting out violent scenes","Asking again and again if they are safe"],d:["Check ratings from ESRB, PEGI or Common Sense Media","Filter violent content; iOS 27 can block gore in shared images","Watch news with them and limit replays"],q:"What have you heard about this? What questions do you have?"},
{t:"Online games",s:"Chat, spending and hard stops",e:["Games can build skill and friendship.","Open chat lets strangers in, and random paid rewards can work like gambling.","Some designs punish a player for stopping."],w:["Anger when play ends","Unexplained charges or gifts","New friends they will not talk about"],d:["Restrict chat and lock spending","Give a ten-minute warning and let them finish a round","Play together"],q:"Can you teach me to play? Who do you usually play with?"},
{t:"Strangers, grooming and sextortion",s:"A serious danger",e:["An offender builds trust, moves the chat somewhere private, asks for secrets or images, then threatens.","The CyberTipline received 1.4 million online enticement reports in 2025, with more than 80,000 about sextortion. Teenage boys are often targeted for money."],w:["Secretive new online friend or sudden romance","Gifts, money or a second account","Panic, withdrawal or talk of self-harm"],d:["Strangers cannot message; location off in apps","Teach: never move to a private app with someone new",`If threatened: do not pay, save proof, report. See ${A('#help','Get help')}`],q:"If someone ever threatened you with a picture, you could tell me anything. I would be on your side."},
{t:"Violent online networks",s:"Groups that coerce children",e:["The FBI warns that groups such as '764' seek out vulnerable minors on games and social apps and pressure them into hurting themselves or others."],w:["Unexplained injuries or covering up","Harm to animals","Sudden change in sleep, mood or eating","Intense, secret online relationships"],d:["Know who they talk to on Discord and in games","Act quickly on any sign of self-harm","Report in the US at tips.fbi.gov"],q:"Has anyone online ever asked you to prove something by hurting yourself or someone else?"},
{t:"Cyberbullying",s:"At any hour, in front of everyone",e:["A meta-analysis links being cyberbullied with depression.","A child can be both a target and a bully."],w:["Upset after checking the phone","Avoids school or friends","Deletes accounts suddenly"],d:["Save screenshots, block and report","Involve the school","Do not take the phone as punishment for being bullied"],q:"Do you want me to listen, or help you plan what to do?"},
{t:"AI chatbots and companions",s:"Confident, friendly and sometimes wrong",e:["Young people may have a hard time telling simulated emotion from real understanding.","Chatbots can be inaccurate, and teens may be less likely than adults to question them.","72% of US teens surveyed had used an AI companion."],w:["Calls a chatbot a best friend or partner","Uses it in place of people for serious worries","Shares private details"],d:["Use AI together with younger children","Link a parent account and set quiet hours","Say it plainly: AI has no feelings and no real relationship with you"],q:"What do you like asking it? Has it ever been wrong or a bit strange?"},
{t:"False information and deepfakes",s:"Fake news, images and voices",e:["AI makes it harder to know what is true.","Children may believe something because it sounds sure or many people shared it.","Fake nude images of classmates cause real harm and are illegal in many places."],w:["Repeats shocking claims","Says 'everyone knows' with no source","Fear of unlikely dangers"],d:["Practice SIFT weekly","Agree a family code word for emergency calls","Say clearly: never make or share fake sexual images"],q:"How could we find out whether that's true?"},
{t:"Adverts, influencers and data",s:"When the product is attention",e:["Children may miss that a favorite creator is being paid.","Apps collect location, contacts and habits to target them."],w:["Constant requests for brands","Trust in an influencer over everyone else","Signing up with real details"],d:["Turn off ad personalization and tracking","Review app permissions","Spot the sponsor together"],q:"What do you think they earn if you buy that?"},
{t:"Screens and sleep",s:"A setting worth changing tonight",e:["Across 20 studies, bedtime device use went with about twice the odds of too little sleep.","Even an unused device nearby was linked with shorter sleep."],w:["Hard to wake","Moody or unfocused","Messages sent late at night"],d:["Charge all phones outside bedrooms","Stop screens an hour before bed","Use a separate alarm clock"],q:"Let's all charge phones in the kitchen for two weeks and see how we feel."}];
$('#effects-list').innerHTML=acc(EFFECTS,r=>`<div class="cols"><div><h4>What it can do</h4>${ul(r.e)}</div><div><h4>What to watch for</h4>${ul(r.w)}</div><div><h4>What you can do</h4>${ul(r.d)}</div></div><div class="say">"${r.q}"<small>A way to start the conversation</small></div>`);
$('#effects-list details').open=true;

/* ---------- devices ---------- */
const DEV={
"iPhone, iOS 27":{i:`Everyone in the Family Sharing group needs iOS 27 for the new Screen Time. Start on your own phone at Settings > Family > your child's name. ${A("https://support.apple.com/HT201304","Apple's guide")}`,s:[
["Create a Child Account and add it to Family Sharing","Settings > Family. Use the real birth date."],
["Set up Screen Time","Settings > Family > [child] > Screen Time. Choose a passcode only you know."],
["Block adult websites or approve each new one","[child] > Apps & Websites > Restrictions > Filtering > Limit Adult Websites, or Approved Websites Only for Ask to Browse"],
["Approve app downloads and purchases","[child] > Apps & Websites > Restrictions > Ask to Buy > Require Purchase Approval"],
["Set age ratings for content","[child] > Content & Privacy Restrictions"],
["Turn on Communication Safety","[child] > Communication Safety. Covers nudity, gore and violence in shared images and FaceTime."],
["Choose who can contact them","[child] > Allowed Contacts > During Screen Time"],
["Set daily time by category","[child] > Time Allowances > Add"],
["Schedule bedtime and school time","[child] > Screen Time Schedule > turn on Schedule > Add Schedule"],
["Limit Siri writing and image tools","[child] > Content & Privacy Restrictions > Siri"]]},
"iPhone, iOS 26 or older":{i:`Menu names vary a little by version. On your phone, open Settings > Screen Time and choose your child under Family. ${A("https://support.apple.com/108806","Apple's guide")}`,s:[
["Set a Screen Time passcode","Use a different one from the phone's own passcode."],
["Schedule Downtime","Screen Time > [child] > Downtime"],
["Set App Limits","Screen Time > [child] > App Limits"],
["Limit communication","Screen Time > [child] > Communication Limits"],
["Turn on Communication Safety","Screen Time > [child] > Communication Safety"],
["Limit adult websites","Content & Privacy Restrictions > App Store, Media, Web & Games > Web Content"],
["Lock installs and purchases","Content & Privacy Restrictions > iTunes & App Store Purchases. Turn on Ask to Buy in Family Sharing."],
["Review location and privacy","Content & Privacy Restrictions > Location Services"]]},
"Android with Family Link":{i:`Install Google Family Link on your phone, add your child's Google Account, then select your child. ${A("https://families.google/familylink/","Family Link")}`,s:[
["Filter websites","Controls > Google Chrome and Web > Try to block explicit sites, or Only allow approved sites"],
["Turn on SafeSearch","Controls > Google Search > SafeSearch > Filter"],
["Approve downloads","Controls > Google Play > Purchases & download approvals > Require approval for > All content"],
["Set age ratings for apps and games","Controls > Google Play > choose a content type"],
["Choose YouTube access","Controls > YouTube > YouTube Kids Settings or YouTube Settings"],
["Limit app time","Screen time > Time limits > App limits"],
["Set Downtime and School time","Screen time > Schedules"],
["Choose who can call and text","Controls > Contacts, calls & text > Allowed calls & texts (Android 14 and up)"],
["Set up location, openly","Location > Set up location. Tell your child it is on."],
["Plan for age 13","A child can update their account at 13. A parent must approve ending supervision until 18."]]},
"Android without Family Link":{i:`These sit on the child's own phone. Names differ on Samsung and other brands. ${A("https://support.google.com/googleplay/answer/1075738","Google's guide")}`,s:[
["Open parental controls","Settings > Digital Wellbeing & parental controls (or Parental controls on newer phones). Set a PIN."],
["Set time and downtime","Use screen time limits, downtime and app limits in the same menu."],
["Restrict Google Play","Play Store > profile picture > Settings > Family > Content restrictions > Go to Parental controls"],
["Block adult sites with Private DNS","Settings > Network & internet > Private DNS > Private DNS provider hostname > family.cloudflare-dns.com"],
["Remove app permissions","Settings > Privacy > Permission manager > location, camera, microphone"]]},
"Home Wi-Fi":{i:`This covers every device at home. Your router's app or manual shows where DNS settings are. ${A("https://developers.cloudflare.com/1.1.1.1/setup/","Cloudflare setup")} and ${A("https://cleanbrowsing.org/setup","CleanBrowsing setup")}`,s:[
["Change the router's password","Use a new one that your child does not know."],
["Choose one family DNS filter","Cloudflare for Families: 1.1.1.3 and 1.0.0.3. Or CleanBrowsing Family: 185.228.168.168 and 185.228.169.168. Set the provider's IPv6 addresses too if your internet uses IPv6."],
["Test it","Use the filter provider's own test page on a phone connected to Wi-Fi."],
["Pause devices at bedtime","Many router apps can schedule this."],
["Cover mobile data too","Use the phone's own filter, because Wi-Fi filters stop at the front door."]]},
"Windows and Mac":{i:`${A("https://account.microsoft.com/family","Microsoft Family Safety")} manages Windows and Xbox. A Mac uses the same Apple Screen Time as an iPhone.`,s:[
["Give your child a standard account","Keep the administrator password to yourself."],
["Add them to your family group","Windows: account.microsoft.com/family. Mac: System Settings > Family."],
["Turn on web and search filters","Windows filters work in Microsoft Edge, so block other browsers."],
["Set time limits and app ratings","Use the same family page."],
["Check the browser","Remove unknown extensions and turn on SafeSearch."]]},
"Games and TV":{i:`${A("https://www.nintendo.com/us/mobile-apps/parental-controls/","Nintendo")}, ${A("https://www.xbox.com/en-US/family-hub","Xbox")} and ${A("https://www.playstation.com/en-us/parental-controls/","PlayStation")} each have free parent controls.`,s:[
["Nintendo Switch","Use the Parental Controls app for play time and bedtime. GameChat needs approval under 16. Set eShop spending in the Nintendo Account."],
["Xbox","Use the Xbox family app for friends, chat, ratings, time and spending."],
["PlayStation","Use Family and Parental Controls for age level, communication, play time and monthly spending."],
["TV and streaming","Make a kids' profile, add a PIN to adult profiles, and turn autoplay off."],
["YouTube on TV","YouTube app > Settings > Parent code"]]}};
const done=store.get('done',{});
const stepHtml=(g,a)=>a.map(([t,p],i)=>`<li><input type="checkbox" id="s-${g}-${i}" data-k="${g}-${i}" ${done[g+'-'+i]?'checked':''}><label for="s-${g}-${i}"><b>${t}</b><span class="path">${p}</span></label></li>`).join('');
const DK=Object.keys(DEV);
function showDev(i){$('#devtabs').innerHTML=DK.map((k,j)=>`<button type="button" aria-pressed="${i===j}" data-i="${j}">${k}</button>`).join('');const d=DEV[DK[i]];$('#device').innerHTML=`<h2>${DK[i]}</h2><p>${d.i}</p><ul class="steps">${stepHtml('d'+i,d.s)}</ul>`}
$('#devtabs').onclick=e=>{const b=e.target.closest('button');if(b)showDev(+b.dataset.i)};
$('#tonight').innerHTML=stepHtml('t',[["Move phone charging out of bedrooms","Adults' phones too."],["Turn on the web filter","Find the step for your device under Phone settings."],["Require approval for new apps","This one setting stops many workarounds."],["Make accounts private and stop strangers messaging","See App settings."],["Say the sentence","\"You can always tell me, and you won't lose your phone for telling.\""]]);
document.addEventListener('change',e=>{const k=e.target.dataset?.k;if(k){done[k]=e.target.checked;store.set('done',done)}});

/* ---------- apps ---------- */
const APPS=[
{t:"YouTube and YouTube Kids",s:"Choose Kids, a supervised account or a teen account",l:["YouTube Kids: pick Preschool, Younger or Older, or approve content yourself so they only see what you picked","YouTube: You > Settings > Family Center > your child, then edit Content Settings","Disable autoplay, and set a daily Shorts limit, which can be zero","Pause watch history to weaken recommendations"],u:"https://support.google.com/families/answer/10495678"},
{t:"Roblox",s:"Kids 5 to 8, Select 9 to 15",l:["Link a parent account: child's Settings > Parental Controls > Add Parent","Chat needs an age check. It is off by default for the Kids account","Parents can block specific games and manage chat through age 15"],u:"https://about.roblox.com/newsroom/2026/05/what-families-should-know-roblox-kids-select"},
{t:"Instagram",s:"Teen Accounts under 18",l:["Teens start in a 13+ content setting and need a parent to loosen it","Choose Limited Content for a stricter feed without comments","Set up supervision in Family Center for time limits and contacts","Check parent options for AI characters"],u:"https://familycenter.meta.com/"},
{t:"TikTok",s:"Family Pairing",l:["Privacy settings > Family Pairing; you need your own account","Set screen time and Schedule time away","Turn on Restricted Mode and filter keywords","Limit messages and make the account private"],u:"https://www.tiktok.com/safety/en/guardians-guide"},
{t:"Snapchat",s:"Family Center",l:["Settings > Family Center, then invite your teen, who must accept","See friends and who they messaged in the last seven days, but not the messages","Restrict sensitive content","Turn on Ghost Mode so location stays private"],u:"https://parents.snapchat.com/"},
{t:"Discord",s:"Family Center",l:["Connect by QR code in Family Center, with your teen's consent","See activity, not message content","Limit friend requests and direct messages","Keep under-13s off; the app's minimum age is 13 or higher"],u:"https://discord.com/safety-family-center"},
{t:"WhatsApp and group chats",s:"Small settings, big effect",l:["Privacy > Groups > My contacts, so strangers cannot add them","Hide profile photo and last seen from everyone but contacts","Agree that leaving a cruel group is always fine"],u:"https://faq.whatsapp.com/"},
{t:"ChatGPT and other AI",s:"Parent controls for teens",l:["ChatGPT: Settings > Parental controls > Add family member","Keep Reduce sensitive content on; turn off memory, voice or images if you wish","Set quiet hours and study hours","Parents cannot read chats. Safety notifications are on after linking, and are not live monitoring","Character.AI ended open-ended chat for under-18s in November 2025"],u:"https://help.openai.com/en/articles/12315553-parental-controls-on-chatgpt"}];
$('#apps-list').innerHTML=acc(APPS,r=>ul(r.l)+`<p>${A(r.u,"Official page")}</p>`);$('#apps-list details').open=true;

/* ---------- tools ---------- */
const TOOLS=[
["Filters","Cloudflare 1.1.1.1 for Families","https://developers.cloudflare.com/1.1.1.1/setup/","Blocking malware and adult sites on a phone or whole home","Blocks whole sites, so it cannot judge posts inside an app","Free"],
["Filters","CleanBrowsing Family Filter","https://cleanbrowsing.org/filters/","Blocking adult sites and enforcing safe search","Can block mixed sites you want. Android host: family-filter-dns.cleanbrowsing.org","Free option"],
["Filters","Canopy","https://www.canopy.us/","Removing explicit images from pages, social media and AI chats without blocking the whole site","Paid, and needs device-level access","From about $8.33 a month, billed yearly"],
["Filters","Net Nanny","https://www.netnanny.com/","Web filtering","Some recent reviews report reliability and platform limits","Paid"],
["Time and monitoring","Qustodio","https://www.qustodio.com/","Time limits, filters and reports across many devices","Can be very detailed. Choose the least intrusive settings that work","Free for one device; paid from about $59.95 a year"],
["Time and monitoring","Bark","https://www.bark.us/","Alerts about possible bullying, predators or explicit content","Scans private content, so explain that clearly. Coverage varies by app","From $14 a month"],
["Time and monitoring","Aura","https://www.aura.com/","Time limits and filters bundled with identity protection","Does not monitor texts, calls or emails","Paid"],
["Time and monitoring","Google Family Link","https://families.google/familylink/","Time limits, approvals and location on Android","Limited social media insight","Free"],
["Safer phones","Gabb","https://gabb.com/","A first phone without open internet or social media","App choice is limited","Phone plus plan"],
["Safer phones","Pinwheel","https://www.pinwheel.com/","Parent-approved apps and contacts","Check which apps your child really needs","Phone plus plan"],
["Safer phones","Bark Phone","https://www.bark.us/bark-phone/","Controls built into the phone","US only","$260 phone seen, plus plan"],
["Safer videos","Jellies","https://jelliesapp.com/","Human-reviewed videos with no ads or automatic recommendations. Parents choose videos and topics, set time limits and allow offline viewing","Videos are tagged for ages 4+ and 6+. Check device support and price","Check the site"],
["Safer videos","Sensical","https://www.sensical.tv/","15,000+ educational videos reviewed by child development experts, sorted by age, with content blocking and parental time limits","For ages 2 to 10. The current site says 'thousands' of videos","Free"],
["Safer videos","YouTube Kids","https://www.youtubekids.com/","Content you approve yourself, with search off","The other modes rely partly on automated filters","Free"],
["Safer videos","PBS KIDS","https://pbskids.org/","Educational shows and games","Availability depends on country","Free"],
["Reviews and advice","Common Sense Media","https://www.commonsensemedia.org/","Age ratings for films, apps and games before you say yes","Ratings are a guide, and you know your child","Free to read"],
["Reviews and advice","Internet Matters","https://www.internetmatters.org/","Step-by-step guides for controls","Based in the UK","Free"],
["Reviews and advice","AAP Family Media Plan","https://www.healthychildren.org/English/fmp/Pages/MediaPlan.aspx","Building a plan from pediatric guidance","Fill it in together","Free"]];
const TK=["All",...new Set(TOOLS.map(t=>t[0]))];
function showTools(k){$('#tooltabs').innerHTML=TK.map(x=>`<button type="button" aria-pressed="${x===k}">${x}</button>`).join('');$('#toolrows').innerHTML=TOOLS.filter(t=>k==="All"||t[0]===k).map(t=>`<tr><td><b>${A(t[2],t[1])}</b><br><span class="small soft">${t[0]}</span></td><td>${t[3]}</td><td>${t[4]}</td><td>${t[5]}</td></tr>`).join('')}
$('#tooltabs').onclick=e=>{if(e.target.matches('button'))showTools(e.target.textContent)};

/* ---------- help ---------- */
const HELP=[
{t:"Someone is threatening to share images",s:"Sextortion",l:["Do not pay and do not send more. Paying often leads to more demands.","Stop replying, but keep the account and messages as evidence. Do not copy or forward sexual images of a child.","Report to the platform and to the CyberTipline or your national hotline, and to police.",`Use ${A("https://takeitdown.ncmec.org/","Take It Down")} for images taken before age 18. It is free and can be anonymous. The image stays on your device; only a digital fingerprint is shared with participating platforms.`,"Stay close. Shame can become a crisis quickly, so ask directly about thoughts of suicide."]},
{t:"They saw something sexual or violent",s:"By accident or on purpose",l:["Stay calm and thank them for telling you.","Ask what they saw and how they feel. Let them lead.","Give simple, true facts without shame.","Check the filter together and report the content."]},
{t:"An adult or stranger contacted them",s:"Possible grooming",l:["Do not confront or pose as your child.","Save usernames, links and chats.","Block only after saving, then report to the platform, hotline and police.","If they have met or plan to meet, call the police now."]},
{t:"They are being bullied",s:"Online or in group chats",l:["Listen first and ask what they want to happen.","Screenshot, block and report.","Tell the school if classmates are involved. Contact police for threats."]},
{t:"My child hurt someone online",s:"Bullying, sharing or making fakes",l:["Find out what happened before reacting.","Stop the content spreading. If sexual images of a minor are involved, do not copy or share them, and get legal advice before deleting anything.","Help them repair the harm."]},
{t:"They talk about self-harm or seem trapped",s:"Act today",l:["Ask directly. Asking does not put the idea in their head.","Do not leave them alone, and remove means of harm.","Call a crisis line or emergency services.","If someone online is urging it, save evidence and report."]},
{t:"They got around the controls",s:"VPN, second account or old device",l:["Ask what they needed that the rule did not allow.","Use the consequence you already agreed on, and keep it short.","Fix the gap together, and change the rule if they were right."]}];
$('#help-list').innerHTML=acc(HELP,r=>ul(r.l));$('#help-list details').open=true;

/* ---------- quiz ---------- */
const QUIZ=[
["A creator says a drink 'changed my life' and shows a discount code. What is the best first question?",["Is it tasty?","Are they paid if I buy it?","How many likes does it have?"],1,"A code usually means the creator earns something. Payment does not prove it false, but it gives them a reason to praise it."],
["A shocking video of a politician is spreading, and it makes you furious. What now?",["Share it fast so people know","Trust it, because you can see them speaking","Stop, then look for reliable coverage"],2,"Strong feelings are the cue to stop. Video can be faked or cut, so see whether trusted outlets report it."],
["A chatbot gives a confident health answer. What is true?",["It may be wrong, so check with a trusted adult or source","It would warn you if it were wrong","It understands how you feel"],0,"AI can sound certain and be mistaken. It imitates understanding and has no feelings."],
["A player you met in a game gives you free coins and wants to chat on another app. What now?",["Go, because they were kind","Stay in the game, say no and tell a parent","Go, but use a fake name"],1,"Gifts and moving to a private place are both known grooming steps. Telling someone is the safe move."],
["A call from your 'cousin' urgently asks for money. It sounds just like them. What now?",["Send a little","Hang up and call their usual number","Ask for their birthday"],1,"Voices can be cloned and birthdays are easy to find. Calling a known number, or using a family code word, settles it."]];
let qi=0;
function showQ(){const[q,o]=QUIZ[qi];$('#quiz').innerHTML=`<span class="small soft">Scenario ${qi+1} of ${QUIZ.length}</span><h3>${q}</h3><div class="opts">${o.map((x,i)=>`<button type="button" data-o="${i}">${x}</button>`).join('')}</div><div id="qa" aria-live="polite"></div>`}
$('#quiz').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='next'){qi=(qi+1)%QUIZ.length;showQ();return}
const c=QUIZ[qi][2],why=QUIZ[qi][3],ok=+b.dataset.o===c;$$('#quiz .opts button').forEach((x,i)=>{x.disabled=true;if(i===c)x.classList.add('right')});
$('#qa').innerHTML=`<p><b>${ok?'Yes.':'The safer answer is highlighted.'}</b> ${why}</p><p style="margin-top:.8rem"><button class="btn" type="button" id="next">${qi===QUIZ.length-1?'Start again':'Next scenario'}</button></p>`};

/* ---------- agreement ---------- */
const PROM=[["Parents promise",["We will tell you which controls are on and why.","We will not punish you for telling us about something that went wrong.","We will not read private messages unless we believe you are in danger, and we will tell you.","We will put our phones away at meals and bedtime too.","We will review these rules with you every three months."]],
["Child promises",["I will tell you if something online scares, confuses or pressures me.","I will not share my address, school, passwords or private pictures.","I will not meet or move to a private app with someone I only know online.","I will ask before installing an app or spending money.","I will be kind, and I won't share things that could hurt someone."]],
["Together",["Phones charge outside bedrooms at night.","Meals are screen-free.","We check before we believe or share.","If a rule is broken, we talk first and use the consequence we agreed.","Rules loosen as trust grows."]]];
$('#promises').innerHTML=PROM.map(([h,l],i)=>`<fieldset><legend>${h}</legend>${l.map((t,j)=>`<div class="pick"><input type="checkbox" id="p${i}${j}" checked><label for="p${i}${j}">${t}</label></div>`).join('')}</fieldset>`).join('');
function writeAg(){const n=$('#names').value.trim();$('#agtext').value="OUR FAMILY MEDIA AGREEMENT\n"+(n?"For: "+n+"\n":"")+PROM.map(([h,l],i)=>{const on=l.filter((_,j)=>$(`#p${i}${j}`).checked);return on.length?`\n${h}\n`+on.map(x=>"- "+x).join("\n")+"\n":""}).join('')+"\nWe will review this on: ____________\nSigned: ____________   ____________"}
$('#promises').onchange=writeAg;$('#names').oninput=writeAg;
$('#copyag').onclick=async()=>{const t=$('#agtext');try{await navigator.clipboard.writeText(t.value);$('#copymsg').textContent="Copied"}catch{t.focus();t.select();$('#copymsg').textContent="Text selected. Press Ctrl+C or Cmd+C."}};

/* ---------- levitating items: drawn here, purely decorative ---------- */
const P=(d,o='')=>`<path d="${d}" ${o||'fill="currentColor"'}/>`,L='fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"';
const ITEMS={heart:P('M12 21C5 15.500 2 12 2 8.200 2 5.200 4.300 3 7.100 3c1.900 0 3.700 1 4.900 2.700C13.200 4 15 3 16.900 3 19.700 3 22 5.200 22 8.200c0 3.800-3 7.300-10 12.800z'),
shield:P('M12 2l8 3v6c0 5-3.400 9-8 11-4.600-2-8-6-8-11V5z',L)+P('M8.500 12l2.500 2.500 4.500-5',L),phone:`<rect x="6.500" y="2" width="11" height="20" rx="2.500" ${L}/>`+P('M11 18.500h2',L),
play:P('M7 4.500l12 7.500-12 7.500z'),star:P('M12 2l3 6.700 7.200.800-5.400 4.900 1.500 7.200L12 18l-6.300 3.600 1.500-7.200L1.800 9.500 9 8.700z'),
game:`<rect x="2" y="7" width="20" height="11" rx="5.500" ${L}/>`+P('M7 10.500v4M5 12.500h4M16 11.500h.1M18 14h.1',L),chat:P('M4 4h16v12h-9l-5 4v-4H4z',L),book:P('M12 6c-2-1.500-5-2-9-2v14c4 0 7 .5 9 2 2-1.500 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14',L),
lock:`<rect x="5" y="10.500" width="14" height="10" rx="2.500" ${L}/>`+P('M8 10.500V7.500a4 4 0 018 0v3',L),music:P('M9 18V5l11-2v13',L)+'<circle cx="6.500" cy="18" r="2.700" fill="currentColor"/><circle cx="17.500" cy="16" r="2.700" fill="currentColor"/>',
sun:'<circle cx="12" cy="12" r="4.500" fill="currentColor"/>'+P('M12 2v2.500M12 19.500V22M2 12h2.500M19.500 12H22M5 5l1.700 1.700M17.300 17.300L19 19M5 19l1.700-1.700M17.300 6.700L19 5',L),
smile:`<circle cx="12" cy="12" r="9.500" ${L}/>`+P('M8 14c1 2 2.500 3 4 3s3-1 4-3M9 9.500h.1M15 9.500h.1',L),tv:`<rect x="2.500" y="6.500" width="19" height="13" rx="2.500" ${L}/>`+P('M8 2.500l4 4 4-4',L),clock:`<circle cx="12" cy="12" r="9.500" ${L}/>`+P('M12 6.500V12l4 2.500',L),
check:P('M4 13l5 5L20 6',L),bulb:P('M9 18h6M10 21.500h4M12 2.500a6.500 6.500 0 00-4 11.600c.8.700 1 1.400 1 2.400h6c0-1 .2-1.700 1-2.400a6.500 6.500 0 00-4-11.600z',L),search:`<circle cx="10.500" cy="10.500" r="7" ${L}/>`+P('M16 16l5.500 5.500',L),
eye:P('M2 12s3.600-7 10-7 10 7 10 7-3.600 7-10 7S2 12 2 12z',L)+'<circle cx="12" cy="12" r="3" fill="currentColor"/>',chart:P('M5 20V11M12 20V4M19 20v-6',L)};
$$('[data-float]').forEach(el=>{el.insertAdjacentHTML('beforeend',el.dataset.float.split(',').map(k=>`<span class="fl" aria-hidden="true"><svg viewBox="0 0 24 24">${ITEMS[k]}</svg></span>`).join(''));el.classList.toggle('has',!!el.querySelector('img'))});

/* ---------- charts ---------- */
const bars=(id,rows,max)=>$(id).innerHTML=rows.map(([l,v,t])=>`<span>${l}</span><div class="b" title="${l}: ${t}"><i style="width:calc((100% - 6rem) * ${v/max})"></i><b>${t}</b></div>`).join('');
bars('#startbars',[["1 or younger",19,"19%"],["2",20,"20%"],["3",20,"20%"],["4",12,"12%"],["5 or older",29,"29%"]],29);
bars('#teenbars',[["2015",400,"6 h 40 min"],["2021",519,"8 h 39 min"]],519);

/* ---------- gentle motion: everything is visible without it ---------- */
if('animate' in Element.prototype&&!calm.matches){const seen=new WeakSet();const io=new IntersectionObserver(es=>{let n=0;es.forEach(x=>{if(!x.isIntersecting||seen.has(x.target))return;seen.add(x.target);io.unobserve(x.target);const bar=x.target.matches('.bars');
if(bar)x.target.querySelectorAll('i').forEach((b,i)=>b.animate([{transform:'scaleX(0)'},{transform:'none'}],{duration:800,delay:i*90,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'}));
else x.target.animate([{opacity:.25,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:620,delay:70*n++,easing:'cubic-bezier(.2,.8,.2,1)',fill:'backwards'})})},{rootMargin:'0px 0px -6% 0px'});
$$('.panel .cols>div,.paths a,.bars,#tonight li,.say,.quiz,[data-view=literacy] .cols>div').forEach(x=>io.observe(x))}
/* smooth opening for topics */
document.addEventListener('toggle',e=>{const d=e.target;if(d.tagName==='DETAILS'&&d.open&&!calm.matches)d.querySelector('.inside')?.animate([{opacity:.2,transform:'translateY(-8px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'})},true);

/* ---------- page switching ---------- */
function route(e){const h=location.hash.slice(1),found=$$('[data-view]').some(s=>s.dataset.view===h),v=found?h:'home';
$$('[data-view]').forEach(s=>s.hidden=s.dataset.view!==v);
$$('nav a').forEach(a=>a.hash==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
if(!e)return;const sec=$(`[data-view="${v}"]`);sec.classList.remove('enter');void sec.offsetWidth;sec.classList.add('enter');if(e){scrollTo(0,0);$('#main').focus({preventScroll:true})}}
addEventListener('hashchange',route);
showAge();showBand(bandOf(age));showDev(0);showTools("All");showQ();writeAg();route();
