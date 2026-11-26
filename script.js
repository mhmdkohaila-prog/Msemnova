const MENU = [
  { id: 'sales', title: 'Les Msemen Salés', extra: ['Extra salé : Fromage / Œuf / Jambon / Khlii', 15], items: [
    ['Jambon & Fromage','Jambon de dinde, fromage fondant',38],
    ['Omelette & Fromage','Omelette, fromage, beurre',32],
    ['Omelette, Fromage & Jambon','Omelette, jambon, fromage',38],
    ['Caprese','Mozzarella, tomate, basilic, pesto',32],
    ['Poulet Fumé','Poulet fumé, fromage, salade',37],
    ['Thon Épicé','Thon, harissa, tomate, citron',27],
    ['Végétarien','Légumes grillés, fromage, pesto',28],
    ['Poulet Curry','Poulet, sauce curry, crème, oignon',43],
    ['Poulet BBQ','Poulet, sauce BBQ, oignon, cheddar',45],
    ['Chèvre & Épinards','Chèvre, épinards, miel, noix',40],
    ['Kefta & Fromage','Kefta, fromage, oignon caramélisé',45],
    ['Khlii & Œuf','Khlii, œuf, fromage fondant',56],
    ['Omelette & Saumon Fumé','Omelette, saumon fumé, fromage frais, aneth',62]]},
  { id: 'sucres', title: 'Les Msemen Sucrés', extra: ['Extra sucré : Chocolat / Nutella / Miel / Pistache', 15], items: [
    ['Dubaï Pistache','Crème pistache, kunafa, chocolat blanc',42],
    ['Amlou & Kunafa','Amlou, kunafa, miel, pistache',39],
    ['Lotus Biscoff','Crème lotus, biscuit lotus concassé',35],
    ['Oreo & Chocolat Blanc','Oreo, chocolat blanc',35],
    ['Fruits Rouges & Miel','Fruits rouges, miel, fromage frais',29],
    ['Nutella & Noisettes','Nutella, noisettes concassées',35],
    ['Pomme & Cannelle','Pomme, cannelle, miel, caramel',18],
    ['Choco Banane','Chocolat, banane, miel, beurre',24]]},
  { id: 'desserts', title: 'Les Desserts', items: [
    ['Msemen Glacé','Glace vanille, nutella, noisettes',29],
    ['Fondant au Chocolat','Chocolat noir, beurre, œuf',30]]},
  { id: 'boissons', title: 'Les Boissons', sub: [
    ['Café',[['Espresso',22],['Espresso Double',28],['Macchiato',28],['Cappuccino',32],['Latte',34],['Café au Lait',26],['Mocha',38],['Viennois',36],['Caramel / Toffee',38],['Affogato',40]]],
    ['Thé & Chocolat',[['Thé à la Menthe',24],['Thé Vert',24],['Thé Noir / Earl Grey',24],['Chocolat Chaud',32],['Chocolat Chaud Viennois',36]]],
    ['Jus Frais',[['Jus Orange',40],['Jus Banane',38],['Jus Pomme',39],['Jus Fraise',42],['Jus Mangue',45],['Jus Avocat',52]]],
    ['Smoothies & Milkshakes',[['Smoothie Mangue & Banane',46],['Smoothie Fruits Rouges',48],['Milkshake Vanille',48],['Milkshake Nutella',55],['Milkshake Oreo',55]]],
    ['Mojito',[['Mojito Classique',45],['Mojito Pomme',46],['Mojito Fraise',48],['Mojito Mangue',48],['Mojito Ananas',48],['Mojito Fruits Rouges',50],['Mojito Passion',50],['Mojito Blue Lagoon',50]]],
    ['Boissons Froides',[['Eau Minérale',20],['Soda',20],['Eau Gazeuse',20]]]]}
];
const BRUNCHS = [
  ['Brunch 1 – Khliî',99,'Msemen salé Khlii & Œuf + Msemen sucré Amlou & Kunafa + Café ou Jus d’Orange'],
  ['Brunch 2 – Classique',69,'Msemen salé Omelette & Fromage + Msemen sucré Choco Banane + Café ou Jus d’Orange'],
  ['Brunch 3 – Fromage',69,'Msemen salé Jambon de Dinde & Fromage + Msemen sucré Pomme & Cannelle + Café ou Jus d’Orange'],
  ['Brunch 4 – Premium',89,'Msemen salé Poulet Curry + Msemen sucré Dubaï Pistache + Café ou Jus d’Orange ou Soda']
];
const GALLERY = ['Salle de restauration','Terrasse','Atelier msemen','Nos msemen salés','Nos msemen sucrés','Boissons'];
const $ = s => document.querySelector(s);
const dh = n => n + ' DH';

// Menu
const filters = [['all','Tout'], ...MENU.map(m => [m.id, m.title.replace(/^Les /,'')])];
$('#filters').innerHTML = filters.map(([id,l],i) => `<button data-f="${id}" class="${i?'':'on'}">${l}</button>`).join('');
function renderMenu(f='all'){
  $('#menuList').innerHTML = MENU.filter(m => f==='all'||m.id===f).map(m => {
    const body = m.sub
      ? m.sub.map(([t,list]) => `<h4 style="font:500 1.2rem var(--sans);color:var(--gold);margin:22px 0 6px;letter-spacing:.1em;text-transform:uppercase">${t}</h4><div class="items">${list.map(([n,p])=>`<div class="item"><div class="row"><b>${n}</b><i></i><span>${dh(p)}</span></div></div>`).join('')}</div>`).join('')
      : `<div class="items">${m.items.map(([n,d,p])=>`<div class="item"><div class="row"><b>${n}</b><i></i><span>${dh(p)}</span></div><p>${d}</p></div>`).join('')}</div>`;
    const ex = m.extra ? `<div class="extra"><span>${m.extra[0]}</span><b>${dh(m.extra[1])}</b></div>` : '';
    return `<section class="group"><h3>${m.title}</h3>${body}${ex}</section>`;
  }).join('');
}
renderMenu();
$('#filters').addEventListener('click', e => {
  const b = e.target.closest('button'); if(!b) return;
  document.querySelectorAll('#filters button').forEach(x => x.classList.toggle('on', x===b));
  renderMenu(b.dataset.f);
});

// Formules, galerie
$('#brunchs').innerHTML = BRUNCHS.map(([t,p,d]) => `<article class="card reveal"><h3>${t}</h3><div class="price">${dh(p)}</div><p>${d}</p></article>`).join('');
$('#gallery').innerHTML = GALLERY.map((l,i) => `<div class="tile reveal">${l}<img src="images/galerie-${i+1}.jpg" alt="${l}" loading="lazy" onerror="this.remove()"></div>`).join('');

// Réservation (démonstration)
$('#pers').innerHTML = Array.from({length:12},(_,i)=>`<option value="${i+1}">${i+1} personne${i?'s':''}</option>`).join('');
const today = new Date(); today.setMinutes(today.getMinutes()-today.getTimezoneOffset());
$('#date').min = today.toISOString().slice(0,10);
$('#resaForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = e.target; let ok = true;
  ['nom','tel','date','heure'].forEach(n => { const v = f[n].value.trim(); const bad = !v || (n==='tel' && v.replace(/\D/g,'').length<9); f[n].classList.toggle('bad', bad); if(bad) ok = false; });
  if(!ok) return;
  const d = new Date(f.date.value).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'});
  $('#modalTxt').textContent = `Merci ${f.nom.value.trim()} ! Table pour ${f.pers.value} (${f.zone.value.toLowerCase()}) le ${d} à ${f.heure.value}.`;
  $('#modal').classList.add('open'); f.reset();
});
const close = () => $('#modal').classList.remove('open');
$('#closeModal').onclick = close;
$('#modal').addEventListener('click', e => { if(e.target.id==='modal') close(); });
document.addEventListener('keydown', e => e.key==='Escape' && close());

// Navigation et animations
const nav = $('#nav'), links = $('#links');
addEventListener('scroll', () => nav.classList.toggle('solid', scrollY>40), {passive:true});
$('#burger').onclick = () => links.classList.toggle('open');
links.addEventListener('click', () => links.classList.remove('open'));
const io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), {threshold:.12});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
