let ikaSchedule=null
function shippingText(){
 const latest='最新の発送予定はInstagramのハイライトをご確認ください。'
 if(!ikaSchedule)return latest
 if(ikaSchedule.paused)return '現在、新規オーダーの受付を一時停止しています。'+latest
 return (ikaSchedule.shipping?ikaSchedule.updated+' 更新　発送の目安は'+ikaSchedule.shipping+'です。お届け日とは異なります。\n':'')+latest
}
async function loadIkaSchedule(){
 try{
  const r=await fetch('https://makinatsu-ika-counter.goodeft1.chatgpt.site/schedule',{credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'})
  if(!r.ok)return
  const info=await r.json()
  if(typeof info.shipping!=='string'||typeof info.updated!=='string'||![0,1].includes(info.paused))return
  ikaSchedule=info
  const banner=document.getElementById('ikaPause')
  banner.hidden=!info.paused
 }catch{}
}
loadIkaSchedule()
document.addEventListener('visibilitychange',()=>{if(!document.hidden)loadIkaSchedule()})
const ikaTopics=new Set('開く コピー LINE minne 納期・発送 サイズ・持ち手 生き物・両面 刺しゅう・セット ほかの袋・単品 お手入れ・修理 ギフト・写真 注文・変更 深海魚 深海の生き物 カブトムシ クワガタ 昆虫 恐竜・古生物 サメ クジラ ペンギン 海の生き物 魚 爬虫類 個別の生き物 非掲載 料金 未回答'.split(' '))
function recordIka(topic){
 if(location.origin!=='https://makinatsu-github-io.lolipop-now.app'||!ikaTopics.has(topic))return
 fetch('https://makinatsu-ika-counter.goodeft1.chatgpt.site/count',{method:'POST',mode:'no-cors',credentials:'omit',referrerPolicy:'no-referrer',body:topic,keepalive:true}).catch(()=>{})
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a')
 if(link?.hostname==='lin.ee')recordIka('LINE')
 if(link?.hostname==='minne.com')recordIka('minne')
})

document.addEventListener('DOMContentLoaded',()=>{
const $=id=>document.getElementById(id),desk=$('ikaDesk'),call=$('callIka'),list=$('ikActions'),note=document.querySelector('.consultation-note'),squid='ika.png',shop='https://makinatsu.base.shop/',ig='https://www.instagram.com/makinatsu625121/',snap=()=>!$('mode-snapshot').classList.contains('hidden')
const archive='ラブカ ダイオウグソクムシ ダイオウイカ メバル イロワケイルカ ヘビ カツオ スティングレイ シーラカンス コウモリダコ マンモス ゴリラ タカアシガニ ナポレオンフィッシュ'.split(' ')
const normalize=s=>s.normalize('NFKC').replace(/[ぁ-ゖ]/g,c=>String.fromCharCode(c.charCodeAt(0)+96)).replace(/\s/g,'')
let when='',extra=Object.create(null),shoe='',draft='',last='',returnTo,hello=0
note.dataset.ika='';note.innerHTML='<img alt=""><div><strong>まだ決まっていなくても大丈夫ですよ。</strong><p>相談しただけでは注文になりませんからね♪ 価格と納期を確認してから、ゆっくり決めてくださいね。</p><button id="ikaWrite">相談文を一緒に作る</button><button id="ikaAsk">いかちゃんに質問する</button></div>'
document.querySelectorAll('#ik img,[data-ika] img').forEach(i=>i.src=squid)
new IntersectionObserver(es=>es.forEach(e=>note.classList.toggle('wave',e.isIntersecting)),{threshold:.15}).observe(note)
const featureTip=el('div','',$('ik'))
featureTip.id='ikaFeatureTip'
featureTip.setAttribute('role','status')
const introduced=new Set()
let tipTimer,saveTimer,saveHintShown=parseInt($('savedCount').textContent,10)>0
const combinations=new Set()
function considerSaveHint(){
 if(saveHintShown||!desk.hidden||snap()||call.hidden)return
 combinations.add(bagSelect.value+'/'+appliqueSelect.value)
 if(combinations.size<4||featureTip.textContent)return
 clearTimeout(saveTimer)
 saveTimer=setTimeout(()=>{
  if(!desk.hidden||snap()||call.hidden||featureTip.textContent||parseInt($('savedCount').textContent,10)!==0)return
  saveHintShown=true
  featureTip.textContent='迷っちゃいますよね。\n「＋ この組み合わせを保存」で\n3点まで見比べられますよ♪'
  tipTimer=setTimeout(dismissTip,6000)
 },1400)
}
bagSwatches.addEventListener('click',e=>{if(e.target.closest('button'))considerSaveHint()})
appliqueGallery.addEventListener('motifPicked',considerSaveHint)
new MutationObserver(()=>{if(parseInt($('savedCount').textContent,10)<1)return;saveHintShown=true;clearTimeout(saveTimer);if(featureTip.textContent.includes('保存'))dismissTip()}).observe($('savedCount'),{childList:true})

function dismissTip(){
 clearTimeout(saveTimer)
 clearTimeout(tipTimer)
 featureTip.textContent=''
}
appliqueGallery.addEventListener('selectionRefresh',dismissTip)
appliqueGallery.addEventListener('motifPicked',({detail:a})=>{
 if(!desk.hidden||snap()||call.hidden||introduced.has(a.id)||!minneFeatured.some(item=>item.id===a.id))return
 clearTimeout(saveTimer)
 introduced.add(a.id)
 featureTip.textContent=a.label.split('（')[0]+'のレッスンバッグ、\nminneの特集に載ったんですよ♪'
 tipTimer=setTimeout(dismissTip,4800)
})
function close(){finishReply();dismissTip();if(desk.contains(document.activeElement))document.activeElement.blur();desk.hidden=true;call.hidden=snap();call.setAttribute('aria-expanded','false');if(returnTo?.getClientRects().length)returnTo.focus({preventScroll:true})}
function open(fn){dismissTip();recordIka("開く");returnTo=document.activeElement;desk.hidden=false;call.hidden=true;call.setAttribute('aria-expanded','true');fn();$('ikaClose').focus({preventScroll:true})}
new MutationObserver(close).observe($('mode-snapshot'),{attributes:true,attributeFilter:['class']})
$('ikaClose').onclick=close;$('ikaTop').onclick=home;call.onclick=()=>open(home);$('ik').hidden=false;$('ikaAsk').onclick=()=>open(home);$('ikaWrite').onclick=()=>open(()=>compose(''))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!desk.hidden)close()})
function show(msg,wide=false){finishReply();mode(false);desk.classList.toggle('wide',wide);$('ikaSpeech').textContent=msg;list.replaceChildren();$('ikBody').scrollTop=0}
function el(k,text='',parent=list){let n=document.createElement(k);n.textContent=text;parent.append(n);return n}
function btn(s,f,p=list,prime=false){let b=el('button',s,p);b.onclick=f;if(prime)b.className='important';return b}
function link(s,url){let a=el('a',s+' ↗');a.target='_blank';a.rel='noopener noreferrer';a.href=url}
function selected(){return $('bagNameLabel').textContent+' ／ '+$('appliqueNameLabel').textContent}
function tag(){el('div',selected()+'　'+$('priceTotal').textContent).className='tag'}
function home(){
show(['はいっ！ お呼びですか？\nバッグ選びのお手伝いはイカがですか？','こんにちは、あおり いかです！\n今日はどんなことが気になりますか？','いかちゃん、ただいま参上！\nイカした組み合わせ、一緒に探しましょう♪'][hello++%3]);tag()
btn('はじめての方へ ・ 注文のしかた',()=>ask('注文のしかた'),list,true)
let g=el('div');g.className='grid'
for(let group in info)btn(group,()=>menu(group),g)
btn('カタログにない生き物を探す',()=>ask('生き物を探す'))
btn('今の組み合わせで相談文を作る',()=>compose(''))
if(draft)btn('書きかけの相談文に戻る',()=>letter(draft,last,lastType))
el('small','「会話へ」で自由に質問できます。')
}
function options(){close();if(snap())$('backToCustom').click();$('openPriceOptions').click()}
const info={
'納期・発送':{
'今注文すると、いつ発送？':['最新の発送予定はInstagramのハイライトをご覧ください。','納期を確認したいです。','ig'],
'急ぎでお願いできますか？':['1〜3月は特に混み合います。制作状況によっては間に合う場合もありますので、ご使用予定日をマキナツさんにお知らせください。お急ぎの追加料金での対応はありません。','使用予定日までに間に合うか相談したいです。','ig'],
'説明会前でサイズが未定です':['決まる前でもご相談いただけますよ。基本的に制作はご入金確認後です。ご希望の生き物と使い始める日をお知らせくださいね。','学校の指定サイズがまだ分からないので、事前に相談したいです。'],
'配送方法・日時指定・送料':['基本はクロネコヤマトで、発送前にご連絡します。配送方法と配達日時はご指定いただけません。国内は基本送料無料です。海外への送料はお届け先によって変わります。','配送について確認したいです。']},
'サイズ・持ち手':{
'A4ファイルは入りますか？':['はいっ！ 標準サイズのレッスンバッグ（縦30×横40×マチ4cm）にA4ファイルが入りますよ♪','レッスンバッグに入れたいものについて相談したいです。'],
'お道具箱は入りますか？':['お道具箱は園や学校によって大きさが違うんです。箱の縦・横・厚みがわかれば、入るサイズをマキナツさんに確認できますよ。園や学校の指定があれば、お便りの写真も一緒に送ってくださいね。','お道具箱が入るレッスンバッグのサイズを相談したいです。','box'],
'園や学校のお便りを見てもらえますか？':['もちろんです！ サイズや作り方の指定が書いてある部分を、LINEかminneのメッセージでマキナツさんに送ってくださいね。お名前などは隠して大丈夫ですよ♪','園・学校のお便りの写真を添付します。指定に合うサイズや仕様で作れるか、確認していただけますか？','notice'],
'年少さんには大きすぎませんか？':['まずは園の指定サイズを確認してみてくださいね。標準は縦30×横40×マチ4cmです。大きさに迷ったら、園のお便りの写真をLINEかminneでマキナツさんに送ってくださいね♪','園で使うレッスンバッグのサイズを相談したいです。'],
'小学校でも使えますか？':['幼稚園から小学校まで同じバッグを使ってくださった方もいますよ♪ 学校の指定サイズや、入れたいものに合うか確認してみてくださいね。','小学校でも使えるレッスンバッグのサイズを相談したいです。'],
'学校の指定サイズで作れますか？':['基本は縦30×横40×マチ4cm。大きめの縦35×横45×マチ4cmは＋800円です。その他のサイズは縦35×横45×マチ10cmまで＋2,000円で事前相談をお願いします。上限を超えるときも、まずはマキナツさんに確認しましょう。','指定サイズで制作できるか相談したいです。','size'],
'机に掛ける短いループが欲しい':['机掛け用の短い持ち手は＋500円で追加できます。学校で長さの指定がある場合は、持ち手を含めた高さをお知らせくださいね。','机に掛けたときの高さを相談したいです。','opt'],
'持ち手の長さ・肩掛け紐':['通常の持ち手の長さ変更は無料です。取り外せる肩掛け紐は＋1,000円。色は基本が紺色で、おまかせになります。肩掛け紐の代金は画面の見積もりに含まれていません。','持ち手や肩掛け紐について相談したいです。'],
'内ポケットは付いていますか？':['約17×17cmの内ポケットが付いています。サイズの変更や追加は承っていません。']},
'生き物・両面':{
'向きや位置を変えたい':['あっ、それならいかちゃん知ってます！ 写真の上で動かしたり、左右反転したりできますよ。位置と向きの変更は無料です。大きさは変更できません。'],
'表と裏で違う生き物にできる？':['表と裏で好きな生き物をひとつずつ。イカした組み合わせですね♪\n両面アップリケは＋3,000円です。組み合わせによっては難しいため、マキナツさんが確認します。画面の合計には含まれません。','両面アップリケを希望しています。','back'],
'同じ面に2種類付けたい':['基本は片面に1種類です。小さなモチーフ同士ならできる場合があります。まずは組み合わせを教えてくださいね。','同じ面に2種類を付けられるか相談したいです。'],
'新しい生き物を作ってもらえる？':['新しいモチーフの個別オーダーは、ただいまお休みしています。気になる生き物があれば、以前お作りしたことがあるか調べられますよ。','','find'],
'キャラクター・持ち込み・単品販売':['既存のキャラクターの制作、お持ち込みのバッグへの加工、アップリケのみの販売は承っておりません。']},
'刺しゅう・セット':{
'おそろいの名入れ特典':['これは見逃してはイカんです♪\n「おそろいシューズバッグ」と「レッスンバッグのお名前刺しゅう」を両方選ぶと、シューズバッグのお名前刺しゅうが無料になります。通常のまとめ買い割引はありません。','','opt'],
'シューズは違う生き物でもいい？':['もちろんです！ レッスンバッグがネコザメで、シューズバッグがホホジロザメでも、おそろいのオプションで選べますよ。追加は6,550円です。','シューズバッグは別の生き物にしたいです。','opt'],
'文字の種類・文字数':['＋800円で15文字まで。ひらがな・カタカナ・漢字・アルファベットに対応しています。その他の文字はマキナツさんに確認しましょう。','お名前刺しゅうについて相談したいです。','opt'],
'糸の色・目立たない名入れ':['水色や青には黒糸、紺や黒には白糸など、生地に合わせて見やすい色を選びます。控えめな同系色もご希望いただけます。','お名前刺しゅうを同系色の糸で希望します。']},
'ほかの袋・単品':{
'シューズバッグだけ買いたい':['単品はマキナツショップからご購入いただけますよ。','','shop'],
'体操服袋・ナップサック・巾着型':['ショップでの名前は「体操服袋ナップザック型」です。背負えるタイプも巾着型も同じ料金。持ち手は標準で付いています。巾着型への変更や持ち手なしのご希望は購入時の備考欄へ。追加料金はかかりません。','','shop'],
'体操服袋のサイズ変更':['ご購入前にマキナツさんにご相談ください。シューズバッグ程度なら6,550円。それより大きい場合はレッスンバッグのサイズと価格が目安です。','体操服袋ナップザック型のサイズ変更を相談したいです。','gym'],
'給食袋・コップ袋・お弁当袋など':['給食袋、コップ袋、お弁当袋、ランチョンマットのオーダーは承っておりません。']},
'お手入れ・修理':{
'洗濯機や乾燥機は使える？':['丸洗いや乾燥機の使用はお控えください。汚れた部分だけをやさしく手洗いしてくださいね。生地の特性上、洗うと縮む場合があります。'],
'毛玉・アイロンのお手入れ':['アイロンは必ず当て布をしてくださいね。フェルトの毛玉は毛玉クリーナーで取り除いてから、当て布をしてアイロンをかけるときれいに落ち着きますよ。'],
'ほつれや修理について':['状態によって対応が異なります。気になるところのお写真を添えて、マキナツさんにご相談くださいね。','アップリケの状態について相談したいです。写真を添付します。','repair']},
'ギフト・写真':{
'ラッピングはできますか？':['いつものお届けも、無料の簡易ラッピングです。プレゼントにもイカがですか？'],
'贈り先へ直接送りたい':['ご注文時に贈り先をご指定ください。BASEでは納品書はご購入者様へメールでお送りします。minneでの納品書についてはマキナツさんへご確認ください。','プレゼントの直接配送について確認したいです。'],
'発送前に完成写真が見たい':['はい！ 事前にマキナツさんにお伝えくださいね。','発送前に完成写真を見せていただけますか？'],
'SNSには掲載しないでほしい':['承ります。制作中の様子などの掲載をご希望されない場合は、事前にお知らせくださいね。','SNSへの掲載は控えていただけますか？'],
'実物を見られるお店はある？':['実店舗はありませんが、出店イベントでご覧いただけます。最新の出店情報はInstagramをのぞいてみてくださいね。','','ig']},
'注文・変更':{
'注文のしかた':['①「選んだバッグを確認」で赤枠の中をスクショ。\n② LINEかminneで写真を送ります。\n③ マキナツさんと仕様・料金・納期を確認してから、専用ページでご購入ください。\nご入金後に制作し、完成後に発送します。','制作の可否と料金、発送予定を教えてください。','order'],
'LINEとminne、どちらから？':['LINEでのご相談後はBASEの専用ページをご案内します。minneでは商品ページのメッセージからスクショをお送りください。相談だけでも大丈夫ですよ♪','この組み合わせで相談したいです。','order'],
'注文内容の変更・キャンセル':['制作開始前でしたら変更できます。キャンセルも制作開始前にご相談ください。ご注文時の連絡先へ、できるだけ早くお知らせください。','注文済みの内容について相談したいです。','existing'],
'返品について':['商品に欠陥がある場合を除き、基本的に返品は承っておりません。気になる点はご購入前にご相談ください。','商品について確認したいことがあります。','existing']}}
const chatOnly=new Set(['年少さんには大きすぎませんか？','小学校でも使えますか？','お道具箱は入りますか？'])
function menu(g){show(g==='生き物・両面'?'どの生き物にしようかな？ いかちゃんも一緒に考えます！':g+'について、何が気になりますか？');Object.keys(info[g]).filter(k=>!chatOnly.has(k)).forEach(k=>btn(k,()=>ask(k)));if(g==='生き物・両面')btn('生き物の名前で探す',()=>search(''));btn('‹ メニューに戻る',home)}
function answer(k){
if(k==='今注文すると、いつ発送？')info['納期・発送'][k][0]=shippingText()

let g=Object.keys(info).find(g=>info[g][k]),[a,q,type]=info[g][k];recordIka(g);show(a)
if(type==='ig')link('Instagramを見る',ig)
if(type==='shop'||type==='gym')link('マキナツショップを見る',shop)
if(type==='find')btn('生き物の名前で探す',()=>search(''))
if(type==='order')btn('スクショ画面を開く',()=>{close();$('toSnapshot').click();$('mode-snapshot').scrollIntoView()})
if(type==='opt'||type==='size')btn('カタログでオプションを選ぶ',options)
if(k==='シューズは違う生き物でもいい？'&&!$('optionShoes').checked)btn('シューズバッグを追加して相談する',()=>{$('optionShoes').checked=true;updatePriceUI();compose(q,type)},list,true);else if(q)btn('この内容で相談文を作る',()=>compose(q,type),list,true)
btn('‹ '+g+'の質問へ',()=>menu(g))
}
function field(label,val,ph,cb){let l=el('label',label),i=el('input','',l);i.value=val;i.placeholder=ph;i.maxLength=160;i.oninput=()=>cb(i.value);return i}
function search(initial){
show('カタログにいない生き物も、以前お作りしたことがあるかも。名前を教えてくださいね。')
let i=field('生き物・体操服袋の名前',initial,'例　ラブカ',()=>out.replaceChildren()),out
function run(){
out.replaceChildren();let name=i.value.trim(),n=normalize(name);if(!n)return el('p','名前を入力してください。',out)
let listed=catalogMatches(n),old=archive.find(x=>normalize(x)===n)
if(old){el('p',old+'は、実は以前お作りしたことがあるんですよ！ 今も制作できるかマキナツさんに聞いてみましょう。',out);btn('制作できるか相談する',()=>compose(old+'のレッスンバッグは今も制作できますか？','archive'),out,true)}
else if(listed.length){el('p','見つけました！ 写真を見にイカない？',out);btn('カタログで見る（'+listed.length+'件）',()=>{close();if(snap())$('backToCustom').click();appliqueSearch.value=n;renderGallery();appliqueSearch.scrollIntoView({block:'center'})},out,true)}
else if(['体操服袋','体操着袋','体育着袋','ナップザック','ナップサック','オ着替エ袋','体操服袋ナップザック型'].includes(n))btn('体操服袋ナップザック型はこちら',()=>answer('体操服袋・ナップサック・巾着型'),out)
else{el('p','この名前では制作例を確認できませんでした。新しいモチーフの個別オーダーは、ただいまお休みしています。',out);btn('ほかの生き物を見る',close,out)}
}
btn('調べる',run,list,true);out=el('div');out.setAttribute('aria-live','polite');i.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)run()};if(initial)run()
}
let measure='',reverse=''
function compose(q='',type=''){
let include=!['archive','gym','repair','existing'].includes(type),useDate=!['repair','existing'].includes(type),o=readOptions(),size=type==='size'||type==='gym'||include&&o.size==='custom'
show(type==='existing'||type==='repair'?'マキナツさんに伝えたいことをまとめましょう。':useDate?'いつ頃お使いになりますか？\nまだ未定でも大丈夫ですよ♪':'マキナツさんに伝えたいことをまとめましょう。',true)
if(include)tag()
if(q)el('p',q)
if(useDate)field('ご使用予定日（任意）',when,'例　4月の入学式',v=>when=v)
if(type==='notice')el('small','お便りの写真は、LINEかminneで相談文と一緒に添付してくださいね。')
if(type==='box')field('お道具箱の外寸（任意）',extra.boxSize||'','縦・横・厚み（cm）',v=>extra.boxSize=v)
if(size)field('ご希望のサイズ',measure,'縦・横・マチ（cm）',v=>measure=v)
if(type==='back')field('裏面の生き物',reverse,'例　バショウカジキ',v=>reverse=v)
if(include&&o.shoes)field('シューズバッグの生き物',shoe,'同じ柄なら空欄でOK',v=>shoe=v)
if(include)el('small','参考額はカタログで選択した分のみです。個別のご希望はマキナツさんが確認します。');let other=field('ひとこと（任意）',extra[q]||'','ほかに伝えたいことがあればどうぞ',v=>extra[q]=v)
el('small','お子様のお名前・ご住所などの個人情報は入力しないでください。')
btn('相談文を確認する',()=>{
let lines=['こんにちは。',q||'こちらの組み合わせでレッスンバッグを検討しています。',type==='back'&&'裏面の希望　'+(reverse||'未定'),include&&selected(),include&&$('priceOptionSummary').textContent,include&&'カタログの参考額　'+$('priceTotal').textContent,include&&o.shoes&&'シューズバッグの生き物　'+(shoe||$('appliqueNameLabel').textContent),type==='box'&&extra.boxSize&&'お道具箱の外寸　'+extra.boxSize,size&&measure&&'希望サイズ　'+measure,useDate&&when&&'使用予定　'+when,other.value,!q&&'制作の可否とお見積もり、発送予定を教えていただけますか？','よろしくお願いいたします。']
letter(lines.filter(Boolean).join('\n'),()=>compose(q,type),type)
},list,true)
}
function letter(txt,again,type=''){
draft=txt;last=again;lastType=type;show(['repair','existing'].includes(type)?'内容を確認してからお送りください。':'こちらの内容でイカがでしょう？\n自由に書き直せますよ。',true)
let t=el('textarea');t.rows=7;t.setAttribute('aria-label','相談文');t.value=txt;t.oninput=()=>draft=t.value
btn('相談文をコピー',async()=>{try{await navigator.clipboard.writeText(t.value);recordIka("コピー");status.textContent='コピーしました。まだ送信されていません。'}catch{t.focus();t.select();status.textContent='選択した文章を長押ししてコピーしてください。'}},list,true)
let status=el('small','リンクは実際のショップ・LINEにつながります。自動送信されません。選んだバッグのスクショや必要な写真は、ご自身で添付してください。');status.setAttribute('role','status')
btn('入力に戻る',again)
if(type==='gym')link('マキナツショップを見る',shop);if(!['existing','repair','gym'].includes(type)){link('LINEを開く',document.querySelector('.line-button').href);link('minneのページを開く',document.querySelector('.minne-button').href)}
else el('small',type==='gym'?'ご購入前にショップへご相談ください。':'購入時の連絡先からご相談ください。')
}
let lastType=''
const missing=el('button','いかちゃんに聞く');$('appliqueCount').after(missing);missing.className='pill-btn';missing.hidden=true
new MutationObserver(()=>{missing.hidden=!!appliqueGallery.childElementCount||!appliqueSearch.value.trim()}).observe(appliqueGallery,{childList:true})
missing.onclick=()=>open(()=>search(appliqueSearch.value))
$('optionShoes').addEventListener('change',()=>{tip.hidden=!$('optionShoes').checked||$('optionName').checked})
let tip=document.createElement('p');tip.className='option-benefit';tip.hidden=true;tip.textContent='🦑 見逃してはイカんです♪ レッスンバッグにお名前刺しゅうを追加すると、シューズバッグの名入れが無料になります。';$('optionShoes').closest('label').after(tip)
new MutationObserver(()=>tip.hidden=!$('optionShoes').checked||$('optionName').checked).observe($('priceTotal'),{childList:true})
const log=$('ikaLog'), input=$('ikaInput'), top=$('ikaTop'),zoom=$('ikaZoom')

const faqs=Object.assign({},...Object.values(info))
const actions=el('div','',log);actions.className='choices'
let started=false,prevTopic='',pending=false
function viewport(){
 const v=window.visualViewport
 if(!v||desk.hidden)return
 desk.style.setProperty('--viewport',Math.round(v.height)+'px')
 const lift=Math.max(0,window.innerHeight-v.height-v.offsetTop)
 if(lift>0)desk.style.setProperty('--lift',lift+'px');else desk.style.removeProperty('--lift')

}
window.visualViewport?.addEventListener('resize',viewport)
window.visualViewport?.addEventListener('scroll',viewport)
desk.addEventListener('focusin',e=>{if(e.target.matches('input,textarea')){desk.classList.add('typing');viewport()}})
desk.addEventListener('focusout',()=>requestAnimationFrame(()=>{if(!desk.contains(document.activeElement)||!document.activeElement.matches('input,textarea'))desk.classList.remove('typing')}))
zoom.onclick=()=>{const big=desk.classList.toggle('full');zoom.textContent=big?'縮小':'拡大';zoom.setAttribute('aria-pressed',String(big));viewport()}
function mode(chat){
 desk.classList.toggle('ask',chat)
 top.textContent=chat?'質問一覧':'会話へ'
 viewport()
}
function bubble(msg,user=false){
 const wrap=document.createElement('div');wrap.className='row'+(user?' user':'')
 if(!user){let img=el('img','',wrap);img.src=squid;img.alt=''}
 el('div',msg,wrap).className='bubble'
 actions.parentNode.insertBefore(wrap,actions)
 return wrap
}
function suggestion(label,query=label){btn(label,()=>ask(query),actions)}
// 質問と回答を一組にして、新しい質問の先頭だけにスクロールする。
const motionOff=window.matchMedia('(prefers-reduced-motion: reduce)')
const fullReply=document.createElement('button')
fullReply.id='ikaSkip'
fullReply.type='button'
fullReply.textContent='全文を表示'
fullReply.hidden=true
const more=document.createElement('button')
more.type='button'
more.id='ikaMore'
more.hidden=true
more.textContent='↓ 続きを読む'
log.after(fullReply,more)
more.onclick=()=>log.scrollBy({top:Math.max(60,log.clientHeight-42),behavior:motionOff.matches?'auto':'smooth'})
function updateMore(){
 if(writing||desk.hidden||!desk.classList.contains('ask')||actions.parentNode===log){
  more.hidden=true
  return
 }
 const remaining=log.scrollHeight-log.scrollTop-log.clientHeight
 more.hidden=remaining<=4
}
log.addEventListener('scroll',updateMore,{passive:true})
if(window.ResizeObserver)new ResizeObserver(updateMore).observe(log)
let writing=null
function finishReply(){
 if(!writing)return
 const {box,text,frame}=writing
 cancelAnimationFrame(frame)
 writing=null
 box.textContent=text
 fullReply.hidden=true
 actions.hidden=false
 log.removeAttribute('aria-busy')
 requestAnimationFrame(updateMore)
}
fullReply.onclick=finishReply
motionOff.addEventListener?.('change',()=>{if(motionOff.matches)finishReply()})
function beginTurn(text){
 finishReply()
 more.hidden=true
 actions.replaceChildren()
 const turn=el('div','',log)
 turn.className='ikaTurn'
 turn.append(actions)
 bubble(text,true)
}
function say(msg){
 finishReply()
 const turn=actions.parentNode
 const animate=turn!==log&&msg.length>=40&&!motionOff.matches
 if(animate)log.setAttribute('aria-busy','true')
 const row=bubble(animate?'':msg)
 if(turn===log)return
 if(animate){
  const box=row.querySelector('.bubble')
  const chars=typeof Intl.Segmenter==='function'
   ?Array.from(new Intl.Segmenter('ja',{granularity:'grapheme'}).segment(msg),part=>part.segment)
   :Array.from(msg)
  actions.hidden=true
  fullReply.hidden=false
  const job={box,text:msg,frame:0}
  writing=job
  const start=performance.now()
  const speed=Math.min(32,5500/chars.length)
  let shown=0
  function type(now){
   if(writing!==job)return
   const count=Math.max(1,1+Math.floor((now-start)/speed))
   if(count>=chars.length){finishReply();return}
   if(count>shown){box.textContent=chars.slice(0,count).join('');shown=count}
   job.frame=requestAnimationFrame(type)
  }
  type(start)
 }
 requestAnimationFrame(()=>{
  if(turn!==log.lastElementChild||!desk.classList.contains('ask')||desk.hidden)return
  log.scrollTop+=turn.getBoundingClientRect().top-log.getBoundingClientRect().top-12
  updateMore()
 })
}
function chat(){
 mode(true)
 if(!started){
 started=true
 say('はいっ！ お呼びですか？\nあおり いかです。気になることをひとこと、イカがですか？')
 suggestion('いつ発送？');suggestion('洗える？');suggestion('注文のしかた');suggestion('生き物を探す');suggestion('相談文を作る')
 }
}
top.onclick=()=>desk.classList.contains('ask')?home():chat()
call.onclick=()=>open(chat);$('ikaAsk').onclick=()=>open(chat)
function carry(){
 while(list.firstChild)actions.append(list.firstChild)
 mode(true)
}
function reply(k){
 prevTopic=k
 answer(k)
 say($('ikaSpeech').textContent)
 carry()
}
const rules=[
 [/キャンセル|注文後|注文シタ後|注文.*変更|注文.*変エ|取リ消/,'注文内容の変更・キャンセル'],
 [/返品|返金/,'返品について'],[/ホツレ|修理|破レ|壊レ|糸ガ|直セ/,'ほつれや修理について'],
 [/毛玉|毛球|アイロン/,'毛玉・アイロンのお手入れ'],[/洗|汚|乾燥|手入|アラエ|アラウ|ヨゴレ/,'洗濯機や乾燥機は使える？'],
 [/直接送|贈リ先|納品書|相手ニ送|直送/,'贈り先へ直接送りたい'],[/ラッピン|ギフト|プレゼント|包装/,'ラッピングはできますか？'],
 [/掲載|SNS|載セ|非公開|サプライズ/,'SNSには掲載しないでほしい'],[/完成写真|発送前.*写真|写真.*見/,'発送前に完成写真が見たい'],[/実物|実店舗|イベント|出店/,'実物を見られるお店はある？'],
 [/給食袋|ランチョン|弁当|コップ袋/,'給食袋・コップ袋・お弁当袋など'],
 [/キャラクター|持チ込|持込|アップリケ(ノミ|ダケ|単品)|市販/,'キャラクター・持ち込み・単品販売'],
 [/同ジ面|片面|[2二](個|匹|種類|ツ|頭)/,'同じ面に2種類付けたい'],[/両面|裏面|表ト裏|裏ニ|裏側/,'表と裏で違う生き物にできる？'],
 [/新作|新シイ(動物|生キ物|モチーフ|アップリケ)/,'新しい生き物を作ってもらえる？'],[/位置|反転|右向|左向|向キ|アップリケ.*(大キ|小サ|サイズ)/,'向きや位置を変えたい'],
 [/ポケット/,'内ポケットは付いていますか？'],[/ループ|机|短イ取|フック/,'机に掛ける短いループが欲しい'],[/持チ手|取ッ手|取手|ショルダー|肩掛|肩カケ/,'持ち手の長さ・肩掛け紐'],
 [/糸.*色|同系色|目立|刺.*色|名前.*色/,'糸の色・目立たない名入れ'],
 [/(シューズ|上履|上靴).*(単品|ダケ|ノミ)/,'シューズバッグだけ買いたい'],
 [/(シューズ|上履|オソロイ).*(別|違|異)/,'シューズは違う生き物でもいい？'],
 [/セット|特典|割引|割引キ|割ビキ|マトメ買|名入レ無料|シューズ.*(名前|刺)|刺.*無料/,'おそろいの名入れ特典'],
 [/刺|名前|文字|名入|ハングル|漢字|アルファベット/,'文字の種類・文字数'],
 [/急|間ニ合|間ニア|早メ|来週/,'急ぎでお願いできますか？'],[/予約|説明会|サイズ.*(未定|ワカラ|分カラ)/,'説明会前でサイズが未定です'],
 [/送料|日時指定|時間指定|ヤマト|配送方法|海外|宅配|発送方法|配達/,'配送方法・日時指定・送料'],
 [/納期|発送|イツ|届|何日|何週間|日数/,'今注文すると、いつ発送？'],
 [/サイズ|寸法|マチ|縦|横|タテ|ヨコ|大キサ|指定|CM|センチ/,'学校の指定サイズで作れますか？'],
 [/LINE|MINNE|ミンネ|ライン/,'LINEとminne、どちらから？'],[/注文|購入|買イ方|買ウ|頼ミ|オーダー|スクショ|買エ/,'注文のしかた']]
 function gallery(query){
  close()
  if(snap())$('backToCustom').click()
  appliqueSearch.value=query
  renderGallery()
  appliqueSearch.scrollIntoView({block:'center'})
 }
const pairIdeas=[
 ['サメ',/サメ|鮫|シャーク/,'ホホジロザメ','ネコザメ'],
 ['恐竜',/恐竜|キョウリュウ/,'ティラノサウルス','トリケラトプス'],
 ['爬虫類',/爬虫類|ハチュウルイ/,'カメレオン','ウミガメ'],
 ['昆虫',/昆虫|コンチュウ|虫|ムシ/,'ヘラクレスオオカブト','オオクワガタ'],
 ['深海魚',/深海魚|シンカイギョ/,'ゴブリンシャーク','チョウチンアンコウ'],
 ['魚',/魚|サカナ/,'バショウカジキ','マンボウ']
]
let awaitingPair
function proposePair(pair,choice){
 const [kind,,cool,cute]=pair
 recordIka(kind==='恐竜'?'恐竜・古生物':kind)
 if(choice){
  const name=choice===1?cool:cute
  say('それなら、'+name+'はイカがですか？')
  btn(name+'の写真を見る',()=>gallery(name),actions,true)
  btn(kind+'を全部見る',()=>gallery(kind),actions)
  return
 }
 awaitingPair=pair
 const insect=kind==='昆虫'
 say(kind+'が好きなんですね♪ '+(insect?'長い角の'+cool+'と、大きなあごの'+cute:'かっこいい'+cool+'と、かわいい'+cute)+'、どちらが気になりますか？')
 btn(kind+'の写真を見る（'+catalogMatches(kind).length+'件）',()=>gallery(kind),actions,true)
 if(insect){suggestion('長い角の方');suggestion('大きなあごの方')}
 else{suggestion('かっこいい方');suggestion('かわいい方')}
}
function showFeatured(){
 recordIka('生き物・両面')
 const names=minneFeatured.map(a=>a.label.split('（')[0])
 say('minneの特集に掲載されたレッスンバッグは、こちらの5作品です♪\n\n'+names.join('、')+'。\n\n海の仲間にティラノサウルスも！ 好きな生地に合わせてみるのはイカがですか？')
 btn('特集に載った5種類の生き物を見る',()=>gallery('minne特集掲載'),actions,true)
 suggestion('お気に入り順も見る','お気に入り数ランキング')
}
function showFavorites(n){
 recordIka('生き物・両面')
 const sales=/売レ|売リ|販売|注文数|購入数|売上/.test(n)
 const intro=sales?'販売数の順位はわからないのですが、お気に入り数ならご紹介できますよ♪\n':''
 const rows=minneFavorites.map(([,name,count],i)=>(i+1)+'位　'+name+' ♥'+count)
 say(intro+'マキナツのminne店で、これまでに一番多くお気に入りに登録されたのは、ティラノサウルスのレッスンバッグです！\n\n'+rows.join('\n')+'\n\n1〜4位はレッスンバッグ、5位はシューズバッグです。カタログで生き物を見比べてみるのはイカがですか？')
 btn('上位5作品の生き物を見る',()=>gallery('お気に入り上位'),actions,true)
 btn('ティラノサウルスの色を見比べる',()=>gallery('ティラノサウルス'),actions)
}
function suggestCute(){
 recordIka('生き物・両面')
 say('ありますよ♪ ピンクの生地なら、ライトピンクとピンク×ブラウンの2種類です。\nピンクのシャチ、エンペラーペンギン親子、メンダコ、ランチュウ、パンダがおすすめです。\nいかちゃんのイチ押しは、ピンク×ブラウンにパンダ！ チョコいちごみたいでイカがですか？')
 btn('おすすめの写真を見る（'+cutePicks.length+'件）',()=>gallery('かわいい系'),actions,true)
 for(const id of ['bag-soft-pink','bag-pink-brown']){
  const bag=bags.find(b=>b.id===id)
  btn(bag.label.replace('（単色）','')+'を試す',()=>{
   close()
   if(snap())$('backToCustom').click()
   bagSelect.value=id
   updateBag()
   $('bagPreview').scrollIntoView({block:'center'})
  },actions)
 }
}
function showGroup(group){
 recordIka(group.name)
 const {name,items}=group
 const names=items.map(a=>a.label)
 const intro=name+'をお探しですね！'
 say(name==='昆虫'?'虫が好きなんですね！ ヘラクレスオオカブトやオオクワガタがいますよ。\n写真で見比べてみるのはイカがですか？':intro+'\n'+(items.length<=4?names.join('、')+'がありますよ。':names.slice(0,3).join('、')+'など、'+items.length+'件ありますよ。')+'\n写真で見比べてみるのはイカがですか？')
 btn(name+'の写真を見る（'+items.length+'件）',()=>gallery(name),actions,true)
 if(name==='深海魚')suggestion('メンダコも一緒に見る','深海の生き物')
 if(name==='深海の生き物')suggestion('魚だけを見る','深海魚')
 if(name==='昆虫'){suggestion('カブトムシ');suggestion('クワガタ')}
}
// 話しかけたときだけ答える、いかちゃんの裏メニュー。
const ikaSecrets=[
 [/^(?:(?:好キ|スキ|大好キ)ナ(?:食ベ物|食ベモノ|タベモノ|食物|ゴハン|料理)|好物|大好物|何ヲ?食ベル|ナニヲ?タベル|何ヲ?食ベテル|何ヲ?食ベマス|何ヲ?食ベルノガ好キ)$/,
  'エビです！ 特に新鮮なエビが大好きです。\nでも、イカリングを見ると、ちょっと複雑な気持ちになります……。'],
 [/^(?:(?:理想ノ|好キナ|スキナ|好ミノ)(?:(?:女性|女ノ人|女ノ子|人|相手|結婚相手)(?:ノ?タイプ)?|タイプ)|タイプノ女性|ドンナ(?:女性|女ノ人|人|タイプ)ガ(?:好キ|スキ|タイプ))$/,
  '笑顔が素敵で、包容力のある方です。\nぼくの10本の足を全部受け止めてくれるような……。\nあっ、今は仕事が恋人です！'],
 [/^(?:(?:苦手|ニガテ|嫌イ|キライ)ナ(?:モノ|物|人|コト|事)|怖イモノ|何ガ苦手|何ガ怖イ)$/,
  '釣り人です。特にエギングをされる方には警戒しています。'],
 [/^(?:特技|トクギ|得意ナ(?:コト|事|モノ|物)|何ガ得意|ナニガ得意)$/,
  '同時にいろいろな仕事ができます！\nなんといっても、手がたくさんありますからね。えっへん！'],
 [/^(?:尊敬スル|尊敬シテル|尊敬シテイル|憧レノ)(?:人|ヒト|方|人物)$|^誰ヲ尊敬シテル$/,
  'もちろん、マキナツさんです！\n……この回答で合ってますよね？ マキナツさん？'],
 [/^(?:オ?(?:給料|給リョウ|キュウリョウ|給金)|月給|時給|年収|オ給料モラッテル|給料モラッテル)$/,
  'えっ……そういえば、まだお給料のお話をしていませんでした……。']
]
function secretReply(q){
 const key=q.replace(/^ノ/,'').replace(/(?:教エテ|オシエテ|聞カセテ)(?:クダサイ|下サイ|ヨ|ネ)?$/,'')
  .replace(/(?:ナンデスカ|ナノデスカ|デスカ|デス|ナノ|カナ|ダッケ|ダイ|カ)$/,'')
  .replace(/(?:ハ|ッテ|ヲ)?(?:何|ナニ|ナン|誰|ダレ|イクラ|イカホド|ドレクライ|ドノクライ|ドンナ人|ドンナ女性|ドンナタイプ|イマス|イル)$/,'')
  .replace(/(?:ハ|ヲ|ッテ)$/,'')
 return ikaSecrets.find(([pattern])=>pattern.test(key)||pattern.test(key.replace(/ノ$/,'')))?.[1]
}
function introduceIka(q,addressed){
 const topic=q.replace(/^ノ/,'').replace(/(?:教エテ|オシエテ|シテ|お願イ|オ願イ)(?:クダサイ|下サイ|シマス|マス|ヨ|ネ)?$/,'').replace(/(?:ナンデスカ|ナノデスカ|デスカ|デス|ナノ|ダヨネ|ダッケ|カナ|カ|ダイ|ナノカ|ダヨ|ンダヨネ)$/,'').replace(/[ハヲガ]$/,'')
 if(!addressed&&/^(年|男ノ子|男ノコ|オトコノコ|オトコ|男|男性)$/.test(topic))return false
 const age=/^(?:何|ナン)(?:歳|才|サイ)$|^(?:オ?イクツ|オ幾ツ|年齢|年レイ|ネンレイ|オ?年|オトシ)$/.test(topic)
 const bio=/^(自己紹介|ジコショウカイ|プロフィール|経歴|自己ショウカイ|自己紹介スル|自己紹介シテクレル|自己紹介シテホシイ)$/.test(topic)
 const about=addressed&&/^(何者|誰|ダレ|ナニ|何|ドンナ子|ドンナイカ|ドンナ店員|ニツイテ|ノコト|コト|職業|オ仕事|何シテル)$/.test(topic)
 const origin=/^(出身地?|出身ハドコ|出身地ハドコ|ドコ出身|ドコノ出身|ドコ生マレ|ドコカラ来タ|ドコカラキタ|故郷|シュッシン)$/.test(topic)
 const profileTopic=topic.replace(/(?:ッテ)?(?:何|ナニ|ナン)$/,'').replace(/(?:ハ|ッテ|ノ)$/,'')
 const marriage=/^(独身|ドクシン|結婚シテル|結婚シテイマス|結婚シテマス|結婚シテイル|結婚シタイ|既婚|花嫁|花嫁募集中|花嫁募集シテル|オ嫁サン募集中|オ嫁サンハ?イル|奥サンハ?イル)$/.test(profileTopic)
 const dream=/^((将来|ショウライ|今|コレカラ|今後)ノ)?(夢|ユメ|目標|モクヒョウ|抱負)$|^(将来)?(何|ナニ)ヲ?目指シテル$|^(将来)?(何|ナニ)ニナリタイ$/.test(profileTopic)
 const personal=/^(性別|男ノ子|男ノコ|オトコノコ|オトコ|男|男性|オス|男ノ子女ノ子)$/.test(topic)||(addressed&&/^(女ノ子|女ノコ|オンナノコ|女|女性|メス)$/.test(topic))
 const reason=/(ナゼ|ナンデ|ドウシテ|理由|キッカケ|決メ手)/.test(q)&&/(スカウト|採用|店員ニナッタ|選バレタ)/.test(q)&&!/バッグ|料金|購入/.test(q)
 const job=reason||/^(誰ニスカウトサレタノ|誰ニスカウトサレタ|ダレニスカウトサレタ|イツ採用サレタ|イツカラ店員|イツカラ働イテル|新米|新人|研修シタ)$/.test(topic)
 if(!(age||bio||about||origin||personal||job||marriage||dream))return false
 const name='マキナツショップの新米店員、アオリイカの「あおり いか」です🦑'
 const facts='日本海出身、男性、独身。年齢不詳です！'
 const ambition='マキナツショップのカリスマ店員を目指しています！'
 const wish='花嫁募集中です♪ でも、今は仕事に打ち込みたいんです。'
 const scout='店主のマキナツさん、ぼくを見て「この姿、この足の多さ……絶対にやるやつだ！」と思って、スカウトしてくれたんです。えっへん♪'
 const career=scout+'\n2026年12月に採用されて、研修を受けました。'
 const lines=age?['何歳かって？ えへへ、年齢不詳です！',name+' 日本海出身、独身の男性です。',career]:[name,facts,career]
 if(bio||about||age){
  say(lines.join('\n')+'\n'+wish+'\n'+ambition+'\nまだ新米なので、ご迷惑をおかけするかもしれませんが、一生懸命がんばります。「いかちゃん」って呼んでくれたら、うれしイカも♪')
  btn('いかちゃんのアップリケを見る',()=>gallery('アオリイカ'),actions,true)
 }else{
  if(dream)say(ambition+' いつか「いかちゃんに聞けば大丈夫！」って言ってもらえるように、今日もがんばります🦑')
  else if(marriage)say('ぼくは独身で、'+wish+'\n'+ambition)
  else say(origin?'出身は日本海です！ 店主のマキナツさんにスカウトされたんですよ♪':personal?'ぼくは男性です。ちなみに、独身です♪':reason?scout:career)
  suggestion('自己紹介も聞いてみる','自己紹介して')
 }
 return true
}
function ask(raw){
 const text=raw.trim();if(!text)return
 chat();beginTurn(text)
 let n=normalize(text).replace(/海亀|海ガメ|ウミ亀/g,'ウミガメ').toUpperCase().replace(/[？?！!。、]/g,'')
 const exact=Object.keys(faqs).find(k=>normalize(k).toUpperCase().replace(/[？?！!。、]/g,'')===n)
 const previousPair=awaitingPair
 awaitingPair=null
 const was=pending,prior=prevTopic;pending=false;prevTopic=""
 const who=n.replace(/^(ネエ|ネェ|ネー|アノ|モシカシテ)+/,'').replace(/🐙/gu,'タコ').replace(/🦑/gu,'イカ').replace(/蛸/g,'タコ').replace(/烏賊/g,'イカ')
 const subject=/^(?:アオリ)?イカ(?:チャン|サン)|^(?:アナタ|キミ|君|オ前|コノ子)/
 const question=who.replace(subject,'').replace(/^(?:ハ|ッテサ|ッテ|モシカシテ|実ハ|本当ニ)+/,'')
 const secret=secretReply(question)
 if(secret)return say(secret)
 if(introduceIka(question,subject.test(who)))return
 const species=/^(?:タコ|イカ|アオリイカ|何イカ|何ノイカ|ナンノイカ)(?:サン|チャン)?(?:ナノ|ナン|ナンダ|ジャナイ|ダヨネ|ダ|デショ|ナノカナ)?(?:デスカ|デス|カナ|カ|ネ|ヨネ)?$/
 const intro=/^(?:何者|誰|ダレ|ナニ|何|何ノ生キ物|ナンノイキモノ|オ?名前|オ?ナマエ|自己紹介)(?:ハ|ヲ|ナノ|ナン)?(?:デスカ|デス|教エテ|オシエテ|シテ|カ)?$/
 const either=/^(タコトイカ|イカトタコ)(ノ|ハ)?ドッチ(デスカ)?$/
 if((subject.test(who)&&(species.test(question)||intro.test(question)))||either.test(question)||/^(タコ|イカ)(ナノ|デスカ|ナンデスカ)$/.test(who)){
  say((who.includes('タコ')?'タコさんに見えました？ えへへ、':'')+'アオリイカの「あおり いか」です🦑\n「いかちゃん」って呼んでくれたら、うれしイカも♪')
  btn('いかちゃんのアップリケを見る',()=>gallery('アオリイカ'),actions,true)
  return
 }
 n=n.replace(/^(?:アオリ)?イカ(?:チャン|サン)(?:ハ|ッテ)?(?=タコ|蛸|サメ|恐竜|虫|魚|深海|納期|イツ|洗|送料)/,'')
 if(/受付|注文デキ|オーダーデキ|注文可能/.test(n)&&!/(変更|サイズ|キャラクター|持チ込|新作|制作|イツ|納期)/.test(n)){
 recordIka('納期・発送');say(shippingText());btn('注文のしかた',()=>ask('注文のしかた'),actions);return
 }
 if(exact)return reply(exact)
 const help=n.replace(/^イカチャン[、,]?/,'').replace(/^(コノ)?(オーダー)?カタログ(ノ|ハ|ッテ|ヲ)?/,'')
 if(/^(使イ方|ツカイカタ|使イカタ|ツカイ方|操作方法|使ウ方法|ドウ(ヤッテ)?使|ドウ(ヤッテ)?ツカ|ドウヤッテ操作|使エナイ|使イ方ガ|何カラ始|何カラスレ|ドコカラ始|ハジメテデス|初メテデス|ヤリ方|ヤリカタ|ヘルプ|HELP)/.test(help)||/カタログ(ノ|ッテ|ハ)?(使イ方|ツカイカタ|操作方法|ドウ使)/.test(n)||/^(コノ)?(サイト|ページ|画面|コレ|ココ)(ノ|ハ|ッテ)?(使イ方|ツカイカタ|ドウ使|操作方法)/.test(help)){
  recordIka('注文・変更')
  say('① バッグの色と好きな生き物を選びます。\n② オプションと合計金額を確認します。\n③「選んだバッグを確認」で赤枠の中をスクショして、LINEかminneで送ってくださいね♪\n詳しくは画面右上の「使い方」をどうぞ。')
  btn('使い方を開く',()=>{close();$('howtoButton').click()},actions,true)
  return
 }
 const school=/園|学校|小学|入学|指定|サイズ|寸法|規定/.test(n)
 const handout=/オ便リ|便リ|オタヨリ|プリント|シオリ|手紙|配布資料|要項/.test(n)
 const photo=/写真|画像|スクショ/.test(n)
 const unclearSize=/(学校|園|サイズ|大キサ).*指定|指定.*(サイズ|大キサ|寸法)/.test(n)&&/ワカラ|分カラ|ワカリマセン|分カリマセン|判ラ|ワカンナ|読メナ|難シ/.test(n)
 if(handout||unclearSize||((school||/学校|園|道具箱|サイズ/.test(prior))&&photo&&!/完成写真|発送前/.test(n)))return reply('園や学校のお便りを見てもらえますか？')
 if(!/シューズ|上履|体操|巾着|ポケット|刺繍|名入|発送|納期|持チ手/.test(n)){
  if(/道具箱|ドウグバコ|ドウグ箱|道具バコ/.test(n))return reply('お道具箱は入りますか？')
  if(/A4|エーヨン/.test(n)&&/ファイル|入リ|入ル|ハイル|収マ|オサマ|入レ/.test(n)&&!/入レバ|サイズ変更|一緒|何冊|何枚|何個|複数|厚イ|小サ|ミニ|B4|A3/.test(n))return reply('A4ファイルは入りますか？')
  if(/長ク使|何年使|イツマデ使|何歳マデ使/.test(n)||/小学校|小学生|入学/.test(n)&&/使エ|ツカエ|使イ続|使ッテ|大キスギ|小サスギ/.test(n))return reply('小学校でも使えますか？')
  if(/年少|年中|幼稚園|保育園|入園/.test(n)&&/大キスギ|大キ過ギ|大キイ|使エ|ツカエ|小サスギ|サイズガイイ/.test(n)||/何歳カラ使/.test(n))return reply('年少さんには大きすぎませんか？')
 }
 if(/相談文|メッセージ.*作|問イ合ワセ文/.test(n)){say('はいっ！ 今の組み合わせで文章を作りましょう。');return compose('')}
 if(/相談(ダケ|ノミ|シタラ|スルダケ|シテモ|シタダケ)|マダ決マッテ|迷ッテ|決メキレナ|決メラレナ|買ワナクテモ/.test(n)&&!/納期|送料|変更|キャンセル|予約/.test(n)){
  say('まだ決まっていなくても大丈夫ですよ。相談しただけでは注文になりませんからね♪')
  btn('相談文を一緒に作る',()=>compose(''),actions,true)
  suggestion('注文のしかた')
  return
 }
 const group=animalGroup(n)
 if(!group&&/生キ物ヲ探|カタログニナイ|未掲載/.test(n)&&!archive.some(x=>n.includes(x))){pending=true;return say('お探しの生き物はなんですか？ 名前を入力してくださいね。')}
 if(/アリガト|助カリ/.test(n)){say('えへへ、お役に立てたらうれしいです♪ また呼んでくださいね。いかちゃん、どこにもイカないので！');return}
 if(/^(コンニチハ|オハヨウ|コンバンハ|イカチャン)$/.test(n)){say('はいっ、いかちゃんです！ 今日は何をお探しですか？');suggestion('生き物を探す');suggestion('注文のしかた');return}
 if(/体操(着|服)|体育着|ナップ[サザ]ック|巾着|着替エ袋/.test(n)||(/体操服/.test(prior)&&/サイズ|大キサ/.test(n)))return reply(/サイズ|大キサ|値段|料金/.test(n)?'体操服袋のサイズ変更':'体操服袋・ナップサック・巾着型')
 if(/特集|トクシュウ|(?:MINNE|ミンネ).*(掲載|紹介|載ッ|載セ)|^(掲載作品|掲載サレタ作品)/.test(n)&&!/送料|発送|納期|届|料金|値段|金額|サイズ|刺|洗|注文方法|買イ方/.test(n))return showFeatured()
 const ranking=/人気|ニンキ|ランキング|売レ筋|売レテ|売レタ|オ気ニ入リ数|オ気ニ入リ.*(多イ|上位|一番|1番)|ミンナ.*(選|エラ|ドレ|何)|^(オススメ|オ薦メ|オ勧メ|オススメノバッグ)(ハ|ハ何|ハナン|ハドレ|アリマス|教エテ|ヲ教エテ)?(デス)?(カ|ナ|ヨ)?$/.test(n)
 if(ranking&&!/送料|発送|納期|イツ|届|料金|値段|金額|サイズ|刺|洗|保存|削除|変更|女ノ子|オンナノコ|娘|シューズ|上履|上靴/.test(n))return showFavorites(n)
 if(/シューズ|上履|上靴/.test(n)&&!/(違|別|単品|ダケ|ノミ|名前|刺|割引|異|洗|修理|乾燥|汚|送料|発送|納期|届)/.test(n)){
 recordIka('刺しゅう・セット');say('シューズバッグのことですね。どちらをご希望ですか？');suggestion('単品で購入','シューズバッグだけ買いたい');suggestion('おそろいセット','おそろいの名入れ特典');suggestion('違う生き物を選ぶ','シューズは違う生き物でもいい？');return}
 if(/オソロイ|オ揃イ/.test(n)&&!/違|別|異/.test(n))return reply('おそろいの名入れ特典')
 if(/ファスナー|チャック|フラップ|マグネット|泡ノ|泡ヲ|泡ハ/.test(n)){
 recordIka('料金');say('ファスナーは＋1,000円、マグネットボタンは＋600円、フラップは＋1,300円です。泡の飾りは本体価格6,350円のバッグに＋2,000円で追加できますよ。')
 btn('オプションを見る',options,actions);return}
 const rule=rules.find(([pattern])=>pattern.test(n))
 if(rule)return reply(rule[1])
 const old=archive.find(x=>n.includes(x))
 if(old){recordIka('非掲載');say(old+'は、実は以前お作りしたことがあるんですよ！ 今も制作できるか、マキナツさんに聞いてみましょう。');btn('制作できるか相談する',()=>compose(old+'のレッスンバッグは今も制作できますか？','archive'),actions,true);return}
 const style=/カッコイイ|カッコイー|カッコ良イ|カッコヨイ/.test(n)?1:/可愛イ|カワイイ/.test(n)?2:0
 if(previousPair?.[0]==='昆虫'&&/^(長イ角|角|ツノ|大キナアゴ|アゴ)(ノ方|ノホウ|ガイイ)?$/.test(n))return proposePair(previousPair,n.includes('アゴ')?2:1)
 if(previousPair&&style&&/^(カッコイイ|カッコイー|カッコ良イ|カッコヨイ|可愛イ|カワイイ)(ノ|ホウ|方|系|ガ|デ|イイ|好キ|デス|オ願イシマス|見タイ|ヤツ|良イ|カナ|ヲ)*$/.test(n))return proposePair(previousPair,style)
 const interested=/(?:大?好キ|スキ|ハマッテ|夢中|オススメ)/.test(n)
 if((interested||style)&&!/嫌イ|苦手|好キジャナ|好キデハナ|値段|料金|価格|イクラ/.test(n)){
  const pair=pairIdeas.find(([,pattern])=>new RegExp('(?:^|ガ|ハ|ノ|ニ|イイ|ムケ|向ケ|、)(?:オ)?(?:'+pattern.source+')(?:ガ|好キ|大好キ|ダイスキ|スキ|ニ|ハ|ノ|デ|オススメ|$)').test(n))
  if(pair)return proposePair(pair,style)
 }
 if(/^(タコ|蛸|🐙)(?:ノ|ハ|ッテ|モ|ガ|バッグ|レッスンバッグ|アップリケ|柄|アリマス|アル|イル|イマス|カ|ナ|見タイ|探シテマス|好キ)*$/u.test(n)){
  recordIka('個別の生き物')
  say('タコの仲間なら、オレンジ色のメンダコがいますよ♪')
  btn('メンダコを見る',()=>gallery('メンダコ'),actions,true)
  return
 }
 if(group?.items.length)return showGroup(group)
 const found=appliques.map(a=>a.label.split('（')[0]).sort((a,b)=>b.length-a.length).find(x=>n.includes(normalize(x)))
 if((!found||found==='タイ')&&!/値段|金額|イクラ|価格|料金|以外|苦手|嫌イ/.test(n)&&/女[ノの]?子|女ノコ|オンナノコ|女子向ケ|女児|娘(ニ|用|向ケ|ガ|ノ)|ガーリー|カワイイ|可愛イ|ピンク(ノ)?(生地|バッグ|カバン)/.test(n))return suggestCute()
 if(found){recordIka('個別の生き物');say(found+'、見つけました！ 写真を見にイカない？');btn('カタログで見る',()=>{close();if(snap())$('backToCustom').click();appliqueSearch.value=found;renderGallery();appliqueSearch.scrollIntoView({block:'center'})},actions,true);return}
 if(/値段|金額|イクラ|価格|料金/.test(n)){recordIka('料金');say('今の組み合わせはこちらです。\n'+selected()+'\n合計の目安は'+$('priceTotal').textContent+'です。個別のご希望は別途ご相談ください。');btn('オプションを見る',options,actions);return}
 recordIka('未回答')
 const animalMiss=was||/生キ物|動物|モチーフ/.test(n)
 say((animalMiss?'この生き物の制作例は確認できませんでした。新しいモチーフの個別オーダーは、ただいまお休みしています。':'ごめんなさい。まだ研修不足でした💦')+' マキナツさんに聞いてみませんか？ ぼくが相談文をお作りします！')
 btn('相談文を作る',()=>compose(animalMiss?'「'+text+'」について、これまでに制作例はありますか？':text,animalMiss?'archive':''),actions,true)
 if(animalMiss)suggestion('ほかの生き物を探す','生き物を探す')
 btn('質問一覧を見る',home,actions)
}
$('ikForm').onsubmit=e=>{e.preventDefault();let q=input.value;if(!q.trim())return;input.value='';input.blur();ask(q)}

})
