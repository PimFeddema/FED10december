// JavaScript Document
console.log("hoi");




const hamburger = document.getElementById("hamburgermenu");
const closeBtn = document.getElementById("closemenu");
const menu = document.getElementById("menu");
const body = document.body;


hamburger.addEventListener("click", () => {
  menu.classList.add("open");
  closeBtn.style.display = "block";
  hamburger.style.display = "none";
  body.classList.add("noscroll");
});


closeBtn.addEventListener("click", () => {
  menu.classList.remove("open");
  closeBtn.style.display = "none";
  hamburger.style.display = "block";
  body.classList.remove("noscroll");
});


const links = document.querySelectorAll("#menu a");
links.forEach(link => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    closeBtn.style.display = "none";
    hamburger.style.display = "block";
    body.classList.remove("noscroll");
  });
});




/*chat*/


let slides = document.querySelectorAll(".slide");
let current = 0;

function showSlide(index) {
    slides.forEach(slide => slide.classList.remove("active"));
    slides[index].classList.add("active");
}

showSlide(current);

document.querySelector(".slider-next").addEventListener("click", function () {
    current++;
    if (current >= slides.length) {
        current = 0;
    }
    showSlide(current);
});

document.querySelector(".slider-prev").addEventListener("click", function () {
    current--;
    if (current < 0) {
        current = slides.length - 1;
    }
    showSlide(current);
});




const tabKomend = document.getElementById("tab-komend");
const tabUitslagen = document.getElementById("tab-uitslagen");
const komend = document.getElementById("komend");
const uitslagen = document.getElementById("uitslagen");

tabKomend.onclick = function () {
  komend.style.display = "block";
  uitslagen.style.display = "none";
  tabKomend.classList.add("active");
  tabUitslagen.classList.remove("active");
};

tabUitslagen.onclick = function () {
  uitslagen.style.display = "block";
  komend.style.display = "none";
  tabUitslagen.classList.add("active");
  tabKomend.classList.remove("active");
};
