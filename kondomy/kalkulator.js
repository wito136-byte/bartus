const moneyEl = document.getElementById("money")
const speech = document.getElementById("speech")
const incomeSlider = document.getElementById("incomeSlider")
const incomeValue = document.getElementById("incomeValue")
const thingsGrid = document.getElementById("thingsGrid")
const productImg = document.getElementById("productImg")

let uses = 4

const costChild = 380000

const comments = [

"Portfel Ci podziękuje.",
"Dobra decyzja finansowa.",
"Bartuś mówi: rozsądnie.",
"Twój budżet uniknął katastrofy.",
"To był ruch mistrza."

]

document.querySelectorAll(".use-buttons button").forEach(btn=>{

btn.onclick=()=>{

document.querySelectorAll(".use-buttons button").forEach(b=>b.classList.remove("active"))

btn.classList.add("active")

uses=parseInt(btn.dataset.use)

bounce()

calculate()

}

})

incomeSlider.oninput=()=>{

incomeValue.textContent=incomeSlider.value

calculate()

}

function bounce(){

productImg.classList.add("bounce")

setTimeout(()=>{

productImg.classList.remove("bounce")

},300)

}

function animateMoney(value){

let start=0

const duration=800

const startTime=performance.now()

function update(time){

const progress=Math.min((time-startTime)/duration,1)

const current=Math.floor(progress*value)

moneyEl.textContent=current.toLocaleString()+" zł"

if(progress<1)requestAnimationFrame(update)

}

requestAnimationFrame(update)

}

function showThings(value){

thingsGrid.innerHTML=""

const items=[

{emoji:"🚗",name:"samochodów",price:30000},

{emoji:"✈️",name:"wakacji",price:4000},

{emoji:"📱",name:"iPhone",price:5000},

{emoji:"🎮",name:"PlayStation",price:2500},

{emoji:"🍕",name:"pizz",price:40}

]

items.forEach(item=>{

const amount=Math.floor(value/item.price)

const div=document.createElement("div")

div.className="thing"

div.innerHTML=item.emoji+" "+amount+" "+item.name

thingsGrid.appendChild(div)

})

}

function randomSpeech(){

const text=comments[Math.floor(Math.random()*comments.length)]

speech.textContent="Bartuś mówi: "+text

}

function confetti(){

const container=document.getElementById("confetti")

for(let i=0;i<60;i++){

const c=document.createElement("div")

c.className="confetti-piece"

c.style.left=Math.random()*100+"%"

c.style.background=`hsl(${Math.random()*360},80%,60%)`

container.appendChild(c)

setTimeout(()=>c.remove(),1000)

}

}

function calculate(){

let income=parseInt(incomeSlider.value)

let saved=costChild

animateMoney(saved)

showThings(saved)

randomSpeech()

if(saved>300000){

confetti()

}

}

calculate()