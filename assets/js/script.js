/* Loader */

window.addEventListener("load", () => {

    document.getElementById("loader")
    .style.display = "none";

});


/* Dark Mode */

const themeBtn =
document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

});


/* Scroll Reveal */

function revealSections(){

    const reveals =
    document.querySelectorAll(".reveal");

    reveals.forEach(section => {

        const top =
        section.getBoundingClientRect().top;

        const windowHeight =
        window.innerHeight;

        if(top < windowHeight - 100){

            section.classList.add("active");

        }

    });

}

window.addEventListener(
    "scroll",
    revealSections
);

revealSections();



/* Back To Top */

const topBtn =
document.getElementById("topBtn");

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});