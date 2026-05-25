const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("scroll-header");

    } else {

        header.classList.remove("scroll-header");

    }

});


const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", revealElements);

function revealElements() {

    reveals.forEach(element => {

        const windowHeight = window.innerHeight;

        const elementTop = element.getBoundingClientRect().top;

        const visible = 120;

        if (elementTop < windowHeight - visible) {

            element.classList.add("active");

        }

    });

}


const heroImage = document.querySelector(".hero-image");

window.addEventListener("mousemove", (e) => {

    let x = (window.innerWidth / 2 - e.pageX) / 40;
    let y = (window.innerHeight / 2 - e.pageY) / 40;

    heroImage.style.transform =
        `translate(${x}px, ${y}px)`;

});


const cursor = document.querySelector(".cursor");

window.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

});
