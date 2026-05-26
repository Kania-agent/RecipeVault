const recipes=[
{name:"Nasi Goreng",cat:"Indonesian",time:"20 min",rating:4.8,emoji:"🍚",diff:"Easy"},
{name:"Pasta Carbonara",cat:"Italian",time:"30 min",rating:4.6,emoji:"🍝",diff:"Medium"},
{name:"Chicken Katsu",cat:"Japanese",time:"45 min",rating:4.7,emoji:"🍗",diff:"Medium"},
{name:"Beef Rendang",cat:"Indonesian",time:"120 min",rating:4.9,emoji:"🥩",diff:"Hard"},
{name:"Tom Yum Soup",cat:"Thai",time:"25 min",rating:4.5,emoji:"🍜",diff:"Easy"},
{name:"Tacos al Pastor",cat:"Mexican",time:"35 min",rating:4.4,emoji:"🌮",diff:"Medium"},
{name:"Sushi Roll",cat:"Japanese",time:"40 min",rating:4.8,emoji:"🍣",diff:"Hard"},
{name:"Pad Thai",cat:"Thai",time:"20 min",rating:4.6,emoji:"🥘",diff:"Easy"},
{name:"Pizza Margherita",cat:"Italian",time:"30 min",rating:4.7,emoji:"🍕",diff:"Medium"}
];
const cats=["All","Indonesian","Italian","Japanese","Thai","Mexican"];
let active="All";
const tabs=document.getElementById("catTabs");
function renderTabs(){tabs.innerHTML=cats.map(c=>`<button class="btn-sm${c===active?" active":""}" onclick="filterCat('${c}')" style="${c===active?"background:var(--accent);color:#000;border-color:var(--accent)":""}">${c}</button>`).join("")}
function filterCat(c){active=c;render();renderTabs()}
renderTabs();
const grid=document.getElementById("recipeGrid");
function render(){const f=active==="All"?recipes:recipes.filter(r=>r.cat===active);
grid.innerHTML=f.map(r=>`<div class="item-card"><div style="font-size:2.5rem;text-align:center;padding:12px">${r.emoji}</div><strong>${r.name}</strong><div style="display:flex;justify-content:space-between;margin-top:8px;font-size:.8rem;color:var(--muted)"><span>⏱ ${r.time}</span><span>⭐ ${r.rating}</span></div><span class="tag" style="background:rgba(239,68,68,.15);color:#ef4444;margin-top:8px">${r.diff}</span></div>`).join("")}
render();
