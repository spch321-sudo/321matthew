/* 321聖經講義 · 記在心裡（mem321.js，馬太福音）
   把「讀過」變成「記住」：每章一頁記憶練習（一句帶走、三字訣、一幅畫面、闔上回想、對我說話、今天就做、講給一個人），
   再加首頁的「今日複習」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好間隔拉長，忘了就從頭來。
   資料只存在這支手機（S.mem）。與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak；題目沿用 assess321.js 的 PHP_ASSESS。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* 第幾次答對之後，隔幾天再複習 */
const MEM_MAX = 12;                         /* 一天最多幾張，約三分鐘 */
const MEM_BANK = {
  1: { ask: ["「以馬內利」翻出來是甚麼意思？",23,23], cloze: ["童女","以馬內利"],
       keys: [["譜","耶穌是亞伯拉罕的後裔、大衛的子孫，家譜裡有罪人也有外邦女子","1:1–17"],["義","約瑟是個義人，不願羞辱馬利亞，順服天使的吩咐","1:18–25"],["同","耶穌的名叫以馬內利，神與我們同在","1:23"]],
       pic: "一個長長的家譜卷軸，最底下有一個搖籃，搖籃上寫著「神與我們同在」，旁邊一位義人在夜裡點著燈守護。" },
  2: { ask: ["博士進了房子，拿甚麼為禮物獻給耶穌？",11,11], cloze: ["俯伏拜","黃金、乳香、沒藥"],
       keys: [["星","博士在東方看見他的星，跟著來尋找","2:1–2"],["拜","博士看見小孩子就俯伏敬拜，獻上禮物","2:9–11"],["逃","天使在夢中警告，約瑟帶著孩子逃往埃及","2:13–15"]],
       pic: "一顆亮星停在一間小房子上，三位旅人跪在門口，旁邊一個人連夜牽著驢，帶著母親和孩子走向另一個方向。" },
  3: { ask: ["天上的聲音說耶穌是誰？",17,17], cloze: ["愛子","喜悅"],
       keys: [["備","約翰在曠野呼召人悔改，預備主的路","3:1–12"],["洗","耶穌受洗，為要盡諸般的義","3:13–15"],["悅","天開了，聖靈降下，父說這是我所喜悅的","3:16–17"]],
       pic: "河水邊，一位剛從水裡起來的人，天上裂開，一隻白鴿落下，一道光照在他身上。" },
  4: { ask: ["耶穌最後怎樣對魔鬼說？",10,10], cloze: ["退去吧","單要事奉他"],
       keys: [["試","耶穌在曠野禁食，用經上的話勝過魔鬼的試探","4:1–11"],["悔","耶穌開始傳道，呼召人悔改","4:12–17"],["跟","耶穌呼召漁夫，他們捨了網跟從他","4:18–25"]],
       pic: "一片荒涼的曠野，一個人手捧一卷經文，背後有一個黑影退去，遠處的湖邊有幾個人放下漁網。" },
  5: { ask: ["耶穌說虛心的人有福，是因為甚麼？",3,3], cloze: ["虛心","天國"],
       keys: [["福","虛心、哀慟、溫柔、飢渴慕義的人都有福","5:1–12"],["光","門徒是世上的鹽，也是世上的光","5:13–16"],["義","耶穌來是要成全律法，要人愛仇敵","5:17–48"]],
       pic: "山坡上，一個人坐著講話，面前一群人；人群裡有一盞燈放在燈臺上，照亮整個房子。" },
  6: { ask: ["耶穌吩咐我們先求甚麼？",33,33], cloze: ["先求他的國","他的義"],
       keys: [["隱","施捨、禱告、禁食，都是做給在暗中的父看","6:1–4"],["禱","主禱文教我們向天父禱告","6:5–15"],["求","先求他的國和他的義，不要憂慮","6:19–34"]],
       pic: "一間小小的內屋，門關上了，一道光從門縫裡透出來；窗外有飛鳥，田野裡有百合花。" },
  7: { ask: ["凡聽見耶穌的話就去行的人，好比甚麼人？",24,24], cloze: ["聰明人","磐石"],
       keys: [["察","先除掉自己眼中的梁木，才能看清楚","7:1–6"],["求","祈求、尋找、叩門，天父樂意賜好東西","7:7–14"],["基","聽見就去行的，是把房子蓋在磐石上","7:24–29"]],
       pic: "兩間房子：一間蓋在磐石上，大雨大風都吹不倒；另一間蓋在沙土上，倒塌了，聲勢很大。" },
  8: { ask: ["百夫長求耶穌只要怎樣，他的僕人就必好了？",8,8], cloze: ["只要你說一句話","必好了"],
       keys: [["潔","耶穌伸手摸長大痲瘋的人，使他潔淨","8:1–4"],["信","外邦百夫長相信耶穌一句話就能醫治","8:5–13"],["靜","耶穌斥責風和海，風浪就平靜了","8:23–27"]],
       pic: "一位軍官站在門口，向前伸手；遠處的湖面上，一條小船裡，有一個人站起來，風浪在他腳前安靜。" },
  9: { ask: ["耶穌說他來是召甚麼人？",13,13], cloze: ["義人","罪人"],
       keys: [["赦","耶穌赦免癱子的罪，也醫好他的病","9:1–8"],["召","耶穌召馬太，與稅吏和罪人坐席","9:9–13"],["憫","耶穌看見眾人困苦流離，就憐憫他們","9:35–38"]],
       pic: "一張長桌，耶穌與稅吏、罪人一同吃飯；桌子外面，一片金黃的麥田，有人彎腰，有人向天舉手。" },
  10: { ask: ["耶穌說，白白地得來，也要怎樣？",8,8], cloze: ["白白地得來","捨去"],
       keys: [["差","耶穌差遣十二使徒，賜給他們權柄","10:1–15"],["懼","不要懼怕，因為天父顧念我們","10:16–31"],["賞","一杯涼水也不能不得賞賜","10:32–42"]],
       pic: "十二個人排成一列，向不同的方向出發；一隻麻雀停在其中一位的肩上，另一位手裡端著一杯水。" },
  11: { ask: ["耶穌說他的心是怎樣的？",29,29], cloze: ["柔和謙卑","安息"],
       keys: [["問","約翰在監裡問：那將要來的是你嗎","11:2–19"],["謝","耶穌感謝父，把這些事向嬰孩顯出來","11:20–27"],["安","凡勞苦擔重擔的，到耶穌這裡來得安息","11:28–30"]],
       pic: "一個背著大擔子的人，走向一位張開雙手的人；擔子放下後，兩個人並肩負著一副輕輕的木軛。" },
  12: { ask: ["神所揀選的僕人，對壓傷的蘆葦怎樣？",20,20], cloze: ["壓傷的蘆葦","將殘的燈火"],
       keys: [["主","人子是安息日的主，也比殿更大","12:1–14"],["憐","神的僕人不折斷壓傷的蘆葦","12:15–21"],["親","遵行天父旨意的就是耶穌的家人","12:46–50"]],
       pic: "一株彎了腰的蘆葦，一盞快要熄滅的小燈，一隻大手護在它們旁邊，沒有折斷、也沒有吹熄。" },
  13: { ask: ["人遇見藏在地裡的寶貝，歡歡喜喜地怎麼做？",44,44], cloze: ["寶貝","變賣一切所有的"],
       keys: [["土","撒種的比喻：四種土壤，四種回應","13:1–23"],["長","天國像芥菜種、麵酵，從小處長大","13:31–33"],["寶","天國像寶貝、珠子，值得變賣一切","13:44–46"]],
       pic: "田野裡有一位撒種的人，土裡長出大樹，樹上有飛鳥；田的一角，有人跪下來，挖出一個發光的寶箱。" },
  14: { ask: ["耶穌對驚慌的門徒說甚麼？",27,27], cloze: ["放心","不要怕"],
       keys: [["餅","耶穌用五餅二魚餵飽五千人","14:13–21"],["行","耶穌在海面上向門徒走去，說：是我，不要怕","14:22–27"],["救","彼得下沉時喊主啊救我，耶穌就拉住他","14:28–33"]],
       pic: "一位門徒捧上裝著五個餅、兩條魚的小籃子；旁邊一位在夜裡的海面上伸手拉住正在下沉的人。" },
  15: { ask: ["耶穌對那位婦人說她的信心怎樣？",28,28], cloze: ["信心是大的","成全"],
       keys: [["心","敬拜要用心，污穢人的是出口的","15:1–20"],["信","迦南婦人堅持求，耶穌稱讚她的信心大","15:21–28"],["飽","耶穌以七個餅，餵飽四千人","15:32–39"]],
       pic: "一位母親跪在塵土裡，抬頭仰望前面的人；另一邊，一群人坐在地上，手裡都拿著一塊餅。" },
  16: { ask: ["耶穌說，若有人要跟從他，就當怎樣？",24,24], cloze: ["捨己","十字架"],
       keys: [["認","彼得認耶穌是基督，是永生神的兒子","16:13–20"],["難","耶穌指示他必須受難、被殺、第三日復活","16:21–23"],["背","跟從耶穌的人，要捨己，背起十字架","16:24–28"]],
       pic: "一個人高舉手說出一句話，另一個人背著十字架，沿著山路向前走，身後有一座建在磐石上的房子。" },
  17: { ask: ["雲彩裡的聲音吩咐門徒要怎樣？",5,5], cloze: ["愛子","聽他"],
       keys: [["榮","耶穌在山上變了形像，臉面明亮如日頭","17:1–4"],["聽","父說這是我的愛子，你們要聽他","17:5–13"],["信","信心如一粒芥菜種，就能移山","17:14–21"]],
       pic: "高山上一團明亮的雲彩，三個人伏在地上；山下，一位父親抱著他的孩子，有一粒小小的種子在手心發光。" },
  18: { ask: ["凡自己謙卑像這小孩子的，在天國裡怎樣？",4,4], cloze: ["謙卑","小孩子"],
       keys: [["小","天國裡最大的，是謙卑像小孩子的","18:1–6"],["尋","牧人撇下九十九隻，尋找那一隻迷路的","18:10–14"],["恕","要饒恕弟兄，不是七次，乃是七十個七次","18:21–35"]],
       pic: "一個孩子站在眾人當中，一位牧人在山上扛著一隻羊；背後有一扇打開的門，債券被撕掉了。" },
  19: { ask: ["耶穌說，在人和在神，各是怎樣？",26,26], cloze: ["不能的","凡事都能"],
       keys: [["合","神所配合的，人不可分開","19:1–12"],["童","讓小孩子到我這裡來","19:13–15"],["財","少年財主放不下產業，但在神凡事都能","19:16–30"]],
       pic: "一個孩子坐在耶穌膝上，旁邊有一個穿華服的年輕人，背著一袋沉重的金子，慢慢地走遠。" },
  20: { ask: ["人子來是要作甚麼？",28,28], cloze: ["服事人","贖價"],
       keys: [["恩","葡萄園的工人，都得了一錢，這是恩典","20:1–16"],["僕","想為大的，就必作你們的用人","20:20–27"],["贖","人子來，是要捨命作多人的贖價","20:28"]],
       pic: "葡萄園裡，工人們排隊領錢；另一邊，一位主人蹲下來，為眾人洗腳，手裡拿著一個盆。" },
  21: { ask: ["先知說，王來到的時候，是怎樣的？",5,5], cloze: ["溫柔的","驢駒子"],
       keys: [["王","耶穌騎驢進耶路撒冷，眾人喊和散那","21:1–11"],["殿","耶穌潔淨聖殿，說我的殿必稱為禱告的殿","21:12–17"],["信","無花果樹枯乾，耶穌教導信心與禱告","21:18–22"]],
       pic: "一頭小驢走進城門，路上鋪滿衣服和樹枝，眾人高聲歡呼；遠處的殿裡，有人正在翻倒桌子。" },
  22: { ask: ["耶穌說，要怎樣愛主－你的神？",37,37], cloze: ["盡心","盡意"],
       keys: [["筵","天國像娶親的筵席，神邀請人來赴","22:1–14"],["歸","凱撒的物歸給凱撒，神的物歸給神","22:15–33"],["愛","愛神、愛人，是律法和先知的總綱","22:34–46"]],
       pic: "一張擺滿了食物的長桌，門口有人拿著請柬；桌的另一頭，有一顆心形的火焰，向外照亮周圍的人。" },
  23: { ask: ["耶穌說，你們中間誰為大，要作甚麼？",11,11], cloze: ["誰為大","用人"],
       keys: [["僕","誰為大，誰就要作你們的用人","23:1–12"],["偽","不要說而不行，要重公義、憐憫、信實","23:13–36"],["歎","耶穌為耶路撒冷歎息，願意聚集她的兒女","23:37–39"]],
       pic: "一位長袍華麗的人站在高處，旁邊一位拿著水盆的僕人蹲著；遠方的城上，有一隻母雞張開翅膀。" },
  24: { ask: ["耶穌說，惟有怎樣的人必然得救？",13,13], cloze: ["忍耐到底","必然得救"],
       keys: [["慎","要謹慎，免得有人迷惑你們","24:1–8"],["忍","惟有忍耐到底的，必然得救","24:9–14"],["醒","那日子那時辰沒有人知道，所以要警醒預備","24:36–51"]],
       pic: "一個人手裡拿著一盞燈，站在橄欖山上，向遠方望；山下的城裡，人們在日常的生活中忙碌。" },
  25: { ask: ["王說，你們做在我弟兄中最小的身上，就是怎樣？",40,40], cloze: ["最小的","做在我身上了"],
       keys: [["備","十個童女，聰明的預備了油","25:1–13"],["用","才幹的比喻，忠心使用主人所託付的","25:14–30"],["顧","你們做在最小的身上，就是做在我身上","25:31–46"]],
       pic: "一盞油燈有油，一個袋子裡的銀子正在增加，一位老人接過一碗熱湯，他身後站著一位溫和的王。" },
  26: { ask: ["耶穌禱告時，說不要照誰的意思？",39,39], cloze: ["不要照我的意思","照你的意思"],
       keys: [["餅","耶穌擘餅、祝謝，說這是我的身體","26:17–30"],["禱","耶穌在客西馬尼園禱告，順服天父的旨意","26:36–46"],["哭","彼得三次不認主，想起耶穌的話就痛哭","26:69–75"]],
       pic: "一張長桌上有餅和杯；另一邊，一個人在夜裡跪在橄欖樹下，禱告；最後，一隻公雞啼叫，一位漁夫掩面哭泣。" },
  27: { ask: ["耶穌大聲喊著甚麼？",46,46], cloze: ["我的神","離棄我"],
       keys: [["審","耶穌站在彼拉多面前，被判釘十字架","27:11–26"],["架","耶穌被釘十字架，在第九時斷氣","27:27–50"],["裂","殿裡的幔子裂為兩半，百夫長說這真是神的兒子","27:51–66"]],
       pic: "三個十字架立在山上，天色昏暗；遠處的殿裡，一塊厚重的幔子，從上到下裂成兩半。" },
  28: { ask: ["耶穌應許常與門徒同在，到甚麼時候？",20,20], cloze: ["常與你們同在","世界的末了"],
       keys: [["起","耶穌從死裡復活，天使說他已經復活了","28:1–10"],["命","耶穌賜下大使命，使萬民作他的門徒","28:16–20"],["同","耶穌應許常與門徒同在，直到世界的末了","28:20"]],
       pic: "空的墳墓，石頭滾開；一座山上，一位復活的主向十一位門徒伸出手，四周都是不同的民族和面孔。" }
};
const MEM_TIPS = [
  ['闔上再想', '讀十遍不如闔上課文想一遍。想不起來也沒關係，「用力想」的那一下，正是記憶在生根。'],
  ['隔幾天再想', '剛讀完的一兩天忘得最快。在快忘未忘的時候拉回來一次，就能記得更久，所以複習要隔 1、3、7、21、60 天。'],
  ['少就是多', '一章只帶走一句金句、三個字。抓得住的，才帶得走。'],
  ['配一幅畫面', '文字加上畫面，記憶就多一個把手。想到那個畫面，經文就跟著回來。'],
  ['連到自己', '問一句「這跟我有甚麼關係」。與自己生命有關的，心會自動留下來。'],
  ['講給一個人', '能講給別人聽，才是真的懂了。講的時候，自己記得最牢。'],
  ['睡前三十秒', '睡前把金句在心裡過一遍，睡著的時候，大腦會替你把它存好。']
];

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memRef(n){ return String(meta(n).mv.r).replace(/(\d+)--(\d+)/g,function(m,a,b){return a===b?a:a+'\u2013'+b;}).replace(/^太/, '馬太福音 '); }
function memAskRef(n){ const k = MEM_BANK[n].ask; return '馬太福音 ' + n + ':' + k[1] + (k[2] > k[1] ? '–' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(''); }   /* 答案直接取經文（和合本），不另外改寫 */
function memAskHtml(n){ return `<p style="margin:0">「${esc(memAskTxt(n))}」</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){ try { return (PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; } catch(e){ return []; } }
function memBlank(n){ let t = meta(n).mv.t; MEM_BANK[n].cloze.forEach(w => { t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = ref.slice(0, i), cv = ref.slice(i + 1);   /* 章節也要記：出處一起挖空 */
  return esc(memBlank(n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">＿:＿</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }

/* ---------- 卡片 ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => a.push('q' + i)); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = id.split('.'), n = +p[0], k = p[1], b = MEM_BANK[n], m = meta(n);
  if (k === 'v') return { n, kind:'self', tag:'金句', q:`第 ${n} 章的金句怎麼說？連章節一起背出來。`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'章節', q:`「${m.mv.t}」這句話在聖經哪一卷、第幾章第幾節？`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'三字訣', q:`第 ${n} 章的三個字是哪三個？各代表甚麼？`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'經文回想', q:b.ask[0] + '（第 ' + n + ' 章）', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'回想題', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('已加入複習，明天開始'); render();
}
function memRate(id, g){   /* g：2 記得　1 模糊　0 忘了 */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- 每章的「記憶」分頁 ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* 遮幾個字 →（看答案）整句顯示 →（再全部遮起來）整句遮住 →（看答案）整句顯示 … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = '看答案'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = '再全部遮起來'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* 點金句：整句遮住／恢復 */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + '。' + memRef(n), '本章金句'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `【馬太福音 第 ${n} 章　${m.t}】\n「${m.mv.t}」（${memRef(n)}）\n三個字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if (st.rec.trim()) t += `我的領受：${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `今天就做：${st.when.trim() || '＿＿'}的時候，我要${st.act.trim() || '＿＿'}。\n`;
  t += '—— 321馬太福音講義';
  try { if (S.set.sc && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已複製，貼給你想分享的那一位'); return; } catch(e){}
  prompt('請複製下面的內容', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">想好了，看答案</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">一　一句帶走</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">點一下，金句和章節就一起遮住，試著連章節背出來；再點一下恢復。</p>
    <p class="muted" style="margin:0 0 6px">遮住幾個字和章節，先在心裡補上，再看答案：</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">看答案</button><button class="btn" onclick="memSay(${n})">🔊 聽金句</button></div></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">二　三字訣</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每個字代表甚麼，再點開。點答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${x[0]}</b>　是甚麼？</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">三　一幅畫面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">閉上眼睛，把這幅畫面在心裡看一遍。</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">四　闔上回想</p><p class="muted" style="margin:0 0 4px">不翻課文，先說出來（說出聲音更好），再看答案。想不起來也沒關係。</p>
    <p class="muted sm" style="margin:0 0 4px">看過答案後，點一下答案就遮住，默想、說出來；再點一下，對照自己說的對不對。</p>
    ${ask('1　' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2　用自己的話說：這一章最重要的一件事是甚麼？', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3　這一章要我這一週做甚麼？', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">五　對我說話</p><p class="muted" style="margin:0 0 8px">這一章，神對我說了甚麼？寫一句就好。</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="這一章，我最大的領受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">講好時間和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="例如：晚飯後、開會前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的時候，我要</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="例如：向太太說一句感謝" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">七　講給一個人</p><p class="muted" style="margin:0 0 10px">把金句、三個字和你的領受，傳給你的「2」或小家。講過一次，自己記得最牢。</p>
    <button class="btn" onclick="memShare(${n})">分享這一章</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">八　隔幾天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 這一章已加入複習。到期的卡片會出現在首頁「今日複習」。</p><button class="btn" onclick="go('today')">回首頁</button>`
             : `<p style="margin:0 0 10px">把這一章加入「今日複習」：明天、第 3 天、第 7 天、第 21 天、兩個月後，各回想一次，每次約三分鐘。</p><button class="btn pri" onclick="memOn(${n})">加入每日複習</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心裡過一遍。</p></div>`;
  h += `<details class="card mem-c"><summary><b>為甚麼這樣記得住？七個要訣</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">方法只是鬆土澆水，叫真理生根結果的是聖靈。「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p></details>`;
  return h + '</div>';
}
/* 講義分頁最後的提要卡 */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n);
  return `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">記在心裡</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">點金句可連章節一起遮住／恢復</p>
    <p style="margin:0 0 12px">三個字：${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">做這一課的記憶練習</button>
    <p class="muted sm" style="margin:10px 0 0">讀完先別走：闔上課文想一遍，比再讀一遍記得更久。</p></div>`;
}
/* 首頁的「今日複習」 */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">讀過容易忘。讀完一章，到那一章的「記憶」分頁做一次練習，再加入複習，真理就一步步存在心裡。</p><button class="btn" onclick="go('course',${S.last || 1},'mem')">看第 ${S.last || 1} 章的記憶練習</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">今天有 <b class="mem-key">${Math.min(due, MEM_MAX)}</b> 張卡片到期，約三分鐘。${sk ? `已連續 ${sk} 天。` : ''}</p><button class="btn pri" onclick="memOpen()">開始複習</button></div>`;
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0">${memDoneToday() ? '✓ 今天的複習做完了。' : '今天沒有到期的卡片。'}${sk ? `已連續 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天後'}。` : ''}</p></div>`;
}

/* ---------- 複習畫面（蓋在最上層） ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('今天沒有到期的卡片'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同章混著複習 */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>今日複習　${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body"><p class="eyebrow">第 ${c.n} 章 · ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* 選項每次換位置，免得只記住「第幾個」 */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">先在心裡（或開口）回答，再看答案。</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">看答案</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>你記得多少？</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">忘了</button><button class="btn" onclick="memAns(1)">模糊</button><button class="btn pri" onclick="memAns(2)">記得</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? '答對了。' : '再記一次：'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">下一張</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memRate(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* 忘了的，這一輪最後再看一次（不重複計分） */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>今日複習</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">✓</p><p class="mem-ques">今天的複習做完了</p>
    <p>${MEM_ST.all} 張裡記得 ${MEM_ST.ok} 張。${r.streak.n > 1 ? `已連續 ${r.streak.n} 天。` : ''}</p>
    <p class="muted">${left ? `還有 ${left} 張到期，可以明天再做。` : (nx ? `下一次複習：${dd <= 1 ? '明天' : dd + ' 天後'}。` : '')}</p>
    <p class="muted" style="margin:22px 0">「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p>
    <button class="btn pri mem-wide" onclick="memClose()">完成</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.75}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.7;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:2px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:30px;margin:0 0 6px}.mem-key{color:var(--pine);font-size:1.12em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.75}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.6;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.6;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px}`;
  document.head.appendChild(st);
  /* 本檔比主程式晚載入：首頁已經畫過一次，補畫一次讓「今日複習」出現 */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'); if (n) o[id] = by; else delete o[id]; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
