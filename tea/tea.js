document.addEventListener("DOMContentLoaded",()=>{

const title = document.getElementById("tea-title")
const desc = document.getElementById("tea-desc")
const image = document.getElementById("teaImage")
const glow = document.getElementById("teaGlow")
const ingredients = document.getElementById("tea-ingredients")
const buttons = document.querySelectorAll(".tea-btn")

const teas={

lemon:{
title:"Lemon Focus",
desc:"Orzeźwiająca herbata cytrynowa o świeżym, cytrusowym profilu smakowym. Lekka kwasowość cytryny podkreśla naturalny charakter naparu z herbaty.",
image:"lemon.png",
glow:"radial-gradient(circle,#facc15,transparent 70%)",
ingredients:"napar z herbaty czarnej (woda, ekstrakt z liści herbaty), cukier, regulator kwasowości: kwas cytrynowy, aromat cytrynowy, przeciwutleniacz: kwas askorbinowy"
},

peach:{
title:"Peach Balance",
desc:"Delikatna herbata o naturalnym aromacie dojrzałej brzoskwini. Lekka słodycz i owocowy charakter tworzą harmonijny profil smakowy.",
image:"peach.png",
glow:"radial-gradient(circle,#fb923c,transparent 70%)",
ingredients:"napar z herbaty czarnej (woda, ekstrakt z liści herbaty), cukier, aromat brzoskwiniowy, regulator kwasowości: kwas cytrynowy, przeciwutleniacz: kwas askorbinowy"
},

berry:{
title:"Berry Flow",
desc:"Herbata o intensywnym aromacie owoców leśnych. Delikatna kwasowość i lekka słodycz nadają napojowi świeży i wyrazisty charakter.",
image:"berry.png",
glow:"radial-gradient(circle,#a855f7,transparent 70%)",
ingredients:"napar z herbaty czarnej (woda, ekstrakt z liści herbaty), cukier, aromaty owoców leśnych, regulator kwasowości: kwas cytrynowy, przeciwutleniacz: kwas askorbinowy"
}

}

function switchTea(key){

buttons.forEach(btn=>btn.classList.remove("active"))
document.querySelector(`[data-tea="${key}"]`).classList.add("active")

title.classList.add("switching")
desc.classList.add("switching")
image.classList.add("switching")

setTimeout(()=>{

title.textContent = teas[key].title
desc.textContent = teas[key].desc
image.src = teas[key].image
glow.style.background = teas[key].glow
ingredients.textContent = teas[key].ingredients

title.classList.remove("switching")
desc.classList.remove("switching")
image.classList.remove("switching")

},200)

}

buttons.forEach(btn=>{
btn.addEventListener("click",()=>{
switchTea(btn.dataset.tea)
})
})

switchTea("lemon")

})