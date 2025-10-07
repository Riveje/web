const header = document.querySelector("header");

window.addEventListener("scroll", function () {
    header.classList.toggle("sticky", window.scrollY > 80);
});

let menu = document.querySelector('#bx-menu');
let navlist = document.querySelector('.navlist');

menu.onclick = () => {
    menu.classList.toggle('bx-x');
    navlist.classList.toggle('open');
};
window.onscroll = () => {
    menu.classList.remove('bx-x');
    navlist.classList.remove('open');
};

const sr = ScrollReveal({
    origin: 'top',
    distance: '85px',
    duration: 2500 ,
    reset: true
})
sr.reveal ('.section-text', {delay:300});
sr.reveal ('.img', {delay:400});
sr.reveal ('.container' , {delay:200});

sr.reveal ('.about-img' , {});
sr.reveal ('.about-text' , {delay:300});

sr.reveal ('.midele-text' , {});
sr.reveal ('.row-btn, .shope-box' , {delay:300});

sr.reveal ('.rev, .contact' , {delay:300});
