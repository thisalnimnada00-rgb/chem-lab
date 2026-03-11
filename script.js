const reactions=[

{
eq:"2H2 + O2 → 2H2O",
type:"Combustion 🔥"
},

{
eq:"N2 + 3H2 → 2NH3",
type:"Synthesis ⚗️"
},

{
eq:"CaCO3 → CaO + CO2",
type:"Decomposition 💥"
},

{
eq:"Zn + 2HCl → ZnCl2 + H2",
type:"Single Displacement 🔁"
},

{
eq:"AgNO3 + NaCl → AgCl + NaNO3",
type:"Double Displacement ⚡"
}

]

let current=""

function generateReaction(){

let r=reactions[Math.floor(Math.random()*reactions.length)]

document.getElementById("reaction").innerText=r.eq

document.getElementById("type").innerText="Reaction Type: "+r.type

current=r.eq

}

function saveFav(){

if(!current)return

let favs=JSON.parse(localStorage.getItem("chemFav"))||[]

favs.push(current)

localStorage.setItem("chemFav",JSON.stringify(favs))

showFavs()

}

function showFavs(){

let favs=JSON.parse(localStorage.getItem("chemFav"))||[]

let list=document.getElementById("favList")

list.innerHTML=""

favs.forEach(f=>{

let li=document.createElement("li")
li.innerText=f
list.appendChild(li)

})

}

showFavs()