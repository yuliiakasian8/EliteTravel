
const tours = [
{name:"Мальдіви", price:50000},
{name:"Дубай", price:40000},
{name:"Париж", price:45000},
{name:"Балі", price:48000},
{name:"Швейцарія", price:55000}
];

const container = document.getElementById("tours");

tours.forEach(t=>{
let div=document.createElement("div");
div.className="tour";
div.innerHTML=`<h3>${t.name}</h3><p>${t.price} грн</p><button onclick="openPopup(${t.price})">Забронювати</button>`;
container.appendChild(div);
});

let basePrice=0;

function openPopup(price){
basePrice=price;
document.getElementById("popup").classList.remove("hidden");
update();
}

function closePopup(){
document.getElementById("popup").classList.add("hidden");
}

document.querySelectorAll("select, #people").forEach(el=>{
el.addEventListener("change", update);
});

function update(){
let people=document.getElementById("people").value;
let food=+document.getElementById("food").value;
let hotel=+document.getElementById("hotel").value;
let transfer=+document.getElementById("transfer").value;

let total=(basePrice+food+hotel+transfer)*people;
document.getElementById("total").innerText=total;
}
