"use strict"

const sections = document.querySelectorAll("section");

// Tager fat om browservinduet og gør noget ved den
window.onscroll = () => {
    sections.forEach( sec => {

        // Får nuværende scroll position
        let scrollDistance = window.scrollY; 
        // Får sektionens position ift. toppen af dokumentet
        let secDistance = sec.offsetTop;
        // Hvis sektionen er kommet ind i synsfeltet, tilføjes "show animate", eller fjernes den.
        if (scrollDistance >= secDistance) {
            sec.classList.add("show-animate");
        } else {
            sec.classList.remove("show-animate");
        }
    });
};

const sectionOne = document.querySelector(".sec1");

sectionOne.addEventListener("mouseover", function() {
    this.classList.add("scale");
});

sectionOne.addEventListener("mouseout", function() {
    this.classList.remove("scale");
});

const getHorseImg = document.getElementById("horseElem");
const getBearImg = document.getElementById("bearElem");
const getDogImg = document.getElementById("dogElem");

const soundHorse = new Audio();
soundHorse.src = "/sound/dog.wav";

const soundElephant = new Audio();
soundElephant.src = "/sound/elephant.wav";

const soundLion = new Audio();
soundLion.src = "/sound/lion.wav";

if (getHorseImg) {
    getHorseImg.addEventListener("click", () => {
        soundHorse.play();
    });
};

if (getBearImg) {
    getBearImg.addEventListener("click", () => {
        soundElephant.play();
    });
};

if (getDogImg) {
    getDogImg.addEventListener("click", () => {
        soundLion.play();
    });
};