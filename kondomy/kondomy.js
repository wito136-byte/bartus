document.addEventListener("DOMContentLoaded",()=>{

const title = document.getElementById("kondom-title")
const desc = document.getElementById("kondom-desc")
const image = document.getElementById("kondomImage")
const glow = document.getElementById("kondomGlow")
const ingredients = document.getElementById("kondom-ingredients")

const buttons = document.querySelectorAll(".tea-btn")
/* AGE GATE */

const ageGate = document.getElementById("age-gate")
const ageYes = document.getElementById("age-yes")
const ageNo = document.getElementById("age-no")

ageYes.addEventListener("click",()=>{

ageGate.style.opacity="0"

setTimeout(()=>{
ageGate.style.display="none"
},300)

})

ageNo.addEventListener("click",()=>{

window.location.href="../musy/musy.html"

})


const kondomy = {

classic:{
title:"UltraSafe Classic",
desc: "Uniwersalna ochrona zaprojektowana z myślą o komforcie i bezpieczeństwie. UltraSafe Classic to klasyczne prezerwatywy z naturalnego lateksu, które zapewniają pewność działania i naturalne odczucia w każdej sytuacji.",
image:"classic.png",
glow:"radial-gradient(circle at center, rgba(59,130,246,1) 0%, rgba(59,130,246,0.8) 25%, rgba(59,130,246,0.5) 45%, transparent 70%)",
ingredients:"lateks naturalny, lubrykant silikonowy"
},

boss:{
title:"UltraSafe Boss",
desc:"Nasze flagowe prezerwatywy! Więcej przestrzeni, więcej komfortu, więcej doznań i pełna kontrola. UltraSafe Boss to nasz najlepszy wariant stworzony specjalnie dla osób oczekujących niesamowitej swobody i świetnego dopasowania bez kompromisów w zakresie bezpieczeństwa. Boss - i Ty tu rządzisz!",
image:"boss.png",
glow:"radial-gradient(circle at center, rgba(255,215,0,1) 0%, rgba(255,215,0,0.8) 25%, rgba(255,215,0,0.5) 45%, transparent 70%)",
ingredients:"lateks naturalny, silikonowy lubrykant"
},

longplay:{
title:"UltraSafe LongPlay",
desc:"Kiedy liczy się wytrzymałość i dłuższa przyjemność skorzystaj z UltraSafe LongPlay, zawierający specjalny lubrykant opóźniający, który pomaga wydłużyć stosunek i pozwala w pełni cieszyć się chwilą.",
image:"longplay.png",
glow:"radial-gradient(circle at center, rgba(168,85,247,1) 0%, rgba(168,85,247,0.8) 25%, rgba(168,85,247,0.5) 45%, transparent 70%)",
ingredients:"lateks naturalny, silikonowy lubrykant"
}

}

function switchKondom(key){

buttons.forEach(btn=>btn.classList.remove("active"))
document.querySelector(`[data-kondom="${key}"]`).classList.add("active")

/* animacja start */

title.classList.add("switching")
desc.classList.add("switching")
image.classList.add("switching")

setTimeout(()=>{

title.textContent = kondomy[key].title
desc.textContent = kondomy[key].desc
image.src = kondomy[key].image
glow.style.background = kondomy[key].glow
ingredients.textContent = kondomy[key].ingredients

title.classList.remove("switching")
desc.classList.remove("switching")
image.classList.remove("switching")

},200)

}

buttons.forEach(btn=>{
btn.addEventListener("click",()=>{
switchKondom(btn.dataset.kondom)
})
})

switchKondom("classic")

})