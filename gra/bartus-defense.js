const arena = document.getElementById("arena")
const startButton = document.getElementById("startButton")

const walletsEl = document.getElementById("wallets")
const scoreEl = document.getElementById("score")

const result = document.getElementById("result")
const resultText = document.getElementById("resultText")

let wallets = 5
let score = 0
let running = false
let spawnSpeed = 1000

const threats = ["👶","💍","💸"]

/* dźwięki (opcjonalne) */

const hitSound = new Audio("hit.mp3")
const loseSound = new Audio("lose.mp3")
const winSound = new Audio("win.mp3")

/* tarcza */

const shield = document.createElement("div")
shield.className = "shield"
shield.textContent = "🛡️"

arena.appendChild(shield)

arena.addEventListener("mousemove", e=>{

const rect = arena.getBoundingClientRect()

shield.style.left = e.clientX - rect.left + "px"
shield.style.top = e.clientY - rect.top + "px"

})

function updateWallets(){

walletsEl.textContent = "💰".repeat(wallets)

}

/* spawn */

function spawn(){

if(!running) return

const el = document.createElement("div")

el.className="object"

const type = threats[Math.floor(Math.random()*threats.length)]

el.textContent = type

el.style.left = Math.random()*90+"%"

arena.appendChild(el)

let pos = -60

const speed = 3 + Math.random()*2

const fall = setInterval(()=>{

pos += speed

el.style.top = pos+"px"

const shieldRect = shield.getBoundingClientRect()
const objRect = el.getBoundingClientRect()

if(
objRect.left < shieldRect.right &&
objRect.right > shieldRect.left &&
objRect.top < shieldRect.bottom &&
objRect.bottom > shieldRect.top
){

/* dotknięcie */

if(type === "👶"){

score++
scoreEl.textContent = score

hitSound.play()

if(score >= 20){

endGame(true)

}

}else{

wallets--

loseSound.play()

updateWallets()

if(wallets<=0){

endGame(false)

}

}

el.remove()
clearInterval(fall)

}

if(pos > 520){

/* spadło */

if(type === "👶"){

wallets--

loseSound.play()

updateWallets()

if(wallets<=0){

endGame(false)

}

}

el.remove()
clearInterval(fall)

}

},20)

/* coraz szybciej */

spawnSpeed *= 0.97

setTimeout(spawn,spawnSpeed)

}

/* start */

startButton.onclick = ()=>{

startButton.remove()

running = true

spawn()

}

/* koniec */

function endGame(win){

running = false

arena.innerHTML=""

result.style.display="block"

if(win){

resultText.textContent = "Bartuś uratował Twój budżet!"

winSound.play()

}else{

resultText.textContent = "Budżet zniszczony!"

}

}

updateWallets()