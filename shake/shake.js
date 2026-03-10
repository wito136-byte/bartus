document.addEventListener("DOMContentLoaded",()=>{

const title = document.getElementById("shake-title")
const desc = document.getElementById("shake-desc")
const image = document.getElementById("shakeImage")
const glow = document.getElementById("shakeGlow")
const ingredients = document.getElementById("shake-ingredients")
const buttons = document.querySelectorAll(".shake-btn")

const shakes={

chocolate:{
title:"Chocolate Core",
desc:"Gęsty, czekoladowy shake o pełnym smaku kakao. Wysoka zawartość białka wspiera regenerację mięśni po treningu, a kremowa konsystencja sprawia, że napój działa zarówno jako szybkie źródło protein, jak i sycąca przekąska.",
image:"chocolate.png",
glow:"radial-gradient(circle,#7a2f14,transparent 70%)",
ingredients:"mleko, koncentrat białek mleka, kakao o obniżonej zawartości tłuszczu (1,3%), stabilizator: karagen, emulgator: mono i diglicerydy kwasów tłuszczowych, aromaty naturalne, substancja słodząca: sukraloza, witaminy: D, B6, B12."
},

vanilla:{
title:"Vanilla Charge",
desc:"Delikatny shake o kremowym smaku wanilii. Lekka słodycz i aksamitna struktura sprawiają, że to idealny wybór po treningu lub jako szybkie uzupełnienie białka w ciągu dnia.",
image:"vanilla.png",
glow:"radial-gradient(circle,#facc15,transparent 70%)",
ingredients:"mleko, koncentrat białek mleka, aromat waniliowy, stabilizator: karagen, emulgator: mono i diglicerydy kwasów tłuszczowych, substancja słodząca: sukraloza, sól, witaminy: D, B6, B12."
},

strawberry:{
title:"Strawberry Boost",
desc:"Owocowy shake o świeżym smaku truskawki. Połączenie mlecznej bazy i lekkiej kwasowości owoców daje orzeźwiający profil smakowy przy zachowaniu wysokiej zawartości białka.",
image:"strawberry.png",
glow:"radial-gradient(circle,#ec4899,transparent 70%)",
ingredients:"mleko, koncentrat białek mleka, przecier truskawkowy (1%), aromaty naturalne, stabilizator: karagen, emulgator: mono i diglicerydy kwasów tłuszczowych, barwnik: koncentrat z buraka czerwonego, substancja słodząca: sukraloza, witaminy: D, B6, B12."
}

}

function switchShake(key){

buttons.forEach(btn=>btn.classList.remove("active"))
document.querySelector(`[data-shake="${key}"]`).classList.add("active")

image.classList.add("switching")
title.classList.add("switching")
desc.classList.add("switching")

setTimeout(()=>{

title.textContent=shakes[key].title
desc.textContent=shakes[key].desc
image.src=shakes[key].image
glow.style.background=shakes[key].glow

ingredients.textContent = shakes[key].ingredients


image.classList.remove("switching")
title.classList.remove("switching")
desc.classList.remove("switching")

},200)

}

buttons.forEach(btn=>{
btn.addEventListener("click",()=>{
switchShake(btn.dataset.shake)
})
})

switchShake("chocolate")



function animateProtein(target){

let value=0

let interval=setInterval(()=>{

value+=Math.ceil(target/40)

if(value>=target){

value=target
clearInterval(interval)

}

counter.textContent=value+" g"

},40)

}

const slider = document.getElementById("weightSlider")
const weightValue = document.getElementById("weightValue")

if(slider && weightValue){

slider.addEventListener("input",()=>{
weightValue.textContent = slider.value + " kg"
})

}

let multiplier = 1.6

document.querySelectorAll(".training-btn").forEach(btn=>{

btn.addEventListener("click",()=>{

document.querySelectorAll(".training-btn").forEach(b=>b.classList.remove("active"))

btn.classList.add("active")

multiplier = parseFloat(btn.dataset.multiplier)

})

})


const engineBtn = document.getElementById("engineBtn")
if(engineBtn){

engineBtn.addEventListener("click",()=>{

// cały kod engine który już masz

})

}
const loader = document.getElementById("engineLoader")
const result = document.getElementById("engineResult")

const items = document.querySelectorAll(".engine-item")

const counter = document.getElementById("proteinCounter")
const needDisplay = document.getElementById("proteinNeed")

engineBtn.addEventListener("click",()=>{

const weight = parseInt(slider.value)

const proteinNeed = Math.round(weight * multiplier)

needDisplay.textContent = proteinNeed + " g"

loader.style.opacity=1
loader.textContent="Analizowanie treningu..."

result.style.opacity=0

setTimeout(()=>{
loader.textContent="Obliczanie zapotrzebowania..."
},1000)

setTimeout(()=>{
loader.textContent="Budowanie protein stack..."
},2000)

setTimeout(()=>{

loader.style.opacity=0

result.style.opacity=1
result.style.transform="translateY(0)"

items.forEach((item,i)=>{

setTimeout(()=>{
item.style.opacity=1
item.style.transform="scale(1)"
},i*400)

})

let mealProtein = 35
let shakeProtein = 50
let barProtein = 42

let total = mealProtein
let shakeCount = 0
let bars = 0

while(total < proteinNeed){

if(shakeCount < 2){

shakeCount++
total += shakeProtein

}else{

bars++
total += barProtein

}

}

animateProtein(total)

},3000)

})

function animateProtein(target){

let value=0

let interval=setInterval(()=>{

value+=Math.ceil(target/40)

if(value>=target){

value=target
clearInterval(interval)

}

counter.textContent=value+" g"

},40)

}
const fuelOptions = document.querySelectorAll(".fuel-option")

fuelOptions.forEach(option=>{

option.addEventListener("click",()=>{

const type = option.dataset.fuel

if(type==="workout") switchShake("chocolate")
if(type==="work") switchShake("strawberry")
if(type==="meal") switchShake("chocolate")
if(type==="quick") switchShake("vanilla")

window.scrollTo({
top:0,
behavior:"smooth"
})

})

})

const fuelCards = document.querySelectorAll(".fuel-card")
const bottle = document.getElementById("fuelBottle")
const fuelGlow = document.getElementById("fuelGlow")

fuelCards.forEach(card=>{

card.addEventListener("click",()=>{

const type = card.dataset.fuel

let shake="chocolate"

if(type==="work") shake="strawberry"
if(type==="quick") shake="vanilla"
if(type==="meal") shake="chocolate"
if(type==="workout") shake="chocolate"

bottle.style.transform="scale(.7) rotate(-20deg)"
bottle.style.opacity="0"

setTimeout(()=>{

bottle.src=shakes[shake].image
fuelGlow.style.background=shakes[shake].glow

bottle.style.transform="scale(1) rotate(0deg)"
bottle.style.opacity="1"

},300)

})

})

})