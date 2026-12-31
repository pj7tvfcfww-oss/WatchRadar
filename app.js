const brands = [
 ["Rolex","Suisse · manufacture"],["Omega","Suisse · manufacture"],["Seiko","Japon · manufacture"],["Grand Seiko","Japon · haute horlogerie"],["Cartier","France · joaillerie & horlogerie"],["Tudor","Suisse · manufacture"],["Longines","Suisse · manufacture"],["Jaeger-LeCoultre","Suisse · haute horlogerie"],["TAG Heuer","Suisse · sport & chronographe"],["IWC","Suisse · manufacture"],["Zenith","Suisse · chronographes"],["Audemars Piguet","Suisse · haute horlogerie"],["Patek Philippe","Suisse · haute horlogerie"],["Vacheron Constantin","Suisse · haute horlogerie"],["Citizen","Japon · manufacture"],["Hamilton","Suisse · heritage américain"]
];
const watches = [
 ["Speedmaster Moonwatch","Omega","Chronographe · collection Speedmaster"],
 ["Submariner","Rolex","Plongée · collection Oyster Perpetual"],
 ["Tank","Cartier","Montre rectangulaire · collection Tank"],
 ["Presage","Seiko","Classique · collection Presage"],
 ["Black Bay","Tudor","Sport · collection Black Bay"],
 ["Reverso","Jaeger-LeCoultre","Réversible · collection Reverso"],
 ["Carrera","TAG Heuer","Chronographe · collection Carrera"],
 ["Nautilus","Patek Philippe","Sport chic · collection Nautilus"]
];
let favorites = JSON.parse(localStorage.getItem("wr-favs") || "[]");
let current = "discover";
const content = document.querySelector("#content"), search = document.querySelector("#search");
function save(){localStorage.setItem("wr-favs",JSON.stringify(favorites));document.querySelector("#fav-count").textContent=favorites.length}
function card(name,desc,type){const key=name+"|"+type;const on=favorites.includes(key);return `<article class="item"><div class="item-top"><div><h3>${name}</h3><p>${desc}</p></div><button class="star" aria-label="${on?'Retirer':'Ajouter'} ${name} ${on?'des':'aux'} favoris" data-fav="${encodeURIComponent(key)}">${on?'★':'☆'}</button></div><span class="tag">${type}</span></article>`}
function render(){
 const q=search.value.trim().toLowerCase();let html="";
 if(current==="favorites"){
  const all=[...brands.map(x=>[x[0],x[1],"MARQUE"]),...watches.map(x=>[x[0],x[1]+" · "+x[2],"RÉFÉRENCE"])]
   .filter(x=>favorites.includes(x[0]+"|"+x[2]));
  html=all.length?`<h2 class="section-title">Ta sélection</h2><div class="cards">${all.map(x=>card(...x)).join("")}</div>`:`<div class="empty">Tu n’as pas encore de favoris. Appuie sur ☆ sur une marque ou une référence pour la retrouver ici.</div>`;
 } else if(current==="brands"){
  const list=brands.filter(x=>x.join(" ").toLowerCase().includes(q));
  html=`<h2 class="section-title">Marques suivies</h2><div class="cards">${list.map(x=>card(x[0],x[1],"MARQUE")).join("")||'<div class="empty">Aucun résultat.</div>'}</div>`;
 } else {
  const list=watches.filter(x=>x.join(" ").toLowerCase().includes(q));
  const b=brands.filter(x=>x.join(" ").toLowerCase().includes(q));
  html=`<h2 class="section-title">Références à explorer</h2><div class="cards">${list.map(x=>card(x[0],x[1]+" · "+x[2],"RÉFÉRENCE")).join("")||'<div class="empty">Aucune référence trouvée.</div>'}</div><h2 class="section-title">Marques</h2><div class="cards">${b.slice(0,8).map(x=>card(x[0],x[1],"MARQUE")).join("")||'<div class="empty">Aucune marque trouvée.</div>'}</div>`;
 }
 content.innerHTML=html;
 content.querySelectorAll("[data-fav]").forEach(btn=>btn.addEventListener("click",()=>{const key=decodeURIComponent(btn.dataset.fav);favorites=favorites.includes(key)?favorites.filter(x=>x!==key):[...favorites,key];save();render()}));
}
document.querySelectorAll(".tab").forEach(btn=>btn.addEventListener("click",()=>{current=btn.dataset.tab;document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===btn));render()}));
search.addEventListener("input",render);save();render();
if("serviceWorker" in navigator && location.protocol.startsWith("http")) navigator.serviceWorker.register("./sw.js").catch(()=>{});
