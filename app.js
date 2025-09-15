
const $ = q => document.querySelector(q);
const el = (t,c) => { const n=document.createElement(t); if(c) n.className=c; return n; };

const CATEGORIES = [
  {
    key:'drink', title:'DRINK OF CHOICE',
    items:[
      {name:'Iced Matcha', cap:'Shes unique like that',        val:3, img:'images/iced-matcha.png'},
      {name:'Masala Chai', cap:'Warm & spiced',      val:5, img:'images/masala-chai.png'},
      {name:'Americano',   cap:'Straight to the point', val:4, img:'images/americano.png'},
      {name:'Sparkling Water', cap:'When she wants to look cool',  val:2, img:'images/sparkling-water.png'},
      {name:'Sweet Lassi', cap:'Comfort sugar cloud',val:1, img:'images/sweet-lassi.png'},
    ]
  },
  {
    key:'top', title:'TOP OF CHOICE',
    items:[
      {name:'White Tee',        cap:'Uniform classic', val:4, img:'images/white-tee.png'},
      {name:'Black Turtleneck', cap:'Winter brain on', val:5, img:'images/black-turtleneck.png'},
      {name:'Oversized Shirt',  cap:'Effortless',      val:3, img:'images/oversized-shirt.png'},
      {name:'Hoodie',           cap:'Cozy mode',       val:2, img:'images/hoodie.png'},
      {name:'Blazer',           cap:'Put together',    val:1, img:'images/blazer.png'},
    ]
  },
  {
    key:'book', title:'BOOK OF CHOICE',
    items:[
      {name:'Invisible Cities',                 cap:'Poetic maps',        val:5, img:'images/invisible-cities.png'},
      {name:'Design of Everyday Things',        cap:'Curiosity × function', val:4, img:'images/doet.png'},
      {name:'Norwegian Wood',                   cap:'Existential crisis Pro Max',         val:3, img:'images/norwegian-wood.png'},
      {name:'Sapiens',                          cap:'Classic',   val:2, img:'images/sapiens.png'},
      {name:'Milk and Honey',                   cap:'Feels like a hug',      val:1, img:'images/milk-and-honey.png'},
    ]
  },
  {
    key:'movie', title:'COMFORT MOVIE OF CHOICE',
    items:[
      {name:'Pride & Prejudice (2005)', cap:'When shes feeling chronically single', val:5, img:'images/pride-prejudice.png'},
      {name:'Spirited Away',            cap:'Just pure warmth',     val:4, img:'images/spirited-away.png'},
      {name:'Before Sunrise',           cap:'Shes still waiting to experience this',   val:3, img:'images/before-sunrise.png'},
      {name:'La La Land',               cap:'Melancholy jazz',  val:2, img:'images/la-la-land.png'},
      {name:'10 Things I Hate About You', cap:'90s Classic',        val:1, img:'images/10-things.png'},
    ]
  },
  {
    key:'food', title:'COMFORT FOOD OF CHOICE',
    items:[
      {name:'Maggi',               cap:'2-minute nostalgia', val:5, img:'images/maggi.png'},
      {name:'Ramen',               cap:'When shes feeling low',      val:4, img:'images/ramen.png'},
      {name:'Momos',               cap:'Stomach destroyer',   val:3, img:'images/momos.png'},
      {name:'Pizza Margherita',    cap:'Classic hangover preventor',        val:2, img:'images/pizza.png'},
      {name:'Paratha + Achar',     cap:'Home',         val:1, img:'images/paratha.png'},
    ]
  }
];


const picks = {};          
let runningNumber = 41;    


document.addEventListener('DOMContentLoaded', () => {
  $('#startBtn').addEventListener('click', start);
  $('#proceedBtn').addEventListener('click', proceed);
  $('#againBtn').addEventListener('click', resetAll);
});

function start(){
  toggle('intro', false);
  toggle('shop', true);
  buildRows();
  updateCart();
}

function toggle(id, on){
  const s = document.getElementById(id);
  s.classList[on ? 'add' : 'remove']('active');
}


function buildRows(){
  const wrap = $('#rows');
  wrap.innerHTML = '';

  CATEGORIES.forEach(cat => {
    const title = el('div','cat-title'); title.textContent = cat.title;
    const row = el('div','row');

    cat.items.forEach((it, idx) => {
      const cell = el('div','cell');
      cell.dataset.cat = cat.key;
      cell.dataset.idx = idx;

      const noText = `No.${String(runningNumber++).padStart(3,'0')}`;

      const no   = el('div','no');    no.textContent = noText;

     
      const fig  = el('div','figure');
      if (it.img) {
        const image = document.createElement('img');
        image.src = it.img;
        image.alt = it.name;
        fig.append(image);
      } else {
        fig.textContent = 'image';
      }

      const name = el('div','name');    name.textContent = it.name;
      const cap  = el('div','caption'); cap.textContent  = it.cap;

      const btn = el('button','select'); 
      btn.textContent = 'add';
      btn.addEventListener('click', () => choose(cat.key, idx));

      cell.append(no, fig, name, cap, btn);
      row.append(cell);
    });

    wrap.append(title, row);
  });
}


function choose(catKey, idx){
  const cat = CATEGORIES.find(c=>c.key===catKey);
  const choice = cat.items[idx];
  picks[catKey] = choice;

// indicating selection-
  document.querySelectorAll(`.cell[data-cat="${catKey}"]`).forEach(c=>c.classList.remove('selected'));
  const cell = document.querySelector(`.cell[data-cat="${catKey}"][data-idx="${idx}"]`);
  if (cell) cell.classList.add('selected');

  updateCart();
}

function updateCart(){
  const count = Object.keys(picks).length;
  $('#pickedCount').textContent = String(count);
  const proceed = $('#proceedBtn');
  const ready = count === CATEGORIES.length;
  proceed.disabled = !ready;
  proceed.classList.toggle('ghost', !ready);
}

// score to get reciept 
function proceed(){
  if (Object.keys(picks).length !== CATEGORIES.length) return;

  const total = Object.values(picks).reduce((a,b)=>a + (b.val||0), 0);

  let vibe = '';
  if (total >= 22)      vibe = 'Rhea probably had a mental breakdown and this is the solution.';
  else if (total >= 18) vibe = 'Rhea is thriving';
  else if (total >= 14) vibe = 'Rhea is chilling';
  else if (total >= 10) vibe = 'Rhea is probably not feeling the best';
  else                  vibe = 'Wow you really dont know Rhea at all.....';

  // Build receipt
  const box = $('#receiptBox');
  box.innerHTML = '';

  const head = el('div','r-head');
  head.innerHTML = `<div><b>INVENTORY OF RHEA</b></div><div>${new Date().toLocaleDateString()}</div>`;

  const table = el('div','r-table');
  CATEGORIES.forEach(cat=>{
    const p = picks[cat.key];
    const line = el('div','r-line');
    line.innerHTML = `<div>${cat.title}</div><div>${p.name} — ${p.val}</div>`;
    table.append(line);
  });

  const totalLine = el('div','r-line');
  totalLine.style.fontWeight = '700';
  totalLine.innerHTML = `<div>TOTAL</div><div>${total}</div>`;

  const result = el('div','center');
  result.innerHTML = `<div style="margin-top:8px"><b>result:</b> ${vibe}</div>
                      <div style="color:#666; font-size:12px; margin-top:6px">
                        no returns on identity • thank you
                      </div>`;

  box.append(head, table, totalLine, result);

  toggle('shop', false);
  toggle('receipt', true);
}

// toggle to reset 
function resetAll(){
  for (const k in picks) delete picks[k];
  runningNumber = 41;
  toggle('receipt', false);
  toggle('intro', true);
}
