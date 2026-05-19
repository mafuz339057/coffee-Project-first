const navLinks = document.querySelector(".nav-menu .nav-link");
const menuOpenButton = document.querySelector("#meno-open-button");
const menuCloseButton = document.querySelector("#meno-close-button");

menuOpenButton.addEventListener("click",() =>{

document.body.classList.toggle("show-mobile-menu");
});
menuCloseButton.addEventListener("click",() =>menuOpenButton.click());
navLinks.forEach(link =>{
    link.addEventListener("click",() =>menuOpenButto());
});

const swiper = new Swiper('.slider-wrapper', {
  loop: true,
  grabCursor:true,
  spaceBetween:25,
  pagination: {
    el: '.swiper-pagination',
    clickable:true,
    dynamicBullets:true,
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  breakpoints:{
    0:{
        slidersPerView: 1
    },
    768:{
        slidersPerView: 2
    },
    1024:{
        slidersPerView: 3
    }
  }
});