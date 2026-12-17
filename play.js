'use strict';
const panels = [...document.querySelectorAll('.play-panel')];
const nav = [...document.querySelectorAll('[data-play]')];
function showActivity(key) {
  if(!nav.some(b=>b.dataset.play===key)) key='fortune';
  panels.forEach(p=>p.hidden=p.id!=='play-'+key);
  nav.forEach(b=>b.setAttribute('aria-pressed', String(b.dataset.play===key)));
  const url=new URL(location.href);url.searchParams.set('try',key);history.replaceState(null,'',url);
}
nav.forEach(b=>b.addEventListener('click',()=>showActivity(b.dataset.play)));
showActivity(new URLSearchParams(location.search).get('try')||'fortune');
// Western tropical sun signs: approximate conventional calendar dates, for entertainment.
const zodiac = [
 ['Capricorn','♑','Earth','Dec 22 – Jan 19','Your steady steps count, even without a grand announcement.','Moss green','Finish one small task, then give yourself permission to rest.'],
 ['Aquarius','♒','Air','Jan 20 – Feb 18','Your wonderfully weird ideas deserve a little room to grow.','Electric lilac','Follow a curiosity just because it makes you smile.'],
 ['Pisces','♓','Water','Feb 19 – Mar 20','Your imagination is a tiny ocean of possibilities.','Sea lavender','Make a cozy playlist or read a few dreamy pages.'],
 ['Aries','♈','Fire','Mar 21 – Apr 19','Your spark is lovely, and it does not have to burn all day.','Cherry pink','Take one brave little step, no giant leap required.'],
 ['Taurus','♉','Earth','Apr 20 – May 20','Softness and steadiness can be their own superpowers.','Sage green','Make your surroundings a little gentler today.'],
 ['Gemini','♊','Air','May 21 – Jun 20','Your curious mind has permission to explore more than one path.','Butter yellow','Write down that unexpected thought before it flutters away.'],
 ['Cancer','♋','Water','Jun 21 – Jul 22','The care you give others belongs to you, too.','Pearl white','Do something small that makes you feel at home.'],
 ['Leo','♌','Fire','Jul 23 – Aug 22','You can shine brightly without auditioning for anyone’s approval.','Sunset gold','Wear or make something that feels like you.'],
 ['Virgo','♍','Earth','Aug 23 – Sep 22','You are still wonderful when your to-do list is unfinished.','Dusty lavender','Celebrate one tiny thing you did well.'],
 ['Libra','♎','Air','Sep 23 – Oct 22','Your peace matters just as much as everyone else’s.','Rose quartz pink','Choose a little pleasure without overthinking it.'],
 ['Scorpio','♏','Water','Oct 23 – Nov 21','Your depth is a gift; not everything needs to be solved today.','Plum','Write a feeling down and let it breathe.'],
 ['Sagittarius','♐','Fire','Nov 22 – Dec 21','There is adventure in small moments, not only big journeys.','Amethyst','Try something you have been curious about.']
];
const zodiacCutoffs=[20,19,21,20,21,21,23,23,23,23,22,22];
function signForBirthday(month,day){return zodiac[(month-1+(day>=zodiacCutoffs[month-1]?1:0))%12]}
const fortuneBox=document.getElementById('fortune-result'),birthday=document.getElementById('zodiac-birthday');
const today=new Date();birthday.max=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().slice(0,10);
const cosmicThemes=[
 'A small kindness may be the loveliest plot twist today.','The universe is handing you a metaphorical cozy blanket. You deserve a pause.','Mochi sees a tiny opportunity hiding in a perfectly ordinary moment.','Not every chapter needs a dramatic twist. A quiet page is still a good page.','A little creative energy wants somewhere to go. Let yourself make something imperfect.','Mochi suspects today calls for a snack and an entirely unreasonable number of bookmarks.','Give yourself the same gentle pep talk you would give a friend.','Leave a little room in the day for an unexpected delight.','If your plans change, imagine the universe rearranging the furniture for you.','Today is a good excuse to make the ordinary feel a little magical.','Even a cloudy day has its own little sparkles.','You are not behind; your story is unfolding at its own pace.','The tiniest win deserves a dramatic imaginary confetti cannon.','Sometimes the best plot twist is deciding to be kinder to yourself.','Your little corner of the world matters, even on days when you feel small.','A fresh idea might start with a doodle, a walk, or a very silly question.','The stars have no deadline for you. Keep growing at a pace that feels right.','If the day feels noisy, choose one thing that makes it softer.','Mochi’s advice: stretch, drink some water, and be unapologetically curious.','A small act of courage can feel like a magic spell.','You can be a work in progress and still be worth celebrating.','Let the next chapter surprise you, one sentence at a time.','Your imagination is allowed to wander before it finds its way home.','Be proud of the things you do that nobody else notices.'
];
const tinyCharms=['a pressed flower','a purple ribbon','a tiny star bead','a favorite bookmark','a cup of something warm','a smooth little stone','a lavender sticker','a glittery moon','a thrifted button','a folded paper star','a pearl hair clip','a lucky pen','a shell from the beach','a tiny mushroom doodle','a pastel nail color','a hand-made keychain','a ribbon-wrapped book','a little heart charm','a fish-shaped biscuit','a tiny paper crane','a violet bead','a cozy pair of socks','a pocket-sized notebook','a silver star'];
const colors=['Sea lavender','Dusty rose','Amethyst','Sage green','Butter yellow','Moonstone grey','Lilac mist','Pearl white','Cherry blossom pink','Midnight blue','Soft peach','Periwinkle','Mint','Moss green','Cream','Sunset gold','Plum','Baby blue','Deep violet','Coral pink','Silver','Electric lilac','Cocoa brown','Rose quartz pink'];
const hearts=[
 'Send a little hello to someone you miss.','Make time for someone who makes you feel seen.','A kind word to yourself is a lovely place to begin.','You deserve friendships that feel like a safe place to land.','Let a small kindness travel further than you imagined.','You can care deeply and still set gentle boundaries.','Invite a friend to share one ordinary little moment.','Accept a compliment without trying to explain it away.','Remember that you are lovable on quiet days too.','A shared laugh can be its own tiny celebration.','Listen with curiosity, not pressure to fix everything.','Love is allowed to be calm, gentle and uncomplicated.','You do not need to perform to deserve attention.','Give the people you care about room to be themselves.','Write a message of appreciation just because.','Be gentle with the parts of yourself still learning to trust.'
];
const endeavors=[
 'Choose a task you can finish in one focused little sprint.','Try the creative idea you saved for someday.','Ask a question you were afraid sounded silly.','Make room for one playful experiment.','Write a tiny plan before starting the next big thing.','Let done be better than perfectly polished.','Learn one small thing that makes tomorrow easier.','A change in scenery may help your ideas breathe.','Notice how far you have already come.','Start with the easiest corner of a difficult project.','Make a little mood board for a future idea.','Break an intimidating task into three small steps.','Give credit to your hard work, even when it goes unseen.','Try doing something in your own slightly weird way.','Leave yourself a useful note for future you.','Take a moment to notice what is actually working.'
];
const quests=[
 'Read one chapter with a warm drink.','Give yourself five minutes of unhurried quiet.','Create a tiny pixel doodle.','Write one kind sentence to future you.','Pick out a little accessory that sparks joy.','Notice three pretty things around you.','Tidy one tiny space, then stop.','Make a playlist for your current mood.','Try a cute nail color or draw a tiny nail design.','Put an old outfit together in a new way.','Water a plant or admire something green.','Make a paper bookmark.','Take a little screen break and stretch.','Write down a book you want to read.','Do something kind with no expectation of a reward.','Give a small unfinished craft project another chance.','Spend a moment doing nothing productive, guilt-free.','Draw the moon you would like to see tonight.','Organize a pocketful of favorite little things.','Save a quote or idea that makes you smile.','Make a little list of things you appreciate.','Enjoy a favorite snack without rushing.','Choose a tiny creative challenge for the week.','Put on something purple just for fun.'
];
function stableHash(str){let v=2166136261;for(const c of str){v^=c.charCodeAt(0);v=Math.imul(v,16777619)}return v>>>0}
let birthdayReading='',readingDraw=0;
function revealZodiac(identity,draw=0){
 const [year,month,day]=identity.split('-').map(Number);
 const [name,symbol,element,range,affirmation]=signForBirthday(month,day);
 const dateKey=new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Manila'});
 const seed=name+'|'+identity+'|'+dateKey+'|'+draw;
 const pick=(pool,part)=>pool[stableHash(seed+'|'+part)%pool.length];
 fortuneBox.replaceChildren();
 const sig=make('div','zodiac-symbol',symbol+'︎');const label=make('div','eyebrow',element+' sign · '+range);
 const heading=make('h3','',name+', your cosmic note');
 const reading=make('p','zodiac-message',pick(cosmicThemes,'note')+' '+affirmation);
 const personal=make('div','zodiac-personal');
 [['♡ Heart & connections',pick(hearts,'heart')],['✦ Focus & creativity',pick(endeavors,'focus')]].forEach(([k,v])=>{const section=make('div','');section.append(make('strong','',k),make('p','',v));personal.append(section)});
 const lucky=make('div','zodiac-lucky');[['Lucky color',pick(colors,'color')],['Lucky number',String(stableHash(seed+'|number')%99+1)],['Lucky charm',pick(tinyCharms,'charm')]].forEach(([k,v])=>{const b=make('div','');b.append(make('small','',k),make('strong','',v));lucky.append(b)});
 const card=make('div','zodiac-quest');card.append(make('strong','','Your tiny quest ✧'),make('p','',pick(quests,'quest')));
 const redraw=make('button','secondary zodiac-redraw','Another little reading ✧');redraw.type='button';redraw.addEventListener('click',()=>{readingDraw++;revealZodiac(birthdayReading,readingDraw)});
 fortuneBox.append(sig,label,heading,reading,personal,lucky,card,redraw,make('small','muted','A playful birthday reading, not a factual prediction. Come back tomorrow for a fresh daily reading.'));
 fortuneBox.classList.remove('reading-reveal');void fortuneBox.offsetWidth;fortuneBox.classList.add('reading-reveal');
}
document.getElementById('zodiac-form').addEventListener('submit',e=>{e.preventDefault();if(!birthday.value||!birthday.checkValidity())return;birthdayReading=birthday.value;readingDraw=0;revealZodiac(birthdayReading,readingDraw)});
let currentBook=null,currentGenre='',seenBooks=new Set();let readList=readLocal('wyn-reading-list',[]);
const bookResult=document.getElementById('book-result'), saveBook=document.getElementById('save-book'), savedBooks=document.getElementById('saved-books');
function renderSaved(){
  savedBooks.replaceChildren();
  if(!readList.length)savedBooks.append(make('li','muted','No books saved yet.'));
  readList.forEach((book,i)=>{const li=make('li','',book.title+' — '+book.author);const remove=make('button','','Remove');remove.type='button';remove.setAttribute('aria-label','Remove '+book.title);remove.addEventListener('click',()=>{readList.splice(i,1);writeLocal('wyn-reading-list',readList);renderSaved()});li.append(remove);savedBooks.append(li)});
  if(currentBook)saveBook.disabled=readList.some(b=>b.title===currentBook.title);
}
const categoryButtons=[...document.querySelectorAll('[data-book]')];
const categoryNames={'':'All books','romantasy':'Romantasy','fantasy':'Fantasy','romance':'Romance','mystery':'Mystery & thriller','cozy':'Cozy','sci-fi':'Sci-fi','literary':'Fiction','self-help':'Self-growth'};
function displayBook(book){
 currentBook=book;seenBooks.add(book.title);bookResult.replaceChildren();
 const spine=make('div','book-spine');spine.dataset.genre=book.genre;
 const mark=make('span','book-mark',{'romantasy':'♡','fantasy':'✧','romance':'♥','mystery':'☾','cozy':'☕','sci-fi':'✦','literary':'▤','self-help':'✿'}[book.genre]||'✧');
 spine.append(mark,make('small','',book.title));
 const copy=make('div','');copy.append(make('div','eyebrow',categoryNames[book.genre]||book.genre),make('h3','',book.title),make('strong','',book.author),make('p','',book.note));bookResult.append(spine,copy);
 renderSaved();saveBook.textContent=saveBook.disabled?'Already saved ♡':'♡ Save to reading list';
}
function showBook(genre){
 currentGenre=genre;categoryButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.book===genre)));
 const pool=bookShelf.filter(b=>!genre||b.genre===genre);
 if(!pool.length)return;
 let fresh=pool.filter(b=>!seenBooks.has(b.title));if(!fresh.length){pool.forEach(b=>seenBooks.delete(b.title));fresh=pool.filter(b=>b.title!==currentBook?.title)}
 displayBook(choose(fresh.length?fresh:pool));
 document.getElementById('book-count').textContent=pool.length+' '+(genre?'books in this mood':'books to discover');
}
categoryButtons.forEach(b=>b.addEventListener('click',()=>showBook(b.dataset.book)));
document.getElementById('next-book').addEventListener('click',()=>showBook(currentGenre));
saveBook.addEventListener('click',()=>{if(!currentBook||saveBook.disabled)return;readList.push({title:currentBook.title,author:currentBook.author});writeLocal('wyn-reading-list',readList);renderSaved();saveBook.textContent='Saved ♡'});
const catalog=document.getElementById('book-catalog'),bookSearch=document.getElementById('book-search');
function renderCatalog(){const q=bookSearch.value.trim().toLowerCase();catalog.replaceChildren();const results=bookShelf.filter(b=>(b.title+' '+b.author+' '+b.genre).toLowerCase().includes(q));if(!results.length)catalog.append(make('p','muted','No matching books.'));results.forEach(book=>{const b=make('button','catalog-row','');b.type='button';b.append(make('strong','',book.title),make('small','',book.author+' · '+categoryNames[book.genre]));b.addEventListener('click',()=>{currentGenre=book.genre;categoryButtons.forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.book===currentGenre)));displayBook(book);document.getElementById('book-count').textContent=bookShelf.filter(x=>x.genre===currentGenre).length+' books in this mood';});catalog.append(b)})}
bookSearch.addEventListener('input',renderCatalog);renderCatalog();renderSaved();showBook('');
const bigCat=document.getElementById('big-cat');
function react(action){
  if(action==='pet')petCat();else careMochi(action);
}
bigCat.addEventListener('click',()=>react('pet'));
['pet','treat','nap','play'].forEach(a=>document.getElementById('cat-'+a).addEventListener('click',()=>react(a)));
// A 30-second reflex challenge with decoys, golden stars, speed levels, and combos.
let score=0, streak=0, lives=3, target=-1, trap=-1, golden=false, gameActive=false, paused=false, remaining=30000, deadline=0, nextDeadline=0, gameTimer, best=readLocal('wyn-star-rush-best',0);
const scoreEl=document.getElementById('hunt-score'),bestEl=document.getElementById('hunt-best'),statusEl=document.getElementById('hunt-status'),start=document.getElementById('hunt-start'),grid=document.getElementById('star-grid'),clock=document.getElementById('hunt-time'),lifeEl=document.getElementById('hunt-lives'),combo=document.getElementById('hunt-combo'),meter=document.getElementById('hunt-meter'),pause=document.getElementById('hunt-pause');
const tiles=Array.from({length:9},(_,i)=>{const b=make('button','star-tile','·');b.type='button';b.disabled=true;grid.append(b);b.addEventListener('click',()=>hitTile(i));return b});
function multiplier(){return Math.min(4,1+Math.floor(streak/3))}
function updateStats(){scoreEl.textContent=score;clock.textContent=Math.ceil(remaining/1000)+'s';lifeEl.textContent='♡'.repeat(lives)+'·'.repeat(3-lives);lifeEl.setAttribute('aria-label',lives+' lives remaining');combo.textContent='×'+multiplier();meter.style.width=(remaining/30000*100)+'%';bestEl.textContent=best}
function paintBoard(){tiles.forEach((b,i)=>{const isStar=i===target&&gameActive&&!paused,isTrap=i===trap&&gameActive&&!paused;b.disabled=!gameActive||paused;b.textContent=isStar?(golden?'★':'✦'):isTrap?'●':'·';b.classList.toggle('glowing',isStar);b.classList.toggle('golden',isStar&&golden);b.classList.toggle('trap',isTrap);b.setAttribute('aria-label',(isStar?(golden?'Catch golden star':'Catch star'):isTrap?'Black hole':'Empty sky tile')+' '+(i+1));b.dataset.key=String(i+1)})}
function nextStar(){let n=Math.floor(Math.random()*9);if(n===target)n=(n+1)%9;target=n;trap=(target+1+Math.floor(Math.random()*8))%9;golden=Math.random()<.2;nextDeadline=performance.now()+Math.max(520,1350-(30000-remaining)/40);paintBoard()}
function finishGame(message){clearInterval(gameTimer);gameActive=false;paused=false;target=-1;trap=-1;statusEl.textContent=message+' Final score: '+score+' ✧';start.textContent='Play again';pause.disabled=true;pause.textContent='Pause';paintBoard();updateStats();if(score>0)petCat()}
function hitTile(i){if(!gameActive||paused)return;if(i===target){streak++;score+=(golden?3:1)*multiplier();statusEl.textContent=golden?'Golden star! +'+3*multiplier()+' ✨':streak%3===0?'Combo '+multiplier()+'×! Keep going!':'Nice catch!';if(score>best){best=score;writeLocal('wyn-star-rush-best',best)}nextStar()}else if(i===trap){lives--;streak=0;statusEl.textContent='A black hole! Watch those little dark circles.';if(!lives){finishGame('Out of lives. Mochi believes in your next try!');return}nextStar()}else{streak=0;statusEl.textContent='Missed! Look for the bright star.'}updateStats()}
function tick(){if(!gameActive||paused)return;const now=performance.now();remaining=Math.max(0,deadline-now);if(remaining<=0){finishGame('Time’s up!');return}if(now>=nextDeadline){streak=0;nextStar()}updateStats()}
function togglePause(){if(!gameActive)return;if(!paused){remaining=Math.max(0,deadline-performance.now());paused=true;clearInterval(gameTimer);statusEl.textContent='Paused — take a little breath.';pause.textContent='Resume';paintBoard();updateStats()}else{paused=false;deadline=performance.now()+remaining;pause.textContent='Pause';statusEl.textContent='Back to the stars!';nextStar();gameTimer=setInterval(tick,100)}}
start.addEventListener('click',()=>{clearInterval(gameTimer);score=0;streak=0;lives=3;remaining=30000;gameActive=true;paused=false;deadline=performance.now()+remaining;statusEl.textContent='Catch stars, avoid black holes!';start.textContent='Restart';pause.disabled=false;pause.textContent='Pause';nextStar();updateStats();gameTimer=setInterval(tick,100)});
pause.addEventListener('click',togglePause);
nav.forEach(b=>b.addEventListener('click',()=>{if(b.dataset.play!=='game'&&gameActive&&!paused)togglePause()}));
document.addEventListener('visibilitychange',()=>{if(document.hidden&&gameActive&&!paused)togglePause()});
document.addEventListener('keydown',e=>{if(!gameActive||paused||document.getElementById('play-game').hidden||/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName))return;if(/^[1-9]$/.test(e.key)){e.preventDefault();hitTile(Number(e.key)-1)}});
paintBoard();updateStats();
