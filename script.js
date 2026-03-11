
const reactions = {

"HCl+NaOH":{
eq:"HCl + NaOH → NaCl + H2O",
type:"Neutralization"
},

"AgNO3+NaCl":{
eq:"AgNO3 + NaCl → AgCl + NaNO3",
type:"Precipitation"
},

"Zn+HCl":{
eq:"Zn + 2HCl → ZnCl2 + H2",
type:"Single Displacement"
},

"Zn+CuSO4":{
eq:"Zn + CuSO4 → ZnSO4 + Cu",
type:"Single Displacement"
}

}

let lastReaction=""

function mix(){

let a=document.getElementById("chem1").value
let b=document.getElementById("chem2").value

let key=a+"+"+b
let reverse=b+"+"+a

let result=reactions[key] || reactions[reverse]

if(result){

document.getElementById("reaction").innerText=result.eq
document.getElementById("type").innerText="Reaction type: "+result.type
lastReaction=result.eq

}else{

document.getElementById("reaction").innerText="No reaction detected"
document.getElementById("type").innerText=""
lastReaction=""

}

}

function randomMix(){

let chems=["HCl","NaOH","AgNO3","NaCl","Zn","CuSO4"]

document.getElementById("chem1").value=chems[Math.floor(Math.random()*chems.length)]
document.getElementById("chem2").value=chems[Math.floor(Math.random()*chems.length)]

mix()

}

function saveFav(){

if(!lastReaction)return

let favs=JSON.parse(localStorage.getItem("chemFav"))||[]

favs.push(lastReaction)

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