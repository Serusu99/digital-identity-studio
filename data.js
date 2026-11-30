/* Digital Identity Studio: persona, voice and post-idea engine.
   Every persona is FICTIONAL. Archetypes model *types* of public communication (gamers, pop performers,
   influencers, founders, ...). No real people, names, likenesses or invented quotes are used. */
(function(){
"use strict";
const rngOf=seed=>{let a=(seed>>>0)||1;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const pick=(r,a)=>a[Math.floor(r()*a.length)];
const ri=(r,a,b)=>a+Math.floor(r()*(b-a+1));
const shuffle=(r,a)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const some=(r,a,n)=>shuffle(r,a).slice(0,n);

/* ---------- phrasebook: "text|meaning" ---------- */
const LANGS={
 es:{name:'Español',en:'Spanish',greet:['buenos días|good morning','hola hola|hello hello'],cheer:['vamos|let’s go','dale|come on'],thanks:['gracias|thank you','mil gracias|thanks a lot'],praise:['qué bueno|how good','increíble|incredible'],feel:['me encanta|I love it','qué felicidad|what happiness'],food:['qué rico|so tasty','buen provecho|enjoy your meal']},
 tr:{name:'Türkçe',en:'Turkish',greet:['günaydın|good morning','merhaba|hello'],cheer:['hadi bakalım|come on, let’s see','haydi|let’s go'],thanks:['teşekkürler|thank you','sağ olun|thank you (polite)'],praise:['harika|wonderful','çok güzel|very beautiful'],feel:['bayıldım|I loved it','çok mutluyum|I’m very happy'],food:['afiyet olsun|enjoy your meal','çok lezzetli|very delicious']},
 ko:{name:'한국어',en:'Korean',greet:['좋은 아침|good morning','안녕|hi'],cheer:['화이팅|you can do it!','가자|let’s go'],thanks:['고마워요|thank you','감사합니다|thank you (formal)'],praise:['대박|awesome / wow','최고|the best'],feel:['너무 좋아|I like it so much','행복해|I’m happy'],food:['맛있다|it’s delicious','꿀맛|super tasty (honey taste)']},
 ja:{name:'日本語',en:'Japanese',greet:['おはよう|good morning','こんにちは|hello'],cheer:['がんばろう|let’s do our best','いくぞ|here we go'],thanks:['ありがとう|thank you','感謝|gratitude'],praise:['最高|the best','すごい|amazing'],feel:['うれしい|I’m happy','大好き|I love it'],food:['おいしい|delicious','いただきます|let’s eat (said before a meal)']},
 ar:{name:'العربية',en:'Arabic',greet:['صباح الخير|good morning','مرحبا|hello'],cheer:['يلا|come on','هيا بنا|let’s go'],thanks:['شكراً|thank you','شكراً لكم|thank you all'],praise:['جميل|beautiful','رائع|wonderful'],feel:['الحمد لله|thank God (gratitude)','سعيد جداً|very happy'],food:['بالهنا والشفا|enjoy your meal','لذيذ|delicious']},
 fr:{name:'Français',en:'French',greet:['bonjour|hello / good morning','coucou|hi (casual)'],cheer:['allez|come on','on y va|let’s go'],thanks:['merci|thank you','merci à tous|thanks everyone'],praise:['trop bien|so good','magnifique|beautiful'],feel:['j’adore|I love it','quel bonheur|what happiness'],food:['délicieux|delicious','bon appétit|enjoy your meal']},
 pt:{name:'Português',en:'Portuguese',greet:['bom dia|good morning','oi gente|hi everyone'],cheer:['bora|let’s go','vamos nessa|let’s do this'],thanks:['valeu|thanks (casual)','obrigado|thank you'],praise:['top demais|so cool','lindo|beautiful'],feel:['tô amando|I’m loving it','que saudade|I miss it so much'],food:['que delícia|how delicious','bom apetite|enjoy your meal']},
 zh:{name:'中文',en:'Chinese',greet:['早安|good morning','大家好|hello everyone'],cheer:['加油|keep going!','冲呀|let’s go'],thanks:['谢谢大家|thanks everyone','感谢|thanks'],praise:['太棒了|awesome','真不错|really good'],feel:['好开心|so happy','超喜欢|really love it'],food:['太好吃了|so delicious','真香|so good (smells and tastes great)']},
 hi:{name:'हिन्दी',en:'Hindi',greet:['नमस्ते|hello','सुप्रभात|good morning'],cheer:['चलो|let’s go','चलो चलें|let’s go (together)'],thanks:['शुक्रिया|thank you','धन्यवाद|thank you (formal)'],praise:['बहुत बढ़िया|very good','क्या बात है|wow, nice!'],feel:['बहुत मज़ा आया|I had so much fun','दिल खुश|heart happy'],food:['बहुत स्वादिष्ट|very tasty','मज़ेदार|tasty / fun']}
};
const EN={greet:['good morning','hello everyone'],cheer:['let’s go','come on'],thanks:['thank you','thanks'],praise:['amazing','wow'],feel:['so happy','feeling grateful'],food:['so tasty','yum']};

const FIRST=['Aiko','Mateo','Zeynep','Jun','Amara','Lucas','Priya','Omar','Sofia','Kenji','Leila','Diego','Hana','Tariq','Chloé','Nikolai','Ayşe','Camila','Ravi','Yara','Mina','Luca','Dalia','Emre','Nadia','Jae','Tomás','Isla','Malik','Selin','Rafael','Thandi','Elif','Daniel','Mei'];
const LAST=['Moreno','Okafor','Tanaka','Demir','Silva','Park','Haddad','Novak','Rao','Lindqvist','Costa','Yilmaz','Duarte','Kowalski','Mensah','Ito','Barros','Aydin','Nguyen','Alvarez','Bianchi','Sato','Kaya','Ferreira','Hassan','Moreau','Ortega','Singh','Vargas','Kim'];
const CITIES=['Istanbul','São Paulo','Seoul','Mexico City','Lagos','Cairo','Osaka','Toronto','Manchester','Tucson, AZ','Berlin','Mumbai','Lyon','Bogotá','Melbourne','Nairobi','Madrid','Jakarta','Chicago, IL','Taipei','Lisbon','Phoenix, AZ','Buenos Aires','Dubai'];

/* ---------- archetypes ---------- */
const A=[
{id:'gamer',label:'Competitive gamer & streamer',icon:'🎮',inspired:'Inspired by how pro gamers and streamers talk to their communities',plat:'brief',theme:3,cover:5,av:['🎮','👾','🕹️','⚡'],avbg:[3,7,2],mix:1,langs:['ko','ja','pt','es'],lc:true,fl:['vivid','natural'],emo:['🔥','😭','💀','⚡','🎮','🫡'],
 nick:[['Nova','Pixel','Ghost','Turbo','Lunar','Echo','Blaze','Zero','Neo','Rogue'],['Clutch','Wolf','Byte','Storm','Rift','Ace','Quest','Vibe','Frost','Hex']],
 jobs:['Full-time streamer','University student who streams at night','Esports team player','Game community moderator'],ages:[18,26],
 story:'{name} is {age} and lives in {city}. After class or work, the bedroom turns into a studio: lights on, headset on, and a small but loyal chat waiting. Streaming started as a joke with friends and became the place where {first} feels most like themselves.',
 traits:['competitive','funny','a little shy offline','loyal to the community','perfectionist','night owl'],goal:'Reach 1,000 followers and win a small online tournament.',routine:'Sleeps late, practices for two hours, streams from 9 p.m. until midnight, then reads chat comments before bed.',never:'Insults other players or shares their real address or school.',
 audience:'A fan community',purpose:'To join a community',
 bios:['{L:cheer} • ranked grinder • streams most nights 🎮 be kind in chat','gg only • learning the game in public • {L:thanks} for watching {emo}','clutch or kick • {job} • business email in bio'],heads:['Gamer and content creator'],skills:['Teamwork','Quick decisions','Streaming','Video editing'],hl:['Clips 🎬','Setup','Ranked','Friends'],groups:['Night Owls Squad','Ranked Grinders'],ints:['gaming','esports','speedruns','lo-fi beats'],
 voice:['Lowercase letters and very short sentences show a relaxed, in-group tone.','Slang and abbreviations (gg, ngl, lowkey) work like a password for members of the community.','Emojis replace feelings the writer does not explain: 😭 can mean “this is funny”, not “I am sad”.'],
 gloss:[['gg','good game (said at the end of a match)'],['clutch','winning in a very hard moment'],['sweaty','playing very seriously'],['ngl','not going to lie (honestly)'],['lowkey','a little / secretly'],['no cap','no lie, for real'],['cracked','extremely skilled'],['touch grass','go outside and take a break']],
 hooks:['Which words would a person outside gaming not understand? Is that a problem or the point?','How does this slang create a feeling of belonging to a group?'],
 ideas:[['Clutch moment','gaming',['{pick:1v4|1v3|last second} clutch?? ngl i was shaking {emo} {L:cheer}!! #clutch #gg','just hit a new rank!! {L:thanks} chat for the support {emo} no cap you’re the real mvps #ranked #gg']],
  ['Stream tonight','gaming',['stream tonight 9pm come hang!! trying the new update and it looks cracked {emo} #live #gaming','going live in 10 min. bring snacks and good vibes. {L:greet} everyone {emo} #stream']],
  ['Setup reveal','gaming',['finally upgraded the setup. rgb makes me play 20% better (it doesn’t but lowkey it does) {emo} #setup #battlestation']],
  ['Tilted, then recovered','neon',['lost 5 games in a row. tilted. going to touch grass for an hour 🌱 back later. be kind to each other {emo} #gamingcommunity','rage quit speedrun any% lol. taking a break, back at 8 {emo} #relatable']],
  ['Stream snacks','food',['stream snacks ranked: 1. noodles 2. more noodles 3. {L:food} {emo} #streamfuel']]]},

{id:'popstar',label:'Pop performer on tour',icon:'🎤',inspired:'Inspired by how chart-topping singers and tour performers thank and tease their fans',plat:'snapshot',theme:3,cover:3,av:['🎤','✨','🪩','💿'],avbg:[3,7,5],mix:1,langs:['es','ko','pt','fr'],cap:true,fl:['vivid','warm'],emo:['✨','💖','🎶','🪩','🥹','🌟'],
 jobs:['Pop singer-songwriter','Touring performer','Singer and dancer'],ages:[21,33],hs:['music','official','live'],
 story:'{name}, {age}, grew up in {city} singing in the kitchen and uploading covers at night. Today the shows are bigger, the schedule is crazy, and the one thing that stays the same is the conversation with the fans, which {first} writes personally on the tour bus.',
 traits:['warm','disciplined','theatrical','emotional','grateful','perfectionist'],goal:'Finish the album and sell out a hometown show.',routine:'Warm-up and tea at noon, rehearsal in the afternoon, sound check, show, then replies to fans before sleeping.',never:'Posts private family details or complains about fans.',
 audience:'A fan community',purpose:'To keep in touch with family',
 bios:['singer • songwriter • new album soon ✨ {L:thanks} for being my family','tour life 🎤 {L:greet}, world • management in bio','making songs that feel like home {emo}'],heads:['Singer-songwriter | On tour now'],skills:['Songwriting','Live performance','Vocal coaching'],hl:['Tour 🎤','Studio','Fans 💖','Behind the scenes'],groups:['Fan Club Official','Songwriters Circle'],ints:['music','dance','fashion','travel'],
 voice:['Exclamation marks and capital letters show excitement and closeness with fans.','Words like “family”, “together” and “you” build a personal relationship with a very large audience.','Announcements (tour, new music) are mixed with gratitude, so the post sells and thanks at the same time.'],
 gloss:[['drop','to release new music'],['era','a period with a special style or album'],['sold out','all tickets are gone'],['stan','a very strong fan (can be positive or negative)'],['sneak peek','a small preview']],
 hooks:['Who is “you” in these posts? Is it one person or many?','Which parts are announcements and which parts are emotional connection?'],
 ideas:[['Tour announcement','concert',['TOUR DATES ARE LIVE!! {L:greet} to all my fans, I can’t wait to see your faces {emo} #tour #newera','The tour starts next month. {L:thanks} for every stream, every message, every song you sang back to me {emo} #tour']],
  ['Studio sneak peek','vinyl',['in the studio until sunrise… something special is coming {emo} #newmusic #studiolife','a little sneak peek of the new song. tell me what you feel? {L:feel} {emo} #newmusic']],
  ['Fan art love','art',['your fan art made me cry (happy tears) {L:thanks}!! keep sending them {emo} #fanart']],
  ['Pre-show ritual','mood',['pre-show ritual: tea, stretching, {pick:deep breaths|a tiny dance party} {emo} #backstage #showday']],
  ['After the show','neon',['What a night. {L:thanks}. I will remember this crowd forever {emo} #thankyou #live']]]},

{id:'influencer',label:'Lifestyle influencer',icon:'💄',inspired:'Inspired by how lifestyle creators mix languages, brands and everyday life',plat:'snapshot',theme:7,cover:0,av:['💄','🌸','🫶','✨'],avbg:[7,0,3],mix:2,langs:['es','fr','pt','ko','ar','hi','tr'],fl:['warm','vivid'],emo:['✨','🫶','🥹','☕','🌸','💕'],
 jobs:['Lifestyle content creator','Social media freelancer','Part-time creator and student'],ages:[20,32],hs:['daily','vibes','style'],
 story:'{name} is {age} and lives in {city}. {first} started posting outfits and café finds between classes, and now brands send products. The tricky part is staying “real” when everything is photographed.',
 traits:['social','organized','trend-aware','multilingual','sensitive to feedback','creative'],goal:'Sign a long-term partnership with a brand {first} truly likes.',routine:'Plans content on Sundays, films in morning light, edits on the bus, answers comments on lunch breaks.',never:'Posts a sponsored item without saying it is sponsored.',
 audience:'People online I don’t know',purpose:'To make new friends',
 bios:['{L:greet}, loves ✨ outfits • cafés • everyday magic • collabs: link in bio','just me and my camera 📸 {L:praise}!! daily life, in 3 languages','soft life, big dreams {emo} {L:feel} • DM for collabs'],heads:['Content creator | Lifestyle, travel and everyday style'],skills:['Content creation','Photography','Brand partnerships','Storytelling'],hl:['GRWM ☕','Travel ✈️','Favorites','Q&A'],groups:['Creators Club','Café Hoppers'],ints:['fashion','cafés','travel','photography'],
 voice:['The writer changes languages in the same caption (translanguaging) to sound close to different followers.','Stretched words (“sooo”), capital letters and many emojis copy the rhythm of speaking.','Phrases like “link in bio” and “not an ad” build trust while also selling.'],
 gloss:[['GRWM','get ready with me (a video of getting ready)'],['OOTD','outfit of the day'],['link in bio','the link is on my profile page'],['collab','a partnership with a person or brand'],['swipe','move to the next photo']],
 hooks:['Why might this person mix languages in one caption? Who feels included, and who might not?','Where is the line between a personal post and an advertisement?'],
 ideas:[['GRWM morning','coffee',['{L:greet} loves!! GRWM for a sooo busy day {emo} outfit links in bio #grwm #ootd','{L:greet}!! new morning routine: coffee, music, and 10 minutes of silence {emo} #morningroutine {#L:greet}']],
  ['Travel moment','sunset',['{L:praise}!! this view is not real 😭 swipe for the sunset {emo} #travel {#L:praise}','golden hour in my favorite place. {L:feel}!! {emo} #goldenhour #wanderlust']],
  ['Honest favorites','desk',['ok but I’m obsessed with this planner… not an ad, just {L:feel} {emo} #favorites #organized']],
  ['Café find','food',['{L:food}!! found the cutest café, 10/10 would come back {emo} #foodie #cafehopping','this brunch deserves a standing ovation. {L:praise}! {emo} #brunch']],
  ['Q&A','mood',['you asked, I answered!! 5 things nobody tells you about moving abroad {emo} #qna {#L:thanks}']]]},

{id:'footballer',label:'Football star on and off the pitch',icon:'⚽',inspired:'Inspired by how top footballers post about matches, teammates and family',plat:'snapshot',theme:4,cover:2,av:['⚽','🏆','🥇','🔥'],avbg:[4,5,1],mix:1,langs:['es','pt','fr','ar'],cap:true,fl:['natural','vivid'],emo:['⚽','🙏','💪','🔥','🏆','❤️'],
 jobs:['Professional footballer','Youth academy forward','University team captain'],ages:[19,33],hs:['10','fc','official'],
 story:'{name}, {age}, comes from {city}, where {first} played in the street until sunset. Fame came after a few big games, but the posts stay short and humble because the team always comes first.',
 traits:['humble','disciplined','family-oriented','competitive','superstitious','calm under pressure'],goal:'Win a title with the team and open a free football school at home.',routine:'Gym at 7, training at 10, lunch with teammates, physio, early sleep. Posts photos after matches and training.',never:'Criticizes teammates or the coach in public.',
 audience:'A fan community',purpose:'To share a hobby',
 bios:['footballer ⚽ family first • {L:thanks} to everyone who believes','work hard, stay humble {emo} {L:cheer}','one team • one dream • one season at a time'],heads:['Professional footballer'],skills:['Teamwork','Leadership','Discipline','Resilience'],hl:['Match day ⚽','Training','Family','Charity'],groups:['Youth Academy Friends','Fans Worldwide'],ints:['football','fitness','family','community work'],
 voice:['Short, simple sentences sound confident and humble at the same time.','Thanks to “fans”, “team” and “coach” shows that success belongs to a group, not just one person.','One word from the player’s home language can be a way of saying “this is where I come from”.'],
 gloss:[['match day','the day of a game'],['clean sheet','no goals against the team'],['full time','the end of the game'],['squad','the full team group']],
 hooks:['Which words show humility? Which words show pride?','Why might a famous person choose very short captions?'],
 ideas:[['Match day','pitch',['Match day. {L:cheer}!! Together we go again {emo} #matchday #teamwork','Big game tonight. Thank you for the support. We give everything {emo} #matchday']],
  ['Early training','gym',['Early training. No shortcuts, only work {emo} #training #discipline']],
  ['Win celebration','pitch',['What a night! {L:thanks} to the fans, you gave us everything {emo} #victory #fulltime']],
  ['Family day','sunset',['Day off. Family, food and good energy {L:feel} {emo} #family #grateful']],
  ['Youth academy visit','forest',['Visited the youth academy today. These kids have big dreams. {L:feel} {emo} #community #nextgeneration']]]},

{id:'founder',label:'Tech founder voice',icon:'🚀',inspired:'Inspired by how startup founders write short, bold posts about building',plat:'brief',theme:6,cover:5,av:['🚀','💡','📈','🧠'],avbg:[6,2,5],mix:0,langs:['hi','zh','es'],cap:true,fl:['natural','cool'],emo:['🚀','📈','🧠','🔥','👇','⚡'],
 jobs:['Startup founder','Product builder','Co-founder and CEO'],ages:[24,38],
 story:'{name}, {age}, left a stable job in {city} to build a small software company with two friends. Every post is part journal, part marketing, and part reminder to stay focused.',
 traits:['ambitious','fast-talking','curious','impatient','optimistic','always working'],goal:'Reach profitability before the money runs out.',routine:'Wakes at 5:30, writes before email, meets users every week, posts a lesson at night.',never:'Shares customer information or numbers that are not true.',
 audience:'Possible employers',purpose:'To share news and opinions',
 bios:['Building {pick:tools for teachers|apps for small business|AI for everyday life}. Learning in public. Opinions are my own.','Founder. Builder. 3 pivots so far {emo} Hiring soon.','Making software people actually use. {emo}'],heads:['Founder & CEO | Building products people love'],skills:['Product strategy','Fundraising','Leadership','Public speaking'],hl:['Launch','Team','Lessons','Hiring'],groups:['Founders Circle','Build in Public'],ints:['startups','AI','product design','coffee'],
 voice:['Short bold statements (“Hot take:”) invite agreement or argument.','Business jargon (ship, scale, pivot, runway) signals belonging to the startup world.','Numbers and lists make opinions look like facts.'],
 gloss:[['ship','to release a product to users'],['MVP','minimum viable product, the simplest first version'],['pivot','to change the business direction'],['runway','how long the money will last'],['scale','to grow bigger']],
 hooks:['Which sentences are facts and which are opinions presented as facts?','How does jargon make the writer look expert, and who is excluded?'],
 ideas:[['Hot take','desk',['Hot take: your first version should be embarrassing. If it isn’t, you waited too long. {emo} #startup #shipit']],
  ['Launch day','city',['We shipped. 3 years, 2 pivots, 1 very tired team. {L:thanks} to everyone who believed early {emo} #launch #buildinpublic']],
  ['Lesson of the week','books',['Lesson from year one: talk to users every week. Not monthly. Weekly. {emo} #buildinpublic #lessons']],
  ['Morning routine','coffee',['5:30 coffee. Inbox zero by 7. Deep work until noon. Boring wins. {emo} #productivity #founderlife']],
  ['Remote team','city',['Our team is {pick:six people in four time zones|small but loud}. {L:cheer}! Remote work works if you write clearly. {emo} #remotework']]]},

{id:'linkedin',label:'Professional networker',icon:'💼',inspired:'Inspired by the polished “career update” style of professional networks',plat:'linkwork',theme:2,cover:1,av:['💼','🤝','📊','🎯'],avbg:[2,1,6],mix:0,langs:['fr','es','hi'],cap:true,fl:['natural','cool'],emo:['🚀','🙏','🎯','💡','📈','🤝'],
 jobs:['Marketing coordinator','Junior data analyst','Project assistant','Recent graduate'],ages:[22,35],
 story:'{name}, {age}, works as a {job} in {city}. Every promotion, course and conference becomes a post, because a stronger profile means better opportunities. The writing is polished and positive on purpose.',
 traits:['professional','positive','organized','ambitious','careful with words','a good networker'],goal:'Move into a leadership role within three years.',routine:'Reads industry news with breakfast, posts at 8:15 a.m., replies to comments after lunch.',never:'Posts anything negative about a boss or a company.',
 audience:'Possible employers',purpose:'To find a job or internship',
 bios:['{job} | Passionate about people, data and clear communication | Open to new opportunities','I help teams turn ideas into results. Lifelong learner. {emo}','Early-career professional. Curious, collaborative, coffee-powered.'],heads:['{job} | Turning ideas into results'],skills:['Communication','Project management','Excel','Teamwork','Presentation skills'],hl:['Projects','Certificates','Volunteering','Events'],groups:['Young Professionals Network','Women in Business'],ints:['leadership','career growth','public speaking','mentoring'],
 voice:['Positive vocabulary (excited, grateful, humbled) is used even for ordinary news.','Numbered lists and short paragraphs make the post easy to scan.','Questions at the end (“Agree?”) are designed to get comments and visibility.'],
 gloss:[['humbled','feeling grateful and a little surprised (often used to sound modest)'],['open to work','looking for a job'],['network','to meet people for career reasons'],['upskill','to learn new work skills']],
 hooks:['How does the writer sound modest and proud at the same time?','Which feelings are missing from this style of writing?'],
 ideas:[['New role','city',['I’m excited to share that I’m starting a new role as {job}! Grateful to everyone who supported me. {emo} #newbeginnings #grateful']],
  ['Three lessons','books',['3 lessons from my first year at work:\n1. Ask questions early.\n2. Feedback is a gift.\n3. Consistency beats talent.\nAgree? #careeradvice #growth']],
  ['Networking event','concert',['Great conversations at today’s meetup. {L:thanks} to the organizers and everyone I met! {emo} #networking #community']],
  ['Volunteering','forest',['Spent the weekend volunteering at a local clean-up. Leadership is also about service. {emo} #volunteering #community']],
  ['Certificate','desk',['Certified! Hours of study, one exam, and a lot of coffee {emo} #learning #professionaldevelopment']]]},

{id:'foodie',label:'Food creator & home cook',icon:'🍜',inspired:'Inspired by how food creators describe tastes, memories and recipes',plat:'snapshot',theme:0,cover:0,av:['🍜','🥘','🧁','🍳'],avbg:[0,5,1],mix:2,langs:['tr','es','ja','hi','ar','zh'],fl:['warm','vivid'],emo:['🍜','😋','🔥','🥘','🧄','✨'],
 jobs:['Home cook and creator','Culinary student','Café assistant'],ages:[20,40],hs:['eats','kitchen','cooks'],
 story:'{name}, {age}, learned to cook from family in {city}. After moving away, cooking became a way to feel at home. Posts are part recipe, part memory.',
 traits:['generous','curious','a little messy','nostalgic','playful','detail-focused'],goal:'Publish a small cookbook of family recipes in two languages.',routine:'Markets on Saturdays, test recipes on Sundays, photographs food before it gets cold.',never:'Uses someone else’s recipe photo without credit.',
 audience:'People online I don’t know',purpose:'To share a hobby',
 bios:['recipes, markets and memories 🍜 {L:food}! cooking in two languages','home cook • big flavors • {L:greet} from my kitchen {emo}','learning grandma’s recipes one pot at a time'],heads:['Food creator | Home cooking and family recipes'],skills:['Recipe writing','Food photography','Meal planning'],hl:['Recipes 🍜','Markets','Family','Fails 😅'],groups:['Home Cooks Club','Farmers Market Friends'],ints:['cooking','markets','baking','travel'],
 voice:['Sensory adjectives (crispy, juicy, warm) make the reader imagine taste.','Dish names stay in the original language, because translation would lose meaning and culture.','Short instructions (“20 minutes, one pan”) show a friendly teacher voice.'],
 gloss:[['one-pan','a recipe that uses only one pan'],['meal prep','cooking food in advance for the week'],['brunch','a late breakfast and lunch together'],['flat white','a type of coffee with milk']],
 hooks:['Why might the writer keep food words in the home language?','What do the pictures communicate that the words do not?'],
 ideas:[['Recipe of the week','food',['This week’s recipe: {pick:lemon pasta|spicy noodles|veggie curry}. 20 minutes, one pan, zero stress. {L:food}! {emo} #homecooking #recipe']],
  ['Market haul','plants',['Saturday market haul: tomatoes that actually smell like tomatoes {emo} #farmersmarket #fresh']],
  ['Family recipe','food',['Grandma’s recipe, my version. {L:food}. Some memories taste like home {emo} #familyrecipe']],
  ['Café find','coffee',['Found the best flat white in town. The latte art alone? {L:praise}! #coffeetime']],
  ['Baking fail','food',['Baking fail of the day (it tastes fine though) {emo} #bakingfail #realtalk']]]},

{id:'traveler',label:'Travel vlogger',icon:'🧳',inspired:'Inspired by how travel creators show places and learn local words',plat:'snapshot',theme:1,cover:1,av:['🧳','🌍','🏔️','📷'],avbg:[1,4,5],mix:2,langs:['es','ja','ar','pt','tr','ko','fr'],cap:true,fl:['vivid','warm'],emo:['🌍','✈️','📷','🏔️','🌅','🧳'],
 jobs:['Travel creator','Remote worker and traveler','Exchange student and blogger'],ages:[21,37],hs:['travels','roams','wanders'],
 story:'{name}, {age}, left {city} with one backpack and a laptop. Every country brings a new language to try, a new market to photograph, and a new reason to say thank you.',
 traits:['adventurous','open-minded','flexible','budget-aware','talkative','curious about languages'],goal:'Visit 30 countries and learn to say thank you in each language.',routine:'Wakes with the sun, explores until noon, works from a café, edits photos on the train.',never:'Treats a culture like a costume or posts exact locations of private homes.',
 audience:'People online I don’t know',purpose:'To make new friends',
 bios:['30 countries to go ✈️ {L:greet} from the road • travel tips below','collecting sunsets and local words {emo}','one backpack, many languages • {L:thanks} for coming along'],heads:['Travel creator | Culture, food and slow travel'],skills:['Photography','Storytelling','Budget planning','Cultural curiosity'],hl:['Asia ✈️','Food','Hikes','Tips'],groups:['Backpackers Worldwide','Language Exchange'],ints:['travel','languages','hiking','street food'],
 voice:['Place names and local words create a “you are there” feeling.','Imperatives (“Go early!”, “Try this”) turn the post into advice.','Switching to a local language shows respect, but can also look like performance.'],
 gloss:[['hidden gem','a great place few people know'],['off the beaten path','away from popular tourist places'],['wanderlust','a strong desire to travel'],['itinerary','a plan for a trip']],
 hooks:['When does using a local word feel respectful, and when might it feel like performance?','Who is the “insider” and who is the “outsider” in these posts?'],
 ideas:[['Hidden gem','mountains',['Found a trail with zero tourists and one very friendly goat. {L:praise}!! {emo} #hiddengem #offthebeatenpath']],
  ['Golden hour','sunset',['Golden hour hits different here. {L:feel} {emo} #sunset #travel {#L:praise}']],
  ['Road trip','road',['Road trip day 4: bad playlist, great views, {L:cheer} {emo} #roadtrip']],
  ['Local word of the day','city',['Today’s local word: “{L:thanks}”. Saying thank you in the local language changes everything {emo} #travel #learnalanguage']],
  ['Forest walk','forest',['Needed this quiet. Sometimes the best itinerary is no itinerary {emo} #slowtravel']]]},

{id:'fandom',label:'Fandom account (K-pop / anime)',icon:'💜',inspired:'Inspired by how fan communities celebrate music, shows and their favorite members',plat:'brief',theme:3,cover:3,av:['💜','⭐','🎵','🌸'],avbg:[3,2,7],mix:3,langs:['ko','ja'],fl:['vivid','warm'],emo:['💜','😭','✨','🥹','🫶','🎶'],
 jobs:['University student and fan account admin','Fan translator','Fan community moderator'],ages:[18,27],nick:[['Moon','Star','Mochi','Luna','Sakura','Honey','Cloud','Pastel'],['Stan','Fan','Bias','Dreams','Notes','Archive','Fancam','Voice']],
 story:'{name} is {age}, lives in {city}, and runs a fan account with thousands of followers from around the world. {first} translates interviews, collects fancams and organizes fan projects, usually at 2 a.m. because of time zones.',
 traits:['passionate','generous','very online','a little dramatic','loyal','good with languages'],goal:'Organize a fan birthday project with fans from ten countries.',routine:'Checks new releases first thing, translates during breaks, posts live reactions at night.',never:'Shares private information about the artists or attacks other fans.',
 audience:'A fan community',purpose:'To join a community',
 bios:['fan account 💜 {L:praise} • translations • time zone: always tired','stan responsibly {emo} {L:thanks} for being here','your favorite fandom archive • be kind, stay hydrated'],heads:['Fan community admin'],skills:['Translation','Community moderation','Video editing'],hl:['Comeback 🎶','Fan art','Translations','Concert'],groups:['Fandom Worldwide','Translation Team'],ints:['K-pop','anime','fan art','concerts'],
 voice:['Capital letters and repeated letters (AAAA) show intense emotion in text.','Fandom vocabulary (bias, comeback, stan) works as a shared language across countries.','Words from the artists’ language are used as a sign of closeness to the fandom.'],
 gloss:[['stan','a very devoted fan'],['bias','your favorite member of a group'],['comeback','a new music release'],['fancam','a video of one performer made by a fan'],['ult','your ultimate favorite']],
 hooks:['How does the fandom create its own language? Who can read it easily?','Why might fans write in a language that is not their first language?'],
 ideas:[['Comeback reaction','concert',['THE COMEBACK TEASER JUST DROPPED AAAAAA {L:praise} {emo} #comeback #stan','not me crying at 3am over a 20 second teaser {L:praise}!! {emo} #comeback']],
  ['Ticket panic','concert',['got the tickets?? i’m literally shaking {L:cheer}!! {emo} #concert #fandom']],
  ['Fan art','art',['new fan art is done!! {L:thanks} for all the kind comments {emo} #fanart']],
  ['Study playlist','vinyl',['playlist for studying (it’s 100% songs by my bias, sorry not sorry) {emo} #playlist']],
  ['Merch haul','desk',['merch haul arrived!! my wallet is crying but my heart is full {L:feel} {emo} #merch']]]},

{id:'studygram',label:'Study-with-me student',icon:'📚',inspired:'Inspired by how students share routines, notes and motivation online',plat:'snapshot',theme:1,cover:4,av:['📚','✏️','🧠','☕'],avbg:[1,5,2],mix:1,langs:['ko','ja','fr','tr','zh'],fl:['film','natural'],emo:['📚','✏️','☕','✨','🧠','🌿'],
 jobs:['University student','Graduate student','Language learner'],ages:[18,26],hs:['studies','notes','desk'],
 story:'{name}, {age}, studies in {city} and began posting study sessions to stay motivated. Now a small community studies together online, with silent livestreams and shared schedules.',
 traits:['organized','quiet','ambitious','stressed but hopeful','loves stationery','encouraging'],goal:'Finish the degree with honors and help others build study habits.',routine:'Wakes at 6, library from 8 to 12, pomodoro timers, nightly review, early bedtime.',never:'Shares exam answers or compares grades.',
 audience:'Classmates',purpose:'To join a community',
 bios:['studying {pick:linguistics|engineering|biology} • notes, goals, tea ☕ {L:cheer}!','study with me • pomodoro fan • progress over perfection {emo}','future {job} • daily routines and motivation'],heads:['Student | Study tips and learning routines'],skills:['Time management','Note-taking','Research','Presentation skills'],hl:['Study with me','Notes 📚','Exam week','Snacks'],groups:['Study Together','Language Learners Club'],ints:['studying','stationery','languages','tea'],
 voice:['Lists and schedules (“8–10: reading”) show control over time.','Encouraging imperatives (“You’ve got this”) address the reader as a study partner.','Calm vocabulary and soft colors create a quiet, focused atmosphere.'],
 gloss:[['pomodoro','a study method with 25 minutes of work and short breaks'],['study with me','a video or live session where people study together'],['all-nighter','staying awake all night to study'],['burnout','extreme tiredness from too much work']],
 hooks:['What does this profile say about the pressure to be productive?','How do the colors and objects support the message of calm?'],
 ideas:[['Study with me','desk',['study with me: 2 hours, 4 pomodoros, 1 big cup of tea {emo} you’ve got this! #studywithme #studygram']],
  ['Exam week','books',['exam week = coffee, notes and tiny breaks. {L:cheer}! {emo} #examweek #studymotivation']],
  ['Library morning','books',['6:30 a.m. library. the quiet is my favorite sound {emo} #library #morningroutine']],
  ['Study snack','coffee',['brain food: tea + one square of chocolate {emo} #studysnacks']],
  ['Progress check','mood',['small progress is still progress. 3 chapters done today {emo} #progressnotperfection']]]},

{id:'poet',label:'Poet & short-story writer',icon:'🪶',inspired:'Inspired by how contemporary poets post short poems and thoughts online',plat:'gather',theme:6,cover:3,av:['🪶','🌙','📖','🖋️'],avbg:[6,2,5],mix:2,langs:['tr','es','ar','fr','ja'],lc:true,fl:['film','mono'],emo:['🌙','🪶','🌿','✨'],
 jobs:['Poet and writer','Creative writing student','Librarian who writes at night'],ages:[19,45],hs:['writes','poems','ink'],
 story:'{name}, {age}, writes on the back of receipts in {city}. Short poems began as private notes and are now shared online, often in two languages because feelings sometimes arrive in the other one.',
 traits:['reflective','quiet','observant','sensitive','independent','romantic about words'],goal:'Publish a first poetry book with poems in two languages.',routine:'Writes at dawn, edits at lunch, reads old poems at night.',never:'Explains the poem too much.',
 audience:'People online I don’t know',purpose:'To share news and opinions',
 bios:['small poems for big feelings 🌙 {L:greet}','i write what the night tells me','words, moons, maps {emo} writes in two languages'],heads:['Poet and writer'],skills:['Creative writing','Editing','Public reading'],hl:['Poems','Reading','Quotes'],groups:['Open Mic Nights','Poetry Corner'],ints:['poetry','books','night walks','tea'],
 voice:['Line breaks and lowercase letters give the text a quiet, slow rhythm.','Metaphors (moon, road, water) make personal feelings feel universal.','A phrase in another language can carry a feeling that English does not hold the same way.'],
 gloss:[['open mic','an event where anyone can read or perform'],['verse','a line of poetry'],['metaphor','saying one thing is another thing']],
 hooks:['Which words change when the writer switches language, and why?','What do the empty spaces and line breaks communicate?'],
 ideas:[['Night poem','forest',['the moon is a quiet teacher\nshe says: be soft,\nbe slow,\nbe here\n#poetry {emo}']],
  ['Morning in two languages','sunset',['{L:greet} —\nthe light remembers us\nbefore we remember ourselves\n#poetry #morning']],
  ['Gratitude poem','mood',['{L:thanks}\nfor the small things:\nbread, rain,\na friend’s voice on the phone\n#gratitude #poem']],
  ['City poem','city',['the city never sleeps,\nit only dims its eyes\nand hums to the ones awake\n#citypoem {emo}']],
  ['Book note','books',['reading by lamplight.\nevery page a small door.\n#amreading {emo}']]]},

{id:'fitness',label:'Fitness coach',icon:'💪',inspired:'Inspired by how fitness coaches motivate followers with short, direct posts',plat:'snapshot',theme:0,cover:0,av:['💪','🏃','🥗','⏱️'],avbg:[0,4,5],mix:1,langs:['es','pt','tr','ar'],fl:['vivid','natural'],emo:['💪','🔥','🏃','🥗','⏱️','✅'],
 jobs:['Personal trainer','Fitness creator','Marathon runner and coach'],ages:[22,40],hs:['fit','coach','strong'],
 story:'{name}, {age}, started running in {city} after a hard year. Training became a way to feel strong, and now {first} coaches others who want simple, honest routines.',
 traits:['energetic','direct','supportive','disciplined','a morning person','honest about failures'],goal:'Build a community challenge with 1,000 participants.',routine:'Runs at 6, trains clients all day, plans meals on Sundays, records short tips between sessions.',never:'Promotes extreme diets or shames bodies.',
 audience:'People online I don’t know',purpose:'To share a hobby',
 bios:['coach • runner • simple routines that work 💪 {L:cheer}!','day 1 or day 100, just start {emo}','strong body, kind mind • online coaching in bio'],heads:['Certified personal trainer | Simple, sustainable fitness'],skills:['Coaching','Motivation','Nutrition basics','Program design'],hl:['Workouts 💪','Meal prep','Runs','Q&A'],groups:['Run Club','Strong Together'],ints:['running','strength training','healthy cooking','sleep'],
 voice:['Imperative verbs (Start. Drink water. Rest.) sound like a coach speaking directly to you.','Numbers (reps, minutes, days) make the message feel scientific and clear.','Before-and-after language can be motivating but also create pressure.'],
 gloss:[['reps','repetitions: how many times you do an exercise'],['PR','personal record, your best result'],['meal prep','preparing meals in advance'],['rest day','a day without hard training']],
 hooks:['How does the imperative voice create authority? Is it always helpful?','What body ideas do the images communicate without saying them?'],
 ideas:[['Early workout','gym',['6 a.m. workout. 4 sets, 10 reps, zero excuses. {L:cheer}! {emo} #workout #consistency']],
  ['Sunrise run','sunset',['5 km before work. Slow is still moving. {emo} #running #morningrun']],
  ['Meal prep','food',['Sunday meal prep: rice, veggies, protein. 40 minutes, 5 lunches. {L:food} {emo} #mealprep']],
  ['Rest day reminder','mood',['Rest is part of training. Sleep, water, walk. That’s today’s plan {emo} #restday']],
  ['Challenge','pitch',['30 days. 20 minutes a day. Who’s in? {L:cheer}!! {emo} #challenge #strongtogether']]]},

{id:'meme',label:'Meme & humor account',icon:'😂',inspired:'Inspired by how humor pages write short, relatable jokes',plat:'brief',theme:5,cover:4,av:['😂','🐸','🤡','🧃'],avbg:[5,0,4],mix:0,langs:['es','tr','pt'],lc:true,fl:['vivid','film'],emo:['😭','💀','🫠','🙃','🧃','🤡'],
 nick:[['Soggy','Tired','Chaotic','Crispy','Sleepy','Awkward','Hungry','Cursed'],['Toast','Goblin','Bean','Noodle','Potato','Raccoon','Pigeon','Sock']],
 jobs:['Humor page admin','Student who makes memes','Office worker by day, meme page by night'],ages:[17,30],
 story:'{name} is {age}, lives in {city}, and posts jokes about tiny everyday problems: sleep, money, homework, group chats. Nobody knows what {first} looks like, and that is part of the joke.',
 traits:['observant','deadpan','self-deprecating','night owl','kind under the jokes','allergic to mornings'],goal:'Make 100,000 strangers laugh at the same sentence.',routine:'Collects ideas all day, writes in the evening, posts at 11 p.m. when people are bored.',never:'Makes fun of people for things they cannot change.',
 audience:'People online I don’t know',purpose:'To share news and opinions',
 bios:['relatable content for tired people {emo}','daily jokes • please be nice in the comments','not a doctor, not a plan, just vibes'],heads:['Humor page'],skills:['Writing','Timing','Editing'],hl:['Best of','Relatable','Cats'],groups:['Meme Lab','Tired People Support Group'],ints:['memes','cats','sleep','snacks'],
 voice:['Formats like “pov:” and “me:” are templates; the joke is in the small change.','Lowercase and no punctuation sound casual and tired on purpose.','The humor depends on shared experiences, so the audience must feel “that’s me”.'],
 gloss:[['pov','point of view (“pov: you…”)'],['relatable','something many people feel is true for them'],['me when…','a meme format showing a typical reaction'],['mood','a feeling that matches the post']],
 hooks:['What knowledge must a reader have to understand this joke?','Why is humor a powerful way to show identity?'],
 ideas:[['3 a.m. thoughts','desk',['nobody:\nme at 3am: i should learn a new language {emo} #relatable','me: i’ll sleep early tonight\nme at 3am: what if i opened 47 tabs {emo} #mood']],
  ['Suspicious cat','cat',['my cat has been staring at the wall for 20 minutes. she knows something {emo} #catsofinstagram #cursed']],
  ['Money problems','coffee',['me: i’ll save money this month\nme: *buys a $6 coffee because it’s a mood* {emo} #relatable']],
  ['Snack logic','food',['pov: you said “just one snack” and now there is a plate and a tv show {emo} #foodie #mood']],
  ['Group chat','neon',['group chat at 2am: 47 messages\nme in the morning: “what happened” {emo} #relatable']]]},

{id:'activist',label:'Community organizer',icon:'🌱',inspired:'Inspired by how community organizers invite neighbors to take action',plat:'gather',theme:4,cover:2,av:['🌱','✊','🌍','📣'],avbg:[4,1,5],mix:1,langs:['es','ar','hi','fr','pt'],cap:true,fl:['natural','warm'],emo:['🌱','🌍','🤝','📣','💚','✨'],
 jobs:['Community organizer','Volunteer coordinator','Environmental club president'],ages:[19,42],hs:['together','community','action'],
 story:'{name}, {age}, lives in {city} and organizes neighborhood events: clean-ups, free workshops and language exchanges. Posts are invitations, because change starts with people showing up.',
 traits:['inclusive','persuasive','patient','organized','hopeful','tired but motivated'],goal:'Open a community garden that serves the whole neighborhood.',routine:'Answers volunteers in the morning, meets local groups in the afternoon, posts event updates at night.',never:'Posts private details of volunteers or spreads unchecked information.',
 audience:'Classmates',purpose:'To join a community',
 bios:['neighbors helping neighbors 🌱 {L:greet} • join an event this month','community garden • free workshops • everyone welcome {emo}','small actions, shared work {L:thanks} for showing up'],heads:['Community organizer'],skills:['Organizing','Public speaking','Volunteer coordination','Fundraising'],hl:['Events','Volunteers','Garden','Workshops'],groups:['Neighborhood Action','Green Campus Club'],ints:['community','gardening','sustainability','education'],
 voice:['“We” and “together” create a group identity and invite the reader in.','Calls to action (Join us. Bring a friend.) are the main purpose of each post.','Dates, places and times make the post practical, not only emotional.'],
 gloss:[['volunteer','a person who helps without payment'],['call to action','words that ask people to do something'],['turnout','how many people come to an event'],['grassroots','started by ordinary people in a community']],
 hooks:['Who is included in “we”? Who might feel left out?','Which details make this post feel trustworthy?'],
 ideas:[['Clean-up day','forest',['Clean-up day this Saturday, 9 a.m. at the park. Gloves provided. Bring a friend! {L:cheer}! {emo} #cleanup #community']],
  ['Community meeting','desk',['Community meeting tonight at 7. Everyone’s voice counts, in any language. {emo} #community #together']],
  ['Thank the volunteers','mood',['{L:thanks} to our 42 volunteers! You turned an empty lot into a garden {emo} #volunteers']],
  ['Free workshop','books',['Free workshop on Thursday: how to start a school library. Open to all. {emo} #education #community']],
  ['Garden update','plants',['The first tomatoes are here! {L:feel} {emo} #communitygarden']]]},

{id:'musician',label:'Indie musician',icon:'🎸',inspired:'Inspired by how independent musicians share songs, demos and process',plat:'snapshot',theme:5,cover:3,av:['🎸','🎹','🎧','🥁'],avbg:[5,3,2],mix:2,langs:['es','fr','pt','tr','ja'],fl:['film','warm'],emo:['🎸','🎶','🌙','✨','🥹','🎧'],
 jobs:['Indie singer-songwriter','Bedroom producer','Street musician and student'],ages:[19,35],hs:['music','sounds','band'],
 story:'{name}, {age}, records songs in a small room in {city} using a borrowed microphone and a very patient neighbor. Posts share unfinished ideas, because fans like to see the process.',
 traits:['vulnerable','creative','self-critical','generous with credit','night owl','curious'],goal:'Release a first EP and play a real stage.',routine:'Works a day job, writes lyrics on the bus, records at night, posts a 20-second demo on Fridays.',never:'Posts a song they did not write without credit.',
 audience:'A fan community',purpose:'To share a hobby',
 bios:['songs from a small room 🎸 new single friday • {L:thanks} for listening','bedroom producer • lyrics in two languages {emo}','making sounds that feel like late-night walks'],heads:['Independent musician'],skills:['Songwriting','Music production','Guitar','Live performance'],hl:['Demos 🎧','Gigs','Lyrics','Gear'],groups:['Indie Music Collective','Open Mic Friends'],ints:['indie music','vinyl','lyrics','recording'],
 voice:['Honest, unfinished language (“a rough demo”) makes the artist seem close and real.','Lyrics in another language can carry emotion that translation would flatten.','Gratitude toward listeners is repeated, because independent artists depend on support.'],
 gloss:[['demo','an early, unfinished version of a song'],['single','one song released alone'],['EP','a short album'],['open mic','an event where anyone can perform']],
 hooks:['Why show unfinished work? What does it say about authenticity?','How do the language choices in the lyrics change the audience?'],
 ideas:[['Demo Friday','vinyl',['rough demo of a new song. tell me if it makes you feel something {emo} #demo #newmusic','late night demo. the neighbors are asleep, so it’s very quiet {emo} #bedroompop']],
  ['Gig night','concert',['first gig tonight. {L:cheer}!! please be kind to my shaky hands {emo} #livemusic #indie']],
  ['Lyrics','neon',['lyrics note: the second verse is in my first language. some feelings fit better there {emo} #lyrics']],
  ['New single','mood',['new single out friday. {L:thanks} for every message that kept me writing {emo} #newsingle']],
  ['Gear','art',['my guitar has 3 stickers and 1 secret scratch from a very good night {emo} #gear']]]},

{id:'reporter',label:'Local news reporter',icon:'🎙️',inspired:'Inspired by the neutral, factual style of news reporting',plat:'brief',theme:6,cover:1,av:['🎙️','📰','📻','🗞️'],avbg:[6,2,5],mix:0,langs:['es','ar'],cap:true,fl:['natural','cool'],emo:[''],
 jobs:['Local news reporter','Campus newspaper editor','Radio journalist'],ages:[22,45],hs:['reports','news','local'],
 story:'{name}, {age}, reports from {city}. The job is to be fast and accurate: confirm the facts, name the sources and avoid opinion. Even a short post goes through two checks.',
 traits:['precise','neutral','curious','deadline-driven','skeptical','calm'],goal:'Win a regional prize for a story about the local community.',routine:'Scans local updates at 6, interviews in the afternoon, writes by deadline, posts a short summary.',never:'Posts unverified information or personal opinions about the story.',
 audience:'People online I don’t know',purpose:'To share news and opinions',
 bios:['Reporter covering {city}. Tips welcome. Views are my own.','{job}. Facts first. Sources always named.','Local news, community voices, clear facts.'],heads:['{job} | Covering {city}'],skills:['Interviewing','Fact-checking','Writing under deadline','Photography'],hl:['Reports','Interviews','Community','Corrections'],groups:['Local Journalists Network','Press Club'],ints:['local news','politics of daily life','photography','radio'],
 voice:['Passive and neutral verbs (“was reported”, “according to”) avoid showing personal opinion.','Facts come first: who, what, where, when.','Emojis are rare, because they can look like emotion or opinion.'],
 gloss:[['according to','a phrase that names the source of information'],['developing story','news that is still changing'],['on the record','information that can be quoted with the source’s name'],['correction','an update that fixes a mistake']],
 hooks:['How does the language avoid opinion? Can language ever be fully neutral?','What would change if the same news were written by a friend?'],
 ideas:[['City update','city',['Road repairs on Main Street will continue until Friday, according to the city office. Drivers should expect delays. #localnews']],
  ['Match report','pitch',['The home team won 2-1 on Saturday night in front of 8,000 fans. The winning goal came in the 89th minute. #sports #localnews']],
  ['Community event','forest',['More than 200 volunteers took part in Sunday’s river clean-up, organizers said. #community']],
  ['Interview','desk',['In an interview today, the school principal said new library hours will start next month. #education']],
  ['Late-night update','neon',['Developing: power has returned to most neighborhoods after an evening outage, the utility said. #localnews']]]},

{id:'researcher',label:'Academic researcher',icon:'🔬',inspired:'Inspired by how researchers share papers, talks and lab life online',plat:'linkwork',theme:1,cover:1,av:['🔬','📑','🧪','🎓'],avbg:[1,2,6],mix:0,langs:['fr','es','zh','tr'],cap:true,fl:['natural','film'],emo:['🧵','📑','🔬','🎓'],
 jobs:['PhD student','Assistant professor','Postdoctoral researcher'],ages:[24,45],hs:['research','lab','phd'],
 story:'{name}, {age}, works in {city} on questions about how people communicate. Online, they share papers and conference talks, but also the less glamorous side of research: failed experiments and reviewer comments.',
 traits:['careful','curious','self-critical','generous with sources','busy','a good teacher'],goal:'Defend the thesis and publish two papers.',routine:'Reads papers in the morning, analyzes data after lunch, teaches twice a week, writes at night.',never:'Overstates results or posts unpublished data.',
 audience:'Professors',purpose:'To share news and opinions',
 bios:['{job} | Interested in language, technology and learning | Views are my own','Researching how people communicate. Learning to write shorter abstracts.','{job}. Coffee, code and citations.'],heads:['{job} | Language, technology and education'],skills:['Research design','Academic writing','Data analysis','Teaching'],hl:['Papers','Conferences','Teaching','Tools'],groups:['Applied Linguistics Network','Graduate Student Association'],ints:['language learning','educational technology','research methods','teaching'],
 voice:['Hedging (“suggests”, “may”, “preliminary”) shows caution and honesty about evidence.','Nominalization (“the analysis of…”) sounds formal and compresses information.','Citations and links build authority and let others check the claim.'],
 gloss:[['preprint','a paper shared before official publication'],['peer review','other experts check a paper before it is published'],['hedging','using careful words like “may” or “suggests”'],['abstract','a short summary of a research paper']],
 hooks:['How does hedging change the way the claim sounds? Is it weakness or honesty?','Which words would a first-year student need to look up?'],
 ideas:[['New paper','books',['New paper out! We find preliminary evidence that students’ multilingual repertoires support academic writing. Link in replies. {emo} #research #linguistics']],
  ['Conference','concert',['Presented at today’s conference. Thank you for the thoughtful questions, they will improve the next version of the study. {emo} #conference']],
  ['Reviewer 2','desk',['Reviewer comments received. 14 pages. Humbling and helpful. Back to work. {emo} #academiclife']],
  ['Teaching moment','coffee',['Today my students explained the lesson better than I did. Teaching is learning twice. {emo} #teaching']],
  ['Lab life','art',['A failed experiment is still data. Notes saved, tea refilled. {emo} #phdlife']]]}
];

/* ---------- more languages and phrase categories (workout, weekend, tired, wish) ---------- */
LANGS.de={name:'Deutsch',en:'German',greet:['guten Morgen|good morning','hallo zusammen|hello everyone'],cheer:['los geht’s|here we go','auf geht’s|let’s go'],thanks:['danke|thank you','vielen Dank|thanks a lot'],praise:['mega|awesome','richtig gut|really good'],feel:['ich liebe es|I love it','so glücklich|so happy'],food:['lecker|tasty','guten Appetit|enjoy your meal'],
 workout:['Training erledigt|workout done','geschafft|done / made it'],weekend:['schönes Wochenende|have a nice weekend','endlich Freitag|finally Friday'],tired:['so müde|so tired','Feierabend|end of the workday'],wish:['schönen Tag noch|have a nice day','bleib dran|keep at it']};
LANGS.pcm={name:'Naijá',en:'Nigerian Pidgin',greet:['how far|how are you? / hi','wetin dey|what’s up'],cheer:['make we go|let’s go','oya now|come on'],thanks:['thank you o|thank you (emphasis)','I dey appreciate|I appreciate'],praise:['e sweet well well|it’s really great','correct|great / right on'],feel:['I dey happy|I’m happy','no wahala|no problem / all good'],food:['chop well|eat well','e sweet|it tastes good'],
 workout:['gym don do|gym is done','e don finish|it is finished'],weekend:['weekend don land|the weekend has arrived','make we enjoy|let’s enjoy'],tired:['body dey pain me|my body hurts','I tire|I’m tired'],wish:['God go butter your bread|may God bless you (idiom)','e go better|it will get better']};
const MORE={
 es:{workout:['entreno hecho|workout done','a por otro día|on to another day'],weekend:['buen fin de semana|have a good weekend','por fin viernes|finally Friday'],tired:['estoy cansado|I’m tired','qué sueño|so sleepy'],wish:['que tengan un lindo día|have a nice day','con todo|with full effort']},
 tr:{workout:['antrenman tamam|workout done','bugün de spor yaptım|I worked out today too'],weekend:['hayırlı cumalar|blessed Friday','iyi hafta sonları|have a good weekend'],tired:['çok yorgunum|I’m very tired','uykum var|I’m sleepy'],wish:['hayırlı günler|good wishes for the day','iyi günler|have a good day']},
 ko:{workout:['오운완|workout done today (오늘 운동 완료)','운동 끝|workout finished'],weekend:['주말 잘 보내요|have a good weekend','불금|Friday night (“fiery Friday”)'],tired:['피곤해|I’m tired','졸려|sleepy'],wish:['좋은 하루 보내세요|have a good day','화이팅 하세요|keep it up']},
 ja:{workout:['今日も筋トレ|training again today','トレーニング完了|training complete'],weekend:['週末だ|it’s the weekend','よい週末を|have a good weekend'],tired:['眠い|sleepy','疲れた|tired'],wish:['良い一日を|have a good day','今日も頑張ろう|let’s do our best today too']},
 ar:{workout:['تمرين اليوم تمام|today’s workout is done','خلصت التمرين|I finished training'],weekend:['جمعة مباركة|blessed Friday','عطلة سعيدة|happy weekend'],tired:['تعبت|I’m tired','أحتاج للنوم|I need sleep'],wish:['يومكم سعيد|have a happy day','بالتوفيق|good luck']},
 fr:{workout:['séance terminée|session finished','objectif du jour validé|today’s goal done'],weekend:['bon week-end|have a good weekend','enfin vendredi|finally Friday'],tired:['je suis crevé|I’m exhausted (casual)','trop fatigué|too tired'],wish:['bonne journée|have a good day','bon courage|good luck / hang in there']},
 pt:{workout:['treino feito|workout done','missão cumprida|mission accomplished'],weekend:['sextou|it’s Friday! (slang)','bom fim de semana|have a good weekend'],tired:['tô cansado|I’m tired','que sono|so sleepy'],wish:['foco, força e fé|focus, strength and faith','tenha um ótimo dia|have a great day']},
 zh:{workout:['今日打卡|checked in today (workout done)','运动完成|workout complete'],weekend:['周末愉快|happy weekend','终于周五|finally Friday'],tired:['好累|so tired','困了|sleepy'],wish:['祝你开心|wishing you happiness','每天进步一点点|improve a little every day']},
 hi:{workout:['आज की कसरत पूरी|today’s workout done','वर्कआउट हो गया|workout done'],weekend:['शुभ सप्ताहांत|happy weekend','आज संडे है|it’s Sunday'],tired:['थकान हो गई|I’m tired','बहुत नींद आ रही है|I’m very sleepy'],wish:['शुभ दिन|have a good day','आगे बढ़ते रहो|keep moving forward']}
};
Object.keys(MORE).forEach(k=>Object.assign(LANGS[k],MORE[k]));
Object.assign(EN,{workout:['workout done','training done'],weekend:['happy weekend','finally Friday'],tired:['so tired','need sleep'],wish:['have a great day','keep going']});

/* ---------- regions: names, cities and local hashtag habits ---------- */
const R=[
{id:'ko',label:'Korea',lang:'ko',demo:['Korean'],country:'South Korea',food:'Korean (bibimbap with small side dishes)',cities:['Seoul','Busan','Incheon','Daegu','Jeju'],
 f:['Ji-woo','Seo-yeon','Min-ji','Ha-eun','Soo-ah','Yuna','Da-eun','Chae-won','Hye-jin','Eun-ji'],m:['Min-jun','Do-yoon','Seo-jun','Hyun-woo','Jae-min','Tae-yang','Ji-ho','Joon-ho','Sung-min','Woo-jin'],l:['Kim','Lee','Park','Choi','Jung','Kang','Yoon','Han','Shin','Song'],
 tags:{fitness:['#오운완','#헬스타그램','#운동스타그램','#운동','#다이어트'],food:['#맛스타그램','#먹스타그램','#맛집','#일상'],travel:['#여행스타그램','#여행','#국내여행'],daily:['#일상','#데일리','#소통','#맞팔'],study:['#공스타그램','#공부','#스터디'],music:['#음악','#노래','#플레이리스트'],gaming:['#게임스타그램','#게이머'],fashion:['#데일리룩','#ootd']}},
{id:'ja',label:'Japan',lang:'ja',demo:['Japanese'],country:'Japan',food:'Japanese (bento with onigiri and grilled fish)',cities:['Tokyo','Osaka','Kyoto','Fukuoka','Sapporo'],
 f:['Aiko','Yui','Hana','Sakura','Mio','Rina','Haruka','Nanami','Misaki','Kaori'],m:['Haruto','Ren','Sota','Kenji','Yuto','Daiki','Takumi','Kaito','Ryota','Shun'],l:['Tanaka','Sato','Ito','Watanabe','Yamamoto','Nakamura','Kobayashi','Kato','Yoshida','Sasaki'],
 tags:{fitness:['#筋トレ','#ジム','#トレーニング','#ダイエット'],food:['#グルメ','#ランチ','#カフェ巡り','#おうちごはん'],travel:['#旅行','#旅スタグラム','#絶景'],daily:['#日常','#今日の一枚','#おはよう'],study:['#勉強垢','#勉強記録','#朝活'],music:['#音楽','#ライブ','#今日の一曲'],gaming:['#ゲーム','#ゲーム実況'],fashion:['#今日のコーデ','#ootd']}},
{id:'zh',label:'China',lang:'zh',demo:['Chinese'],country:'China',food:'Chinese (dumplings and stir-fried vegetables)',cities:['Shanghai','Beijing','Chengdu','Guangzhou','Shenzhen','Hangzhou'],
 f:['Mei','Xiaoyu','Yutong','Ruoxi','Jiaying','Lan','Ning','Hui','Shu','Yanran'],m:['Wei','Hao','Jun','Ming','Zihan','Yichen','Haoran','Kai','Bo','Chen'],l:['Wang','Li','Zhang','Liu','Chen','Yang','Zhao','Huang','Zhou','Wu'],
 tags:{fitness:['#健身打卡','#今日运动','#健身日常','#减脂'],food:['#美食','#探店','#今日份美食'],travel:['#旅行','#旅游打卡','#citywalk'],daily:['#日常','#vlog','#生活记录'],study:['#学习打卡','#自律','#每日学习'],music:['#音乐','#演唱会','#歌单'],gaming:['#游戏','#电竞'],fashion:['#穿搭','#ootd']}},
{id:'in',label:'India',lang:'hi',demo:['Indian'],country:'India',food:'Indian (thali with dal, rice and roti)',cities:['Mumbai','Delhi','Bengaluru','Hyderabad','Pune','Jaipur'],
 f:['Priya','Ananya','Diya','Kavya','Meera','Riya','Isha','Neha','Aditi','Sanya'],m:['Arjun','Rohan','Aarav','Vikram','Kabir','Ishaan','Rahul','Aditya','Karan','Dev'],l:['Sharma','Patel','Singh','Iyer','Mehta','Reddy','Nair','Gupta','Kapoor','Joshi'],
 tags:{fitness:['#fitnessmotivation','#gymlife','#fitindia'],food:['#foodie','#indianfood','#chailover'],travel:['#incredibleindia','#travelgram'],daily:['#dailylife','#goodvibes'],study:['#studygram','#examprep'],music:['#bollywood','#music'],gaming:['#gamer','#mobilegaming'],fashion:['#ootd','#desistyle']}},
{id:'tr',label:'Türkiye',lang:'tr',demo:['Turkish'],country:'Türkiye',food:'Turkish (breakfast spread with cheese, olives and tea)',cities:['Istanbul','Ankara','Izmir','Antalya','Bursa'],
 f:['Zeynep','Elif','Ayşe','Selin','Defne','Ece','Deniz','Merve','Yağmur','Irmak'],m:['Emre','Mert','Can','Burak','Kerem','Efe','Arda','Eren','Yusuf','Berk'],l:['Yılmaz','Kaya','Demir','Çelik','Şahin','Aydın','Öztürk','Arslan','Doğan','Aksoy'],
 tags:{fitness:['#spor','#antrenman','#fitness'],food:['#lezzet','#yemek','#kahvaltı'],travel:['#gezi','#seyahat','#istanbul'],daily:['#günaydın','#hayat','#keyif'],study:['#ders','#çalışma'],music:['#müzik','#konser'],gaming:['#oyun','#gamer'],fashion:['#kombin','#moda']}},
{id:'ar',label:'Arab world',lang:'ar',demo:['Arab','Middle Eastern'],country:'the Middle East',food:'Middle Eastern (hummus, falafel and flatbread)',cities:['Cairo','Dubai','Riyadh','Amman','Casablanca','Beirut'],
 f:['Layla','Nour','Salma','Yasmin','Hala','Dina','Maya','Rania','Lina','Farah'],m:['Omar','Karim','Youssef','Tariq','Ziad','Hamza','Samir','Adel','Khaled','Nabil'],l:['Haddad','Hassan','Mansour','Khalil','Saleh','Nasser','Farouk','Abbas','Rahman','Saad'],
 tags:{fitness:['#رياضة','#لياقة','#تمرين'],food:['#أكل','#مطبخ','#لذيذ'],travel:['#سفر','#سياحة'],daily:['#صباح_الخير','#يوميات'],study:['#دراسة','#جامعة'],music:['#موسيقى','#حفلة'],gaming:['#قيمر','#العاب'],fashion:['#ستايل','#موضة']}},
{id:'pt',label:'Brazil',lang:'pt',demo:['Brazilian'],country:'Brazil',food:'Brazilian (rice, beans, grilled chicken and salad)',cities:['São Paulo','Rio de Janeiro','Belo Horizonte','Salvador','Curitiba','Recife'],
 f:['Camila','Beatriz','Larissa','Juliana','Mariana','Isabela','Fernanda','Luana','Thaís','Gabriela'],m:['Lucas','Rafael','Gustavo','Matheus','Bruno','Thiago','Felipe','Caio','Diego','André'],l:['Silva','Souza','Costa','Oliveira','Santos','Pereira','Barros','Ferreira','Almeida','Rocha'],
 tags:{fitness:['#treino','#foconotreino','#vidasaudavel'],food:['#comidaboa','#receitas','#gastronomia'],travel:['#viagem','#viajar','#turismo'],daily:['#bomdia','#diadevida','#gratidão'],study:['#estudos','#vestibular','#enem'],music:['#música','#show'],gaming:['#gamer','#jogos'],fashion:['#lookdodia','#moda']}},
{id:'es',label:'Spain',lang:'es',demo:['Spanish'],country:'Spain',food:'Spanish (tapas and tortilla)',cities:['Madrid','Barcelona','Valencia','Sevilla','Bilbao'],
 f:['Lucía','Sofía','Paula','Carmen','Marta','Elena','Laura','Claudia','Irene','Alba'],m:['Pablo','Javier','Álvaro','Daniel','Sergio','Adrián','Hugo','Diego','Marcos','Iván'],l:['García','Martínez','López','Sánchez','Fernández','Gómez','Ruiz','Díaz','Moreno','Navarro'],
 tags:{fitness:['#entrenamiento','#gimnasio','#fitnessmotivacion'],food:['#gastronomia','#tapas','#recetas'],travel:['#viajar','#escapada','#viajes'],daily:['#buenosdias','#findesemana','#vidasana'],study:['#estudiar','#universidad','#oposiciones'],music:['#musica','#concierto'],gaming:['#gamer','#videojuegos'],fashion:['#ootd','#moda']}},
{id:'mx',label:'Mexico',lang:'es',demo:['Mexican'],country:'Mexico',food:'Mexican (tacos with salsas and lime)',cities:['Mexico City','Guadalajara','Monterrey','Puebla','Oaxaca','Mérida'],
 f:['Valeria','Ximena','Regina','Fernanda','Renata','Camila','Daniela','Mariana','Paola','Andrea'],m:['Santiago','Mateo','Emiliano','Diego','Leonardo','Sebastián','Ángel','Carlos','Miguel','Luis'],l:['Hernández','García','Martínez','López','González','Rodríguez','Pérez','Ramírez','Torres','Flores'],
 tags:{fitness:['#gym','#entrenamiento','#fitnessmexico'],food:['#tacos','#comidamexicana','#antojitos'],travel:['#viajeros','#mexico','#viajar'],daily:['#buenosdias','#vidadiaria'],study:['#estudiante','#universidad'],music:['#musica','#concierto'],gaming:['#gamer','#videojuegos'],fashion:['#outfit','#moda']}},
{id:'fr',label:'France',lang:'fr',demo:['French'],country:'France',food:'French (a bistro lunch with bread and salad)',cities:['Paris','Lyon','Marseille','Toulouse','Bordeaux','Lille'],
 f:['Chloé','Léa','Manon','Camille','Inès','Louise','Jade','Sarah','Emma','Clara'],m:['Lucas','Hugo','Louis','Nathan','Théo','Maxime','Antoine','Julien','Enzo','Paul'],l:['Martin','Bernard','Dubois','Moreau','Laurent','Simon','Michel','Lefebvre','Garcia','Roux'],
 tags:{fitness:['#sport','#musculation','#fitnessmotivation'],food:['#gourmand','#cuisine','#foodie'],travel:['#voyage','#roadtrip','#escapade'],daily:['#bonjour','#quotidien','#weekend'],study:['#etudiant','#revisions'],music:['#musique','#concert'],gaming:['#gamer','#jeuxvideo'],fashion:['#ootd','#mode']}},
{id:'ng',label:'Nigeria',lang:'pcm',demo:['Nigerian'],country:'Nigeria',food:'Nigerian (jollof rice with fried plantain)',cities:['Lagos','Abuja','Port Harcourt','Ibadan','Enugu'],
 f:['Amara','Ngozi','Chioma','Adaeze','Funmi','Tolu','Zainab','Ife','Temi','Bisi'],m:['Chidi','Tunde','Emeka','Seun','Ayo','Obinna','Kunle','Femi','Ikenna','Bayo'],l:['Okafor','Adeyemi','Balogun','Eze','Okonkwo','Ibrahim','Nwosu','Adebayo','Oladipo','Abubakar'],
 tags:{fitness:['#lagosfitness','#gymlife','#fitnessnigeria'],food:['#naijafood','#jollof','#lagosfoodie'],travel:['#naija','#visitnigeria','#lagos'],daily:['#lagoslife','#sundayvibes','#naija'],study:['#studentlife','#campuslife'],music:['#afrobeats','#naijamusic'],gaming:['#gamer','#gaming'],fashion:['#naijastyle','#asoebi']}},
{id:'us',label:'United States',lang:'en',demo:['white American','Black American','Latino American','Asian American','mixed-race American'],country:'the United States',food:'American (a colorful healthy bowl)',cities:['Tucson, AZ','Phoenix, AZ','Chicago, IL','Austin, TX','Atlanta, GA','Seattle, WA','Boston, MA','Los Angeles, CA'],
 f:['Emma','Olivia','Maya','Ava','Chloe','Jasmine','Hannah','Grace','Sofia','Lily'],m:['Liam','Noah','Ethan','Marcus','Jordan','Caleb','Elijah','Mason','Andre','Tyler'],l:['Johnson','Williams','Brown','Davis','Miller','Garcia','Taylor','Thomas','Jackson','White'],
 tags:{fitness:['#gymmotivation','#workoutoftheday'],food:['#foodstagram','#homecooking'],travel:['#wanderlust','#travelgram'],daily:['#dailylife','#grwm'],study:['#studygram','#finals'],music:['#livemusic'],gaming:['#gaming','#twitch'],fashion:['#ootd']}},
{id:'uk',label:'United Kingdom',lang:'en',demo:['white British','British Asian','Black British'],country:'the United Kingdom',food:'British (a Sunday roast)',cities:['London','Manchester','Glasgow','Birmingham','Bristol','Leeds'],
 f:['Olivia','Amelia','Isla','Poppy','Freya','Priya','Aisha','Ruby','Esme','Maisie'],m:['Oliver','George','Harry','Arthur','Jack','Callum','Tariq','Noah','Rory','Freddie'],l:['Smith','Jones','Taylor','Patel','Khan','Evans','Walker','Hughes','Wright','Murphy'],
 tags:{fitness:['#parkrun','#gymmotivation'],food:['#sundayroast','#brunch'],travel:['#staycation','#travelgram'],daily:['#sundayvibes','#cuppa'],study:['#revision','#unilife'],music:['#livemusic','#gig'],gaming:['#gaming'],fashion:['#ootd']}},
{id:'de',label:'Germany',lang:'de',demo:['German'],country:'Germany',food:'German (a hearty lunch with potatoes and vegetables)',cities:['Berlin','Hamburg','Munich','Cologne','Leipzig'],
 f:['Lena','Mia','Hannah','Emma','Sophie','Lea','Marie','Anna','Laura','Clara'],m:['Lukas','Jonas','Leon','Felix','Paul','Finn','Max','Elias','Noah','Tim'],l:['Müller','Schmidt','Schneider','Fischer','Weber','Meyer','Wagner','Becker','Hoffmann','Koch'],
 tags:{fitness:['#training','#fitnessmotivation'],food:['#lecker','#foodlover'],travel:['#reisen','#urlaub'],daily:['#alltag','#wochenende'],study:['#studium','#lernen'],music:['#musik','#konzert'],gaming:['#zocken','#gaming'],fashion:['#ootd','#outfit']}}
];
const LOOK={woman:['long dark hair','shoulder-length hair','a short bob','her hair in a ponytail','wavy hair','a neat bun'],man:['short hair','short hair and light stubble','a neat fade','medium-length hair','a short beard','short wavy hair']};

/* AI-image specs per voice (used by the prompt system) and extra post patterns */
const AI={
 gamer:{role:'esports streamer',wear:'a hoodie with a headset around the neck',place:'in a dim room lit by RGB lights and a monitor glow',selfie:.4},
 popstar:{role:'pop singer',wear:'a stylish stage-inspired outfit',place:'backstage with soft colorful lights',selfie:.6},
 influencer:{role:'lifestyle content creator',wear:'a trendy casual outfit',place:'in a bright modern cafe',selfie:.7},
 footballer:{role:'professional football player',wear:'a football training kit',place:'on a football pitch in a stadium',selfie:.5},
 founder:{role:'tech startup founder',wear:'a casual blazer over a t-shirt',place:'in a modern co-working office',selfie:.3},
 linkedin:{role:'young business professional',wear:'a smart blazer',place:'in a bright modern office',selfie:.4},
 foodie:{role:'home cook and food creator',wear:'an apron over casual clothes',place:'in a cozy home kitchen',selfie:.4},
 traveler:{role:'travel vlogger',wear:'outdoor travel clothes with a backpack',place:'at a scenic viewpoint',selfie:.6},
 fandom:{role:'fan community creator',wear:'a casual outfit with a band-style tote bag',place:'in a bedroom with posters and fairy lights',selfie:.3},
 studygram:{role:'university student',wear:'a cozy sweater',place:'in a university library',selfie:.4},
 poet:{role:'poet and writer',wear:'a cozy knit sweater',place:'in a quiet bookshop with warm light',selfie:.2},
 fitness:{role:'fitness trainer',wear:'athletic sportswear',place:'in a modern gym',selfie:.6},
 meme:{role:'humor page creator',wear:'a casual t-shirt',place:'at a messy desk with a laptop and snacks',selfie:.1},
 activist:{role:'community organizer',wear:'a casual shirt and a canvas tote bag',place:'in a community garden',selfie:.4},
 musician:{role:'indie musician',wear:'a vintage jacket',place:'in a small recording room with a guitar',selfie:.4},
 reporter:{role:'local news reporter',wear:'a smart jacket',place:'on a city street holding a microphone',selfie:.1},
 researcher:{role:'university researcher',wear:'a casual shirt and glasses',place:'in an office with bookshelves',selfie:.2}
};
const EXTRA={
 fitness:[['Workout done','gym',['{L:workout}!! {pick:Leg day|Back day|Chest day|Full body|Shoulders and arms} {emo} {pick:45 minutes|one hour|a quick 30 minutes}, no excuses. {L:wish}! #workout','{L:workout} {emo} {pick:Form over weight|Slow reps, strong body|Rest between sets, not between days}. #gym']],
  ['Form tip','gym',['Form tip: 1. Chest up. 2. Knees out. 3. Breathe. Save this for your next leg day {emo} #formcheck #squat']],
  ['Client win','mood',['So proud of my client: 12 weeks, 0 skipped sessions. Consistency wins. {L:thanks} for trusting me {emo} #clientwin']],
  ['Sunday reset','food',['Sunday reset: meal prep, laundry, plan the week. {L:wish} {emo} #sundayreset #mealprep']]],
 influencer:[['Weekend plans','coffee',['{L:weekend}!! brunch, a long walk and zero emails {emo} #weekendvibes','{L:weekend} loves {emo} what is everyone doing? tell me below! #weekend']],
  ['Honest chat','mood',['real talk: some days the “perfect” photo took 40 tries. {L:feel} for being here anyway {emo} #realtalk']]],
 studygram:[['Tired but studying','books',['{L:tired}… but two more chapters. {L:cheer}! {emo} #studymotivation']]],
 meme:[['Monday mood','desk',['{L:tired}. that’s the whole post. {emo} #mood','me trying to be productive: *opens laptop*\nalso me: {L:tired} {emo} #relatable']]],
 foodie:[['Lunch break','food',['{L:food} {emo} lunch break is the best part of the day #lunch #homecooking']]],
 traveler:[['Weekend trip','road',['{L:weekend}! one bag, one road, no plan {emo} #weekendtrip #roadtrip']]],
 gamer:[['Late night session','gaming',['{L:tired} but one more game. you know how it goes {emo} #nightowl #gaming']]],
 footballer:[['Rest day','sunset',['Rest day. Body recovers, mind stays focused. {L:wish} {emo} #recovery']]],
 popstar:[['Weekend vibes','mood',['{L:weekend} {emo} dance in your kitchen like nobody is watching #weekend']]],
 musician:[['Late night writing','neon',['{L:tired}, but the song is almost done {emo} #songwriting']]],
 fandom:[['Weekend binge','desk',['{L:weekend}!! planning a full day of rewatching everything {emo} #fandom']]],
 activist:[['Weekend action','forest',['{L:weekend}! join us Saturday at 9 for the park clean-up {emo} #cleanup']]]
};
A.forEach(a=>{a.ai=AI[a.id];(EXTRA[a.id]||[]).forEach(i=>a.ideas.push(i));if(a.ages[0]<18)a.ages[0]=18;a.formal=['founder','linkedin','reporter','researcher'].includes(a.id)});

/* ---------- engine ---------- */
function ascii(s){return s.replace(/ı/g,'i').replace(/ß/g,'ss').replace(/ø/g,'o').replace(/ł/g,'l').normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9._]/g,'')}
const cap1=s=>s.replace(/(^|[.!?]\s+|\n)(\p{Ll})/gu,(m,a,b)=>a+b.toUpperCase());
const TOPIC={gym:'fitness',pitch:'fitness',food:'food',coffee:'food',mountains:'travel',sunset:'travel',road:'travel',books:'study',desk:'study',concert:'music',vinyl:'music',gaming:'gaming'};
const topicOf=s=>TOPIC[s]||'daily';
function phrase(cat,ctx,r,hash,force){
  const p=force?1:[0,.5,.85,1][ctx.mix];let t;
  if(ctx.langs.length&&r()<p){const code=pick(r,ctx.langs),e=pick(r,LANGS[code][cat]).split('|');t=e[0];ctx.used[t]=[t,LANGS[code].en,e[1]||'']}
  else t=pick(r,EN[cat]);
  return hash?'#'+t.replace(/[\s’'!?.,—\-]/g,''):t;
}
function fill(tpl,ctx,r){
  let out=tpl.replace(/\{(#?)L:(\w+)\}|\{pick:([^}]+)\}|\{emo\}|\{(name|city|job|first|age)\}/g,(m,h,cat,pk,key)=>{
    if(cat)return phrase(cat,ctx,r,!!h);
    if(pk)return pick(r,pk.split('|'));
    if(m==='{emo}')return ctx.arch.emo.length?pick(r,ctx.arch.emo):'';
    return String(ctx[key]??'')});
  if(ctx.arch.lc){out=out.replace(/[^#@\s]+/g,w=>/^[\p{Emoji_Presentation}\p{Extended_Pictographic}]/u.test(w)?w:w.toLowerCase())}
  else if(ctx.arch.cap)out=cap1(out);
  return out.replace(/\s+([.!?,])/g,'$1').replace(/ {2,}/g,' ').trim();
}
const TAILTAGS=/((?:[ \t]*#[^\s#]+)+)\s*$/u;
function hasForeign(cap,ctx){return ctx.langs.some(c=>Object.keys(LANGS[c]).some(k=>Array.isArray(LANGS[c][k])&&LANGS[c][k].some(e=>cap.includes(e.split('|')[0]))))}
function regionalize(cap,scene,ctx,r){
  const reg=ctx.region;if(!reg)return cap;
  const nonEn=reg.lang!=='en';
  if(nonEn&&ctx.mix<1)return cap;
  /* a short phrase in the local language, when the caption has none yet */
  if(nonEn&&ctx.langs.length&&ctx.mix>=2&&!hasForeign(cap,ctx)){
    const ph=phrase(pick(r,['wish','cheer','feel','thanks']),ctx,r,false,true),m=cap.match(TAILTAGS);
    cap=m?cap.slice(0,m.index).trimEnd()+' '+ph+' '+m[1].trim():cap+' '+ph}
  /* local hashtag habits */
  const AT={fitness:'fitness',studygram:'study',gamer:'gaming',foodie:'food',traveler:'travel',musician:'music',popstar:'music'};
  const bank=reg.tags[AT[ctx.arch.id]||topicOf(scene)]||reg.tags.daily;if(!bank||!bank.length)return cap;
  const m=cap.match(TAILTAGS),body=m?cap.slice(0,m.index).trimEnd():cap,own=m?m[1].trim().split(/\s+/):[];
  let keep,add;
  if(nonEn){keep=r()<.5?own.slice(0,1):[];add=some(r,bank,2)}
  else{keep=own.slice(0,2);add=r()<.5?some(r,bank,1):[]}
  const tags=keep.concat(add).join(' ');
  return (body+(body&&tags?(body.endsWith('\n')?'':' '):'')+tags).trim();
}
function mkPost(arch,idx,ctx,r){
  const idea=arch.ideas[idx],tpl=pick(r,idea[2]);
  const cap=regionalize(fill(tpl,ctx,r),idea[1],ctx,r);
  return{idea:idea[0],scene:idea[1],seed:ri(r,1,999999),filter:pick(r,arch.fl),emoji:arch.emo[0]||'📷',bg:ri(r,0,7),caption:cap,imgData:'',person:r()<arch.ai.selfie};
}
function pickLangs(r,arch,reg,l1,l2){
  const out=[];
  const other=a=>pick(r,arch.langs.filter(x=>!a.includes(x)&&LANGS[x]));
  const resolve=(v,avoid,first)=>{
    if(!v||v==='none')return null;
    if(v==='auto'){
      if(first){if(reg.lang!=='en')return reg.lang;return arch.mix>=2?pick(r,arch.langs):null}
      return other(avoid)}
    return LANGS[v]?v:null};
  const a=resolve(l1,[],true);if(a)out.push(a);
  const b=resolve(l2,out,false);if(b&&!out.includes(b))out.push(b);
  return out;
}
function effMix(opt,arch,reg,langs){
  if(opt!=null&&opt!=='auto')return +opt;
  if(!langs.length)return 0;
  return reg.lang!=='en'?(arch.formal?1:Math.max(arch.mix,2)):arch.mix;
}
function dossier(arch,ctx,r,extra){
  return Object.assign({arch:arch.id,label:arch.label,icon:arch.icon,inspired:arch.inspired,age:ctx.age,city:ctx.city,job:ctx.job,
   story:fill(arch.story,Object.assign({},ctx,{arch:Object.assign({},arch,{lc:false,cap:false})}),r),
   traits:some(r,arch.traits,3),goal:arch.goal.replace(/\{first\}/g,ctx.first),routine:arch.routine,never:arch.never,
   voice:arch.voice,gloss:arch.gloss,hooks:arch.hooks,langs:ctx.langs.slice(),mix:ctx.mix,phrases:[]},extra);
}
function mergePhrases(d,ctx){Object.values(ctx.used).forEach(p=>{if(!d.phrases.some(x=>x[0]===p[0]))d.phrases.push(p)})}
const regionById=id=>R.find(x=>x.id===id);

function generate(opt){
  opt=opt||{};const seed=opt.seed||Math.floor(Math.random()*2147483647),r=rngOf(seed);
  const arch=opt.arch&&opt.arch!=='random'?A.find(a=>a.id===opt.arch):pick(r,A);
  const reg=opt.region&&opt.region!=='any'?regionById(opt.region):pick(r,R);
  const gender=opt.gender==='woman'||opt.gender==='man'?opt.gender:pick(r,['woman','man']);
  const langs=pickLangs(r,arch,reg,opt.lang1||'auto',opt.lang2||'none');
  const mix=effMix(opt.mix,arch,reg,langs);
  let display,first,username;
  if(arch.nick){first=pick(r,arch.nick[0])+pick(r,arch.nick[1]);display=first;username=ascii(first)+(r()<.5?ri(r,1,99):'')}
  else{first=pick(r,gender==='woman'?reg.f:reg.m);const last=pick(r,reg.l);display=first+' '+last;
    username=arch.hs&&r()<.6?ascii(first)+'.'+pick(r,arch.hs):ascii(first)+'.'+ascii(last)}
  const city=pick(r,reg.cities),job=pick(r,arch.jobs),age=ri(r,arch.ages[0],arch.ages[1]);
  const ctx={arch,region:reg,langs,mix,used:{},name:display,first,city,job,age};
  const idx=some(r,arch.ideas.map((_,i)=>i),3);while(idx.length<3)idx.push(ri(r,0,arch.ideas.length-1));
  const posts=idx.map(i=>mkPost(arch,i,ctx,r));
  const demo=pick(r,reg.demo),look=pick(r,LOOK[gender]);
  const d=dossier(arch,ctx,r,{region:reg.id,regionLabel:reg.label,gender,demo,look});
  const bio=regionalize(fill(pick(r,arch.bios),ctx,r),'mood',ctx,r).replace(/\s*#\S+(\s+#\S+)*\s*$/,'').trim()||fill(pick(r,arch.bios),ctx,r);
  const head=fill(arch.heads[0],ctx,r);
  mergePhrases(d,ctx);d.seed=seed;
  let names=['English'].concat(langs.map(c=>LANGS[c].name));
  if(langs[0]&&langs[0]===reg.lang)names=[LANGS[langs[0]].name,'English'].concat(langs.slice(1).map(c=>LANGS[c].name));
  return{platform:arch.plat,patch:{
    name:display,username,bio,location:city,languages:names,interests:some(r,arch.ints,Math.min(4,arch.ints.length)),
    purpose:arch.purpose,audience:arch.audience,avatarEmoji:pick(r,arch.av),avatarBg:pick(r,arch.avbg),theme:arch.theme,cover:arch.cover,
    highlights:some(r,arch.hl,4),headline:head,jobTitle:job.replace(/^(.)/,c=>c.toUpperCase()),jobPlace:pick(r,['a local company','a university','a small studio','a community center','a start-up']),
    skills:some(r,arch.skills,Math.min(4,arch.skills.length)),groups:some(r,arch.groups,2),posts},persona:d};
}
function post(archId,ideaIdx,opt){
  opt=opt||{};const arch=A.find(a=>a.id===archId)||pick(Math.random,A);const r=rngOf(Math.floor(Math.random()*2147483647));
  const reg=regionById(opt.region)||pick(r,R);
  const ctx={arch,region:reg,langs:opt.langs||[],mix:opt.mix==null?arch.mix:+opt.mix,used:{},name:opt.name||'',first:opt.first||'',city:opt.city||'',job:opt.job||'',age:''};
  const idx=ideaIdx==null?ri(r,0,arch.ideas.length-1):ideaIdx;const p=mkPost(arch,idx,ctx,r);p.phrases=Object.values(ctx.used);return p;
}
const meta=A.map(a=>({id:a.id,label:a.label,icon:a.icon,inspired:a.inspired,plat:a.plat,mix:a.mix,ideas:a.ideas.map(i=>i[0]),ai:a.ai}));
window.GEN={generate,post,archetypes:meta,
  regions:R.map(x=>({id:x.id,label:x.label,lang:x.lang,demo:x.demo,country:x.country,food:x.food,cities:x.cities})),
  langs:Object.keys(LANGS).map(k=>({code:k,name:LANGS[k].name,en:LANGS[k].en})),
  scenes:{topicOf}};
})();
