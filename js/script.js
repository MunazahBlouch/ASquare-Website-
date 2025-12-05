// =========== SHOW MENU ================
const navClose = document.getElementById('nav-close'),
navToggle = document.getElementById('nav-toggle'),
navMenu = document.getElementById('nav-menu')

      if(navToggle){
         navToggle.addEventListener('click', ()=>{
            navMenu.classList.add('show-menu')
         } )
      }

 // ============== CLOSE MENU =============== 
      if(navClose){
        navClose.addEventListener('click',()=>{
            navMenu.classList.remove('show-menu')
        }
        )
      }  
// ============== link Action ==============
const navLink = document.querySelectorAll('.nav__link')

const linkAction = ()=>{
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n=>n.addEventListener('click' , linkAction))



// =========================SWIPER ============================================
const swiperUser = new Swiper('.customer__swiper', {
    loop: true,
    spaceBetween : '32',
    grabCursor : true,
    slidesPerView : 'auto',
    centeredSlides : 'auto',
  
    pagination: {
      el: '.swiper-pagination',
      clickable : true,
    },
  breakpoints : {
    600: {
        slidesPerView : 2,
    },
    900: {
        slidesPerView : 3,
    },
  },
})
// ======================= Show Scroll Up =====================================
const scrollup = ()=>{
    const scrollup = document.getElementById('scroll-up')
    if (window.scrollY >= 350){

        scrollup.classList.add('show__scroll')
    } 
 else{
    scrollup.classList.remove('show__scroll')
}
}
window.addEventListener('scroll' ,scrollup )

// ============ Accordion ==================

document.addEventListener('DOMContentLoaded', function() {
    const acc = document.getElementsByClassName('accordion__question');

    for (let i = 0; i < acc.length; i++) {
        acc[i].addEventListener('click', function() {
            this.classList.toggle("active");

            const ans = this.nextElementSibling;
            if (ans.style.display === 'block') {
                ans.style.display = 'none';
            } else {
                ans.style.display = 'block';
            }
        });
    }
});


// ======= Scroll Reveal Animation =============

const sr  = ScrollReveal (
    { origin: 'top',
     distance : '80px',
     duration : '2500',
     delay : '300',
     // reset : 'true'
    })
sr.reveal(`.home__title , .customer__swiper, .title `)
sr.reveal(`.card__img-1 , .card__img-2` , {origin : 'left'})
sr.reveal(`.card__data-1 , .card__data-2` , {origin : 'right'})
sr.reveal(`.about__content , .contact , .privacy__container,  .about__images , .accordion__section`, { origin: 'bottom' , delay : '800'  });