document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener('click', function(e) {

e.preventDefault();

document.querySelector(this.getAttribute('href')).scrollIntoView({
behavior: 'smooth'
});

});

});

function reveal(){

let reveals = document.querySelectorAll(".reveal");

for(let i = 0; i < reveals.length; i++){

let windowHeight = window.innerHeight;
let elementTop = reveals[i].getBoundingClientRect().top;
let elementVisible = 150;

if(elementTop < windowHeight - elementVisible){

reveals[i].classList.add("active");

}

}

}

window.addEventListener("scroll", reveal);

const texto = "Soy Daniel, diseñador";
let index = 0;

function escribirTexto(){

if(index < texto.length){

document.getElementById("texto").innerHTML += texto.charAt(index);

index++;

setTimeout(escribirTexto, 100);

}

}

escribirTexto();

window.addEventListener("scroll", function(){

let header = document.querySelector("header");

header.classList.toggle("scroll", window.scrollY > 50);

});

let topBtn = document.getElementById("topBtn");

window.onscroll = function(){

if(document.body.scrollTop > 200 || document.documentElement.scrollTop > 200){

topBtn.style.display = "block";

}else{

topBtn.style.display = "none";

}

}

topBtn.onclick = function(){

window.scrollTo({
top:0,
behavior:"smooth"
});

}