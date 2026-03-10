document.addEventListener("DOMContentLoaded",()=>{

const title = document.getElementById("meal-title")
const desc = document.getElementById("meal-desc")
const image = document.getElementById("mealImage")
const glow = document.getElementById("mealGlow")
const ingredients = document.getElementById("ingredients-text")


const buttons = document.querySelectorAll(".meal-btn")

const meals={

spaghetti:{
title:"Spaghetti Power",
desc:"Klasyczne spaghetti w gęstym sosie pomidorowym z kawałkami kurczaka i aromatycznymi ziołami. Połączenie pomidorów, czosnku i bazylii tworzy wyrazisty, domowy smak, który syci i daje energię na dłużej. Prosty skład, solidna porcja i danie gotowe w kilka minut.",
image:"meal-spaghetti.png",
glow:"radial-gradient(circle,#ef4444,transparent 70%)",
ingredients:"makaron spaghetti gotowany 51% (woda, makaron spaghetti (semolina z pszenicy durum), sól), sos pomidorowy z kurczakiem 45% (woda, pulpa pomidorowa 22% (pomidory, regulator kwasowości: kwas cytrynowy), mięso z kurczaka 16%, koncentrat pomidorowy, cebula, pomidory krojone (pomidory, sok pomidorowy, sól), marchew, olej rzepakowy, czosnek, sól, cukier, skrobia kukurydziana, bazylia 0,3%, oregano, pieprz czarny, tymianek), ser dojrzewający tarty 4% (mleko pasteryzowane, sól, bakterie fermentacji mlekowej, stabilizator: chlorek wapnia)."
},

penne:{
title:"Green Pasta Boost",
desc:"Penne w kremowym sosie brokułowo-śmietanowym z dodatkiem kurczaka i delikatną nutą czosnku. Zielone warzywa, makaron z pszenicy durum i kawałki mięsa tworzą łagodne, ale pełne smaku danie. Idealne, gdy chcesz zjeść coś ciepłego i konkretnego bez gotowania.",
image:"meal-penne.png",
glow:"radial-gradient(circle,#22c55e,transparent 70%)",
ingredients:"makaron penne gotowany 49% (woda, makaron penne (semolina z pszenicy durum), sól), sos brokułowo-śmietanowy z kurczakiem 47% (brokuły 20%, mięso z kurczaka 15%, woda, śmietanka 30% (mleko), cebula, ser dojrzewający 6% (mleko pasteryzowane, sól, bakterie fermentacji mlekowej), czosnek, olej rzepakowy, skrobia kukurydziana, sól, pieprz biały, gałka muszkatołowa), parmezan tarty 4% (mleko pasteryzowane, sól, kultury bakterii mlekowych)."
},

rice:{
title:" Rice Chicken Fuel",
desc:"Ryż z kurczakiem i warzywami w lekkim, aromatycznym sosie inspirowanym kuchnią azjatycką. Delikatny imbir, papryka i sos sojowy nadają potrawie wyrazisty charakter, a kawałki kurczaka sprawiają, że danie jest sycące i pełne smaku. Prosta energia w szybkim wydaniu.",
image:"meal-rice.png",
glow:"radial-gradient(circle,#facc15,transparent 70%)",
ingredients:"ryż gotowany 53% (woda, ryż biały), kurczak w sosie warzywnym 43% (filet z kurczaka 19%, woda, marchew 6%, papryka czerwona 5%, cebula, sos sojowy (woda, ziarno soi, pszenica, sól), olej rzepakowy, czosnek, skrobia kukurydziana, sól, cukier, imbir, pieprz czarny), groszek zielony 4%."
}

}

function switchMeal(key){

buttons.forEach(btn=>btn.classList.remove("active"))
document.querySelector(`[data-meal="${key}"]`).classList.add("active")

image.classList.add("switching")
title.classList.add("switching")
desc.classList.add("switching")

setTimeout(()=>{

title.textContent=meals[key].title
desc.textContent=meals[key].desc
image.src=meals[key].image
glow.style.background=meals[key].glow
ingredients.textContent=meals[key].ingredients

image.classList.remove("switching")
title.classList.remove("switching")
desc.classList.remove("switching")

},200)

}

buttons.forEach(btn=>{
btn.addEventListener("click",()=>{
switchMeal(btn.dataset.meal)
})
})

switchMeal("spaghetti")

const ingredientTitle = document.getElementById("ingredient-title")
const ingredientDesc = document.getElementById("ingredient-desc")
const ingredientBig = document.getElementById("ingredient-big")
const emojiIngredient = {

pasta:{
title:"Makaron z pszenicy durum",
desc:"Makaron z semoliny durum dostarcza węglowodanów złożonych, które zapewniają stabilne źródło energii dla organizmu. Dzięki swojej strukturze utrzymuje idealną konsystencję i sprawia, że danie jest sycące oraz zbilansowane.",
glow:"#f97316"
},

chicken:{
title:"Kurczak – źródło białka",
desc:"Chude mięso z kurczaka dostarcza pełnowartościowego białka, które wspiera regenerację mięśni i utrzymanie masy mięśniowej. To kluczowy składnik diety osób aktywnych fizycznie.",
glow:"#facc15"
},

sauce:{
title:"Sos pomidorowy",
desc:"Sos przygotowany z dojrzałych pomidorów nadaje potrawie naturalny smak i aromat. Stanowi lekką, warzywną bazę dania, która podkreśla jego świeżość i charakter.",
glow:"#ef4444"
},

herbs:{
title:"Aromatyczne przyprawy",
desc:"Starannie dobrana kompozycja przypraw i ziół nadaje potrawie głęboki aromat i charakter. Odpowiednie proporcje przypraw podkreślają smak składników i sprawiają, że danie pozostaje intensywne oraz wyraziste.",
glow:"#22c55e"
}

}

const ingredientButtons = document.querySelectorAll(".ingredient")
const grid = document.querySelector(".ingredient-grid")
const info = document.querySelector(".ingredient-info")

ingredientButtons.forEach(btn=>{

btn.addEventListener("click",()=>{

info.classList.remove("show")

const key = btn.dataset.ing

// przywróć wszystkie emoji
ingredientButtons.forEach(i=>i.classList.remove("hide"))

grid.classList.add("blur")

// pozycja startowa
const start = btn.getBoundingClientRect()

// pozycja końcowa
const end = info.getBoundingClientRect()

// klon emoji
const clone = btn.cloneNode(true)

clone.style.position="fixed"
clone.style.left=start.left+"px"
clone.style.top=start.top+"px"
clone.style.fontSize="80px"
clone.style.zIndex="9999"
clone.style.transition="all .6s cubic-bezier(.2,.8,.2,1)"

document.body.appendChild(clone)

// animacja
setTimeout(()=>{

clone.style.left=(end.left + end.width/2 - 40)+"px"
clone.style.top=(end.top + 10)+"px"
clone.style.transform="scale(1.4)"

},20)

setTimeout(()=>{

clone.remove()

grid.classList.remove("blur")

btn.classList.add("hide")

ingredientBig.textContent = btn.textContent
ingredientTitle.textContent = emojiIngredient[key].title
ingredientDesc.textContent = emojiIngredient[key].desc
info.style.setProperty("--ingredient-glow", emojiIngredient[key].glow)
info.classList.add("show")

},600)

})


})

})