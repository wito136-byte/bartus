/* ===============================
   ZMIANA PRODUKTU (górna sekcja)
   =============================== */

const title = document.getElementById("clean-title")
const desc = document.getElementById("clean-desc")
const image = document.getElementById("cleanImage")
const glow = document.getElementById("cleanGlow")
const ingredients = document.getElementById("clean-ingredients")

const buttons = document.querySelectorAll(".clean-btn")

const cleans = {

grease:{
title:"Grease Killer",
desc:"Zabija tłuszcz bez litości. Grease Killer rozpuszcza nawet najbardziej uporczywe zabrudzenia kuchenne — od zaschniętych plam na płycie grzewczej po tłuste osady na okapach i piekarnikach. Spryskaj, przetrzyj i patrz jak tłuszcz znika.",
image:"grease.png",
glow:"radial-gradient(circle,#fb923c,transparent 70%)",
ingredients:"woda, anionowe środki powierzchniowo czynne (<5%), niejonowe środki powierzchniowo czynne (<5%), rozpuszczalniki, regulator pH, substancje zapachowe, konserwanty"
},

stone:{
title:"Stone Breaker",
desc:"Rozbija kamień i przywraca powierzchniom połysk. Stone Breaker skutecznie usuwa osady mineralne z armatury, kabin prysznicowych, umywalek i płytek. Formuła działa szybko i bez zbędnego szorowania.",
image:"stone.png",
glow:"radial-gradient(circle,#60a5fa,transparent 70%)",
ingredients:"woda, kwas cytrynowy (<10%), kwas mlekowy, niejonowe środki powierzchniowo czynne (<5%), stabilizatory, substancje zapachowe"
},

mold:{
title:"Mold Destroyer",
desc:"Niszczy pleśń tam, gdzie lubi się ukrywać. Mold Destroyer usuwa grzyb z fug, silikonów i wilgotnych powierzchni w łazienkach oraz kuchniach. Silna formuła eliminuje mikroorganizmy i przywraca higieniczną czystość.",
image:"mold.png",
glow:"radial-gradient(circle,#22c55e,transparent 70%)",
ingredients:"woda, podchloryn sodu (<5%), środki biobójcze, niejonowe środki powierzchniowo czynne (<5%), stabilizatory"
}

}

function switchClean(key){

const data = cleans[key]

title.classList.add("switching")
desc.classList.add("switching")
image.classList.add("switching")

setTimeout(()=>{

title.textContent = data.title
desc.textContent = data.desc
image.src = data.image
glow.style.background = data.glow
ingredients.textContent = data.ingredients

title.classList.remove("switching")
desc.classList.remove("switching")
image.classList.remove("switching")

},200)

buttons.forEach(btn=>{
btn.classList.remove("active")
if(btn.dataset.clean === key){
btn.classList.add("active")
}
})

}

buttons.forEach(btn=>{
btn.addEventListener("click",()=>{
switchClean(btn.dataset.clean)
})
})


/* ===============================
   DEMO CZYSZCZENIA
   =============================== */

const stage = document.querySelector(".demo-stage")

const bottle = document.getElementById("bottle")
const dirt = document.getElementById("dirt")
const spray = document.getElementById("spray")
const sponge = document.getElementById("sponge")
const sparkles = document.getElementById("sparkles")
const text = document.getElementById("resultText")

const cleanBtn = document.getElementById("cleanBtn")
const dirtyBtn = document.getElementById("dirtyBtn")

const problemBtns = document.querySelectorAll(".problem-btn")

let current = "grease"


/* WYBÓR PROBLEMU */

problemBtns.forEach(btn=>{

btn.addEventListener("click",()=>{

current = btn.dataset.type

stage.className = "demo-stage"

text.style.opacity = 0
sparkles.style.opacity = 0
sponge.style.opacity = 0

if(current === "grease"){
bottle.src = "grease.png"
dirt.textContent = "🍳"
}

if(current === "stone"){
bottle.src = "stone.png"
dirt.textContent = "🪨"
}

if(current === "mold"){
bottle.src = "mold.png"
dirt.textContent = "🦠"
}

})

})


/* CZYSZCZENIE */

cleanBtn.addEventListener("click",()=>{

stage.className = "demo-stage"

text.style.opacity = 0
sparkles.style.opacity = 0

/* spray */

stage.classList.add("stage-spray")

/* gąbka */

setTimeout(()=>{
stage.classList.add("stage-sponge")
},700)

/* brud znika */

setTimeout(()=>{
stage.classList.add("stage-clean")
},2400)

/* gwiazdka */

setTimeout(()=>{
sparkles.style.opacity = 1
sponge.style.opacity = 0
},2600)

/* puenta */

setTimeout(()=>{

stage.classList.add("stage-finish")

if(current === "grease")
text.innerText = "BARTUŚ GREASE KILLER USUNĄŁ TŁUSZCZ!"

if(current === "stone")
text.innerText = "BARTUŚ STONE BREAKER ROZBIŁ KAMIEŃ!"

if(current === "mold")
text.innerText = "BARTUŚ MOLD DESTROYER ZNISZCZYŁ PLEŚŃ!"

text.style.opacity = 1

},3000)

})


/* RESET */

dirtyBtn.addEventListener("click",()=>{

stage.className = "demo-stage"

text.style.opacity = 0
sparkles.style.opacity = 0
sponge.style.opacity = 0

})


/* startowa wersja */

switchClean("grease")