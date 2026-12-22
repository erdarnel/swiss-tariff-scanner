{
const LV={free:{t:"No duty",c:"var(--free)",n:1,d:"0 CHF per 100 kg"},low:{t:"Low duty",c:"var(--low)",n:2,d:"under about 15 CHF per 100 kg"},mod:{t:"Moderate duty",c:"var(--mod)",n:3,d:"about 20 to 60 CHF per 100 kg"},high:{t:"High duty",c:"var(--high)",n:4,d:"over 60, or blocked by a quota"},uns:{t:"Check Tares",c:"var(--uns)",n:0,d:"not in the app’s list yet"}};
// [id, name, group, duty text, level, season [m1,d1,m2,d2] when the low rate applies (else high), note]
const ITEMS=[
["salmon","Salmon, fresh or frozen","Fish and seafood","0","free"],
["tuna","Tuna, fresh or frozen","Fish and seafood","0","free"],
["cod","Cod","Fish and seafood","0","free"],
["seafish","Sea-fish fillets","Fish and seafood","0","free"],
["shrimp","Shrimp and prawns","Fish and seafood","0","free"],
["trout","Trout fillets","Fish and seafood","15","low"],
["greencoffee","Green (unroasted) coffee beans","Coffee, tea and cocoa","0","free"],
["roastcoffee","Roasted coffee","Coffee, tea and cocoa","63","high"],
["tea","Green and black tea","Coffee, tea and cocoa","0","free"],
["cocoa","Cocoa beans","Coffee, tea and cocoa","0 or near 0","free"],
["pepper","Whole pepper","Spices","0","free"],
["nutmeg","Whole nutmeg, mace, cardamom","Spices","0","free"],
["cinnamon","Cinnamon sticks","Spices","0","free"],
["cumin","Cumin, caraway","Spices","0.40","low"],
["anise","Anise, coriander, fennel seed","Spices","2.50","low"],
["ginger","Ginger","Spices","3.75","low"],
["turmeric","Turmeric","Spices","5","low"],
["saffron","Saffron","Spices","68","high"],
["groundspice","Ground spices and spice mixes","Spices","more than whole spices","mod",null,"Whole spices are cheaper to import. Exact rate not confirmed."],
["lemons","Lemons and limes","Fruit","0","free"],
["figs","Fresh figs","Fruit","0","free"],
["mango","Mangoes and guavas","Fruit","1","low"],
["avocado","Avocados","Fruit","1.60","low"],
["grapefruit","Grapefruit","Fruit","2","low"],
["pineapple","Pineapples, dates, dried figs","Fruit","4","low"],
["oranges","Oranges and mandarins","Fruit","7","low"],
["bananas","Bananas","Fruit","14","low",null,"Still under 15 cents a kilo."],
["swissfruit","Apples, pears, berries, stone fruit","Fruit","high in the Swiss season","high",null,"Protected while Swiss fruit is being harvested."],
["almonds","Almonds","Nuts","0","free"],
["coconut","Coconuts","Nuts","2","low"],
["walnuts","Walnuts","Nuts","3","low"],
["hazelnuts","Hazelnuts","Nuts","10","low"],
["brownrice","Rice, brown or paddy","Grains","0","free"],
["whiterice","Rice, white or broken","Grains","0.75","low"],
["quinoa","Quinoa","Grains","15 in quota, 39 above","low",null,"Most imports come in under the quota at 15 CHF per 100 kg."],
["pastadurum","Dried pasta, durum wheat only","Pasta","14.60 (1.60 from the EU)","low"],
["pasta","Other dried pasta (soft wheat, egg)","Pasta","23.95 (10.50 from the EU)","mod"],
["lentils","Dried lentils","Pulses","0","free",null,"Swiss lentils get a subsidy per hectare instead of a tariff."],
["chickpeas","Dried chickpeas","Pulses","0 whole, 4 split","free"],
["beans","Dried beans (kidney, white, black)","Pulses","0","free"],
["peas","Dried peas","Pulses","0.85 (0 from the EU in quota)","low"],
["flour","Flour, oat flakes, cereal meal","Grains","65","high"],
["sugar","White and cane sugar","Sugar and syrups","0","free",null,"Only a small levy for the national reserve stock."],
["maple","Maple syrup","Sugar and syrups","0 from Canada","free",null,"Duty-free under the Canada trade deal. From elsewhere the rate is not confirmed."],
["honey","Honey","Sugar and syrups","38","mod",null,"Duty-free from the poorest countries, such as Ethiopia or Tanzania."],
["syrups","Glucose, agave and other syrups","Sugar and syrups","not confirmed","uns"],
["garlic","Garlic","Vegetables","0","free"],
["asparagus","Green asparagus","Vegetables","0","free",[6,16,4,30]],
["chili","Chili peppers","Vegetables","0","free"],
["tomatoes","Tomatoes (all kinds)","Vegetables","5","low",[10,21,4,30]],
["sweetpep","Sweet peppers","Vegetables","6","low",[11,1,3,31]],
["iceberg","Iceberg and batavia lettuce","Vegetables","7","low",[1,1,2,29]],
["lettuce","Head, cos and lollo lettuce","Vegetables","10","low",[12,15,2,29]],
["lambs","Lamb’s lettuce","Vegetables","10","low",[7,1,7,31],"Mostly held to the import quota."],
["cucumbers","Cucumbers","Vegetables","10","low",[10,21,4,14]],
["cauli","Cauliflower and broccoli","Vegetables","7","low",[12,1,4,30]],
["brussels","Brussels sprouts","Vegetables","10","low",[2,1,8,31]],
["witloof","Witloof chicory (endive)","Vegetables","7","low",[5,21,9,30]],
["mushrooms","Mushrooms","Vegetables","8.50","low"],
["gherkins","Gherkins","Vegetables","8.50","low"],
["cannedcorn","Canned sweet corn","Vegetables","3","low"],
["otherveg","Courgettes, aubergines, spinach, celery, carrots, onions, leeks","Vegetables","low off-season","low",[11,1,4,30],"Cheap in winter and spring, held to the quota in summer. Exact windows vary by vegetable."],
["frozenveg","Frozen vegetables","Vegetables","47 to 55","high"],
["frozencorn","Frozen sweet corn","Vegetables","12.50","low"],
["potatoes","Fresh potatoes","Potatoes","6 in quota, 64 outside","high",null,"Imports open mainly when the Swiss harvest runs short."],
["fries","Frozen potatoes and fries","Potatoes","55","high"],
["potflakes","Potato flour and flakes","Potatoes","76.50","high"],
["crisps","Crisps (chips)","Potatoes","70 in quota, 785 above","high",null,"Retail packs of 5 kg or less. The quota is small, so most crisps pay a lot."],
["oliveoil","Olive oil, glass bottle of 2 L or less","Olive oil","60.60 from the EU","mod",null,"About 60 cents a kilo. From outside the EU it costs more, except Tunisia and Albania."],
["oliveoilbig","Olive oil in cans or larger containers","Olive oil","86.70 from the EU","high"],
["beef","Beef and veal","High duty","69 to 159 in quota","high",null,"Much more above the quota."],
["cheese","Cheese (mozzarella, fresh, grated and most others)","High duty","264 to 408","high",null,"Cheese from the EU and the UK comes in duty-free."],
["bluecheese","Blue cheese (Gorgonzola, Roquefort)","High duty","21","mod"],
["eggs","Eggs","High duty","50 in quota","high"],
["dairy","Butter, cream and milk","High duty","high","high"],
["cookingoil","Cooking oils and fats (not olive)","High duty","about 52% on average","high"]
];
const BY=Object.fromEntries(ITEMS.map(i=>[i[0],i]));
// Swiss tariff numbers checked in Tares on 22 Dec 2026
const CODE={quinoa:"1008.5021 / .5029",pastadurum:"1902.1910",pasta:"1902.1990",lentils:"0713.4019",chickpeas:"0713.2019 / .2099",beans:"0713.3319",peas:"0713.1019",crisps:"2005.2022 / .2029"};
// Tariff heading for foods not on the list, so the card can say where to look instead of "not sure"
const HEAD=[[/chocolate|cocoa/,"1806","Chocolate and cocoa products"],[/biscuit|cookie|cracker|wafer/,"1905","Biscuits and bakery products"],[/bread|cake|pastr/,"1905","Bread and bakery products"],[/breakfast-cereal|muesli|granola|cornflake/,"1904","Breakfast cereals and muesli"],[/confectioner|candies|candy|sweets/,"1704","Sugar confectionery"],[/ice-cream|frozen-dessert/,"2105","Ice cream"],[/jam|marmalade|fruit-spread/,"2007","Jams and fruit spreads"],[/juice|nectar/,"2009","Fruit and vegetable juices"],[/soda|soft-drink|beverage|drink/,"2202","Soft drinks"],[/soup|broth|bouillon/,"2104","Soups and stocks"],[/sauce|ketchup|mayonnaise|mustard|condiment/,"2103","Sauces and condiments"],[/yogurt|yoghurt/,"0403","Yogurt"],[/ready-meal|meals|pizza|sandwich/,"2106","Prepared meals and food preparations"],[/spread|nut-butter|peanut-butter/,"2008","Nut butters and spreads"],[/syrup/,"1702","Syrups and other sugars"],[/tea/,"0902","Tea"],[/meat|sausage|\bhams?\b/,"1601","Sausages and meat products"]];
const TARES="https://xtares.admin.ch/tares/login/loginFormFiller.do?l=en";
const headFor=tags=>{for(const t of [...(tags||[])].reverse())for(const h of HEAD)if(h[0].test(t))return h;return null};
const LDCS=["angola","benin","burkina faso","burundi","central african republic","chad","comoros","congo","democratic republic of the congo","dr congo","djibouti","eritrea","ethiopia","gambia","guinea","guinea-bissau","lesotho","liberia","madagascar","malawi","mali","mauritania","mozambique","niger","rwanda","senegal","sierra leone","somalia","south sudan","sudan","tanzania","togo","uganda","zambia","afghanistan","bangladesh","cambodia","laos","myanmar","nepal","timor-leste","east timor","yemen","haiti","kiribati","solomon islands","tuvalu"];
const EU=["austria","belgium","bulgaria","croatia","cyprus","czechia","czech republic","denmark","estonia","finland","france","germany","greece","hungary","ireland","italy","latvia","lithuania","luxembourg","malta","netherlands","poland","portugal","romania","slovakia","slovenia","spain","sweden","eu","european union"];
// ImageNet class index -> list item, for photos of the food itself
const SEEN={950:"oranges",951:"lemons",952:"figs",953:"pineapple",954:"bananas",948:"swissfruit",949:"swissfruit",937:"cauli",938:"cauli",939:"otherveg",940:"otherveg",941:"otherveg",942:"otherveg",943:"cucumbers",944:"otherveg",946:"otherveg",936:"otherveg",945:"sweetpep",947:"mushrooms",991:"mushrooms",992:"mushrooms",996:"mushrooms",997:"mushrooms",935:"potatoes",391:"salmon",390:"seafish",394:"seafish",118:"shrimp",119:"shrimp",121:"shrimp",122:"shrimp",123:"shrimp",124:"shrimp",987:"otherveg",998:"otherveg",599:"honey"};
const NAMES={950:"Orange",951:"Lemon",952:"Fig",953:"Pineapple",954:"Banana",948:"Apple",949:"Strawberries",937:"Broccoli",938:"Cauliflower",939:"Courgette",940:"Squash",941:"Squash",942:"Butternut squash",943:"Cucumber",944:"Artichoke",946:"Cardoon",936:"Cabbage",945:"Sweet pepper",947:"Mushroom",991:"Mushroom",992:"Mushroom",996:"Mushroom",997:"Mushroom",935:"Potato",391:"Salmon",390:"Eel",394:"Sturgeon",118:"Crab",119:"Crab",121:"King crab",122:"Lobster",123:"Lobster",124:"Crayfish",987:"Corn",998:"Corn",599:"Honeycomb"};
// Open Food Facts category tags -> list item (first rule that matches wins)
const RULES=[
[/sauce|ketchup|juice|nectar|chocolate|biscuit|cookie|cake|ready-meal|meals|beverage|drink|soup|jam|spread|confectioner|candies|pastr|pizza|sandwich|yogurt|dessert/,null],
[/green-coffee/,"greencoffee"],[/coffee/,"roastcoffee"],[/teas\b|-tea|tea-/,"tea"],[/cocoa-bean/,"cocoa"],
[/salmon/,"salmon"],[/tuna/,"tuna"],[/\bcod/,"cod"],[/shrimp|prawn|crustacean/,"shrimp"],[/trout/,"trout"],[/fish|seafood/,"seafish"],
[/saffron/,"saffron"],[/black-pepper|white-pepper|peppercorn/,"pepper"],[/cinnamon/,"cinnamon"],[/nutmeg|cardamom|mace/,"nutmeg"],[/cumin|caraway/,"cumin"],[/coriander|anise|fennel/,"anise"],[/ginger/,"ginger"],[/turmeric/,"turmeric"],[/spice|herb/,"groundspice"],
[/lemon|lime/,"lemons"],[/\bfigs?\b|-figs/,"figs"],[/mango|guava/,"mango"],[/avocado/,"avocado"],[/grapefruit/,"grapefruit"],[/pineapple|dates/,"pineapple"],[/orange|mandarin|clementine/,"oranges"],[/banana/,"bananas"],[/apple|pear|berr|cherr|apricot|peach|plum|grape/,"swissfruit"],
[/almond/,"almonds"],[/coconut/,"coconut"],[/walnut/,"walnuts"],[/hazelnut/,"hazelnuts"],
[/brown-rice|paddy/,"brownrice"],[/rice/,"whiterice"],[/quinoa/,"quinoa"],[/lentil/,"lentils"],[/chickpea|garbanzo/,"chickpeas"],[/dried-pea|split-pea/,"peas"],[/dried-bean|kidney-bean|white-bean|black-bean|haricot/,"beans"],[/durum/,"pastadurum"],[/pasta|spaghetti|macaroni|noodle|penne|fusilli/,"pasta"],[/flour|oat|cereal|muesli|semolina/,"flour"],
[/maple/,"maple"],[/honey/,"honey"],[/syrup/,"syrups"],[/sugar/,"sugar"],
[/frozen-sweet-corn/,"frozencorn"],[/frozen.*vegetable|frozen-spinach|frozen-peas/,"frozenveg"],[/sweet-corn|corn/,"cannedcorn"],
[/crisps|potato-chips/,"crisps"],[/fries|frozen-potato/,"fries"],[/potato-flake|mashed/,"potflakes"],[/potato/,"potatoes"],
[/garlic/,"garlic"],[/asparagus/,"asparagus"],[/chili|chilli/,"chili"],[/tomato/,"tomatoes"],[/bell-pepper|sweet-pepper|peppers/,"sweetpep"],[/iceberg|batavia/,"iceberg"],[/lamb-s-lettuce|corn-salad|mache/,"lambs"],[/lettuce|salad/,"lettuce"],[/gherkin|pickle|cornichon/,"gherkins"],[/cucumber/,"cucumbers"],[/cauliflower|broccoli/,"cauli"],[/brussels/,"brussels"],[/chicory|endive|witloof/,"witloof"],[/mushroom/,"mushrooms"],[/vegetable|courgette|zucchini|aubergine|eggplant|spinach|celery|carrot|onion|leek/,"otherveg"],
[/olive-oil/,"oliveoil"],[/oil|fat|margarine/,"cookingoil"],
[/beef|veal/,"beef"],[/blue-cheese|gorgonzola|roquefort/,"bluecheese"],[/cheese/,"cheese"],[/egg/,"eggs"],[/butter|cream|milk|dairy/,"dairy"]];
const $=i=>document.getElementById(i);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const inSeason=(s,d)=>{const v=(d.getMonth()+1)*100+d.getDate(),a=s[0]*100+s[1],b=s[2]*100+s[3];return a<=b?v>=a&&v<=b:v>=a||v<=b};
const MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const win=s=>`${s[1]} ${MON[s[0]-1]} to ${s[3]} ${MON[s[2]-1]}`;

function judge(r){
  const it=r.item_id&&BY[r.item_id];const o=(r.origin||"").toLowerCase().trim();
  let lv=it?it[4]:(LV[r.guess_level]?r.guess_level:"uns"),duty=it?it[3]:"not on the list",notes=[];
  if(it&&it[6])notes.push(it[6]);
  if(it&&it[5]){const ok=inSeason(it[5],new Date());notes.unshift(`Cheap to import ${win(it[5])}. `+(ok?"That’s now.":"Right now the Swiss season quota applies, so expect a high duty."));if(!ok)lv="high"}
  if(o&&LDCS.some(c=>o===c||o.includes(c))){lv="free";duty="0 from "+r.origin;notes.unshift(`${r.origin} is one of the least developed countries, so its food enters Switzerland duty-free (with a proof of origin).`)}
  else if(o&&it&&it[0]==="cheese"&&(EU.includes(o)||o.includes("united kingdom")||o==="uk")){lv="free";duty="0 from "+r.origin;notes.unshift("EU and UK cheese trades duty-free.")}
  else if(it&&/oliveoil/.test(it[0])&&(o.includes("tunisia")||o.includes("albania"))){notes.unshift(`${r.origin} gets a lower olive oil rate under its trade deal.`);lv="low"}
  return {lv,duty,notes,it};
}
function card(r){
  const j=judge(r),L=LV[j.lv];
  const meter=[1,2,3,4].map(n=>`<span class="${n<=L.n?"on":""}"></span>`).join("");
  return `<div class="card"><div class="band" style="background:${L.c}"><small>${esc(r.product||"This product")}</small><strong>${L.t}</strong><small>${esc(L.d)}</small>${L.n?`<div class="meter">${meter}</div>`:""}</div>
  <div class="body">
  <div class="row"><span>Matched to</span><b>${esc(j.it?j.it[1]:"No close match")}</b></div>
  <div class="row"><span>Duty, CHF per 100 kg</span><b>${esc(j.duty)}</b></div>
  ${j.it&&CODE[j.it[0]]?`<div class="row"><span>Swiss tariff no.</span><b>${esc(CODE[j.it[0]])}</b></div>`:""}
  ${!j.it&&r.head?`<div class="row"><span>Tariff heading</span><b>${esc(r.head[1]+" – "+r.head[2])}</b></div>`:""}
  ${r.origin?`<div class="row"><span>Origin</span><b>${esc(r.origin)}</b></div>`:""}
  ${r.barcode?`<div class="row"><span>Barcode</span><b>${esc(r.barcode)}</b></div>`:""}
  ${j.notes.map(n=>`<p>${esc(n)}</p>`).join("")}
  ${r.why?`<p class="note">${esc(r.why)}</p>`:""}
  ${!j.it?`<p>Open Tares, the official Swiss customs tariff, tap Enter, then search ${r.head?`tariff number <b>${esc(r.head[1])}</b>`:`the product by name`} to see the exact duty.</p><a class="alt btn" href="${TARES}" target="_blank" rel="noopener">Look it up in Tares</a>`:""}
  <button class="alt" data-fix>Not right? Pick the food</button></div></div>`;
}

let hist=[];try{hist=JSON.parse(localStorage.getItem("tscan.hist")||"[]")}catch{}
function drawHist(){
  $("hist").innerHTML=hist.length?hist.map((r,i)=>{const L=LV[judge(r).lv];return `<li><button data-i="${i}"><span>${esc(r.product)}</span><span class="dot" style="background:${L.c}">${L.t}</span></button></li>`}).join(""):'<li class="note">Nothing yet.</li>';
}
function show(r,keep=true){
  $("result").innerHTML=card(r);$("result").hidden=false;
  if(keep){hist=[r,...hist.filter(h=>h.product!==r.product)].slice(0,20);try{localStorage.setItem("tscan.hist",JSON.stringify(hist))}catch{}drawHist()}
  $("result").scrollIntoView({behavior:"smooth",block:"start"});
}
$("legend").innerHTML=["free","low","mod","high"].map(k=>`<div><span class="dot" style="background:${LV[k].c}">${LV[k].t}</span>${esc(LV[k].d)}</div>`).join("");
drawHist();
$("hist").addEventListener("click",e=>{const b=e.target.closest("button");if(b)show(hist[+b.dataset.i],false)});

// ---- pick list (manual search, works offline) ----
function drawPick(){
  const q=$("q").value.trim().toLowerCase();
  const list=ITEMS.filter(i=>!q||(i[1]+" "+i[2]).toLowerCase().includes(q));
  $("picks").innerHTML=list.map(i=>{const L=LV[judge({item_id:i[0]}).lv];return `<li><button data-id="${i[0]}"><span>${esc(i[1])}<small>${esc(i[2])}</small></span><span class="dot" style="background:${L.c}">${L.t}</span></button></li>`}).join("")||'<li class="note">No match. Try another word.</li>';
}
$("q").addEventListener("input",drawPick);
$("picks").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const it=BY[b.dataset.id];show({product:it[1],item_id:it[0],origin:$("origin").value.trim()||null})});
$("result").addEventListener("click",e=>{if(e.target.closest("[data-fix]")){$("q").focus();$("pickbox").scrollIntoView({behavior:"smooth"})}});
drawPick();

// ---- camera ----
const video=$("video"),status=t=>$("status").textContent=t;
let stream=null,detector=null,scanning=false,lastCode=null,model=null,modelP=null;
async function startCam(){
  if(!navigator.mediaDevices?.getUserMedia){status("This browser can’t open the camera. Use Chrome on Android.");return}
  try{
    stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720}},audio:false});
    video.srcObject=stream;await video.play();$("cam").classList.add("live");$("start").hidden=true;$("shoot").disabled=false;
    status("Point at the food or its barcode, then tap the shutter. Barcodes are read automatically.");
    if("BarcodeDetector"in window){try{detector=new BarcodeDetector({formats:["ean_13","ean_8","upc_a","upc_e"]});scanning=true;scanLoop()}catch{}}
    loadModel();
  }catch(e){status(e?.name==="NotAllowedError"?"Camera access was refused. Allow the camera for this site in Chrome’s settings, then reload.":"Couldn’t open the camera. Close other apps that use it and try again.")}
}
function stopCam(){scanning=false;stream?.getTracks().forEach(t=>t.stop());stream=null;video.srcObject=null;$("cam").classList.remove("live");$("start").hidden=false;$("shoot").disabled=true}
document.addEventListener("visibilitychange",()=>{if(document.hidden&&stream)stopCam()});
async function scanLoop(){
  while(scanning&&stream){
    try{const d=await detector.detect(video);const c=d[0]?.rawValue;if(c&&c!==lastCode){lastCode=c;navigator.vibrate?.(60);lookupCode(c)}}catch{}
    await new Promise(r=>setTimeout(r,350));
  }
}
function loadModel(){
  if(!modelP)modelP=tf.loadGraphModel("model/model.json").then(m=>model=m).catch(()=>{modelP=null;return null});
  return modelP;
}
async function shoot(){
  if(!stream)return;
  $("cam").classList.add("flash");setTimeout(()=>$("cam").classList.remove("flash"),180);
  const c=document.createElement("canvas"),s=Math.min(video.videoWidth,video.videoHeight);
  c.width=c.height=224;c.getContext("2d").drawImage(video,(video.videoWidth-s)/2,(video.videoHeight-s)/2,s,s,0,0,224,224);
  if(detector){try{const d=await detector.detect(c);if(d[0]){lookupCode(d[0].rawValue);c.width=0;return}}catch{}}
  if(!model){status("Loading the food recogniser (first time only)…");await loadModel()}
  if(!model){status("The food recogniser couldn’t load. Check your connection, or pick the food from the list below.");return}
  status("Recognising…");
  const x=tf.tidy(()=>tf.browser.fromPixels(c).toFloat().div(255).expandDims());c.width=0;
  const out=model.predict(x),pt=tf.softmax(out),all=await pt.data();x.dispose();out.dispose();pt.dispose();
  const probs=all.slice(1); // first output is "background"
  const idx=[...probs.keys()].sort((a,b)=>probs[b]-probs[a]).slice(0,5);
  const hit=idx.find(i=>SEEN[i]&&probs[i]>0.08);
  const origin=$("origin").value.trim()||null;
  if(hit!==undefined){show({product:NAMES[hit],item_id:SEEN[hit],origin,why:`Recognised as ${NAMES[hit].toLowerCase()} (${Math.round(probs[hit]*100)}% sure).`});status("Done. Aim at the next item.")}
  else status("I didn’t recognise that as a food on the list. Get closer so the food fills the square, try the barcode, or pick it below.");
}
async function lookupCode(code){
  status(`Barcode ${code}: looking it up…`);
  const origin=$("origin").value.trim()||null;
  try{
    const res=await fetch(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(code)}.json?fields=product_name,product_name_en,brands,categories_tags,origins_tags,origins`);
    const j=await res.json();
    if(j.status!==1||!j.product){show({product:`Barcode ${code}`,barcode:code,item_id:null,guess_level:"uns",origin,why:"This barcode isn’t in Open Food Facts. Pick the food from the list below."});status("Barcode not found in the database.");return}
    const p=j.product,tl=p.categories_tags||[],tags=tl.join(" ");
    let item=null;find:for(const t of [...tl].reverse())for(const [re,id] of RULES)if(re.test(t)){item=id;break find}
    const og=(p.origins_tags||[]).map(t=>t.replace(/^[a-z]{2}:/,"").replace(/-/g," ")).filter(t=>!/unknown|other/.test(t));
    const org=origin||(og[0]?og[0].replace(/\b\w/g,m=>m.toUpperCase()):null);
    const name=[p.product_name_en||p.product_name,p.brands?.split(",")[0]].filter(Boolean).join(", ")||`Barcode ${code}`;
    const head=item?null:headFor(tl);
    show({product:name,barcode:code,item_id:item,head,guess_level:item?null:"uns",origin:org,why:item?"Matched from the product’s category in Open Food Facts.":head?"Not in the app’s list yet, so here is where it sits in the Swiss tariff. Processed foods with dairy, meat, flour or sugar usually pay moderate to high duty.":tags?"Not in the app’s list yet. Search Tares by the product name.":"Open Food Facts has no category for this product. Pick the food below or search Tares by name."});
    status("Done. Aim at the next item.");
  }catch{status("Couldn’t reach the product database. Check your connection, or pick the food below.")}
}
$("start").addEventListener("click",startCam);
$("shoot").addEventListener("click",shoot);
if("serviceWorker"in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
startCam();
}
