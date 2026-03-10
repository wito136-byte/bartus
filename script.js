
fetch('/navbar.html')
.then(res => res.text())
.then(data => {
document.getElementById('navbar').innerHTML = data;
});



const dots = document.querySelectorAll(".dot")
const flavors = [

{
img:"shake/chocolate.png",
text:"🍫 Chocolate Core — głęboki, intensywny smak kakao i aż 50 g pełnowartościowego białka w jednej butelce. Klasyka dla tych, którzy uwiebliają intensywny smak czekolady.",
bg:"#f3e2d0"
},

{
img:"shake/vanilla.png",
text:"🍦 Vanilla Charge — kremowa wanilia i potężna dawka białka wspierająca regenerację mięśni. Lekki, gładki smak idealny po treningu lub jako szybkie źródło białka w ciągu dnia.",
bg:"#fff4d6"
},

{
img:"shake/strawberry.png",
text:"🍓 Strawberry Boost — owocowa świeżość truskawek i aż 50 g białka w jednej porcji. Orzeźwiający smak, który daje energię i pomaga odbudować mięśnie po wysiłku.",
bg:"#ffe4ea"
}

]

let current = 0

const img = document.getElementById("flavor-img")
const desc = document.getElementById("flavor-desc")
const section = document.getElementById("fuel-section")

function changeFlavor(){

current++
if(current >= flavors.length) current = 0

desc.classList.add("fade")
img.classList.remove("animate")

setTimeout(()=>{

img.src = flavors[current].img
desc.textContent = flavors[current].text
section.style.background = flavors[current].bg
dots.forEach(dot => dot.classList.remove("active"))
dots[current].classList.add("active")
desc.classList.remove("fade")
img.classList.add("animate")
section.style.setProperty("--fuel-bg", flavors[current].bg)

startBar()

},250)

}

let timer

function startSlider(){
clearInterval(timer)
timer = setInterval(changeFlavor,4000)
}


startSlider()


const bar = document.getElementById("flavor-bar")

function startBar(){

bar.style.transition="none"
bar.style.width="0%"

setTimeout(()=>{
bar.style.transition="width 4s linear"
bar.style.width="100%"
},50)

}
startBar()
img.classList.add("animate")
dots.forEach(dot => {

dot.addEventListener("click", () => {

current = parseInt(dot.dataset.id) - 1
changeFlavor()
startSlider()

})

document.addEventListener("DOMContentLoaded", function(){

window.addEventListener("scroll", function(){

const navbar = document.querySelector(".navbar");

if(!navbar) return;

if(window.scrollY > 30){
navbar.classList.add("scrolled");
}else{
navbar.classList.remove("scrolled");
}

});

});

/* ========================= */
/* NAVBAR SCROLL EFFECT */
/* ========================= */

window.addEventListener("scroll", () => {

const navbar = document.querySelector(".navbar");

if(!navbar) return;

if(window.scrollY > 30){
navbar.classList.add("scrolled");
}else{
navbar.classList.remove("scrolled");
}

});


})


