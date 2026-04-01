// correct year in copyright
const year = document.querySelector('.copyright-year');
const currentYear = new Date().getFullYear();
year.textContent = currentYear;


const btnNav = document.querySelector('.btn-mobile-nav'); 
const header = document.querySelector('.header');

btnNav.addEventListener('click', function(){
  header.classList.toggle("nav-open");
});

// smooth scrolling animation

const allLinks = document.querySelectorAll("a:link");
allLinks.forEach(function(link){
  link.addEventListener("click", function(e){
    e.preventDefault();
    const href = link.getAttribute("href");

    // scroll back to top
    if(href === "#") window.scrollTo({
      top:0,
      behavior:'smooth'
    })

    //scroll to links
    if(href !== "#" && href.startsWith("#")) {
      const sectionEl = document.querySelector(href)
      sectionEl.scrollIntoView({behavior:"smooth"});
    }

    // close mob nav
    if(link.classList.contains("header-nav-link")){
      header.classList.toggle("nav-open");
    }

    })
})

// do header sticky after hero // jonas
const sectionHero = document.querySelector(".section-hero");
const observer = new IntersectionObserver(function(entries){
  const ent = entries[0];
  console.log(ent);
  if(!ent.isIntersecting){
    // document.querySelector(".header").classList.add("sticky");
    document.body.classList.add("sticky");
  }
  if(ent.isIntersecting){
    document.body.classList.remove("sticky");
    document.querySelector(".header").classList.remove("sticky");
  }
}, {
  root: null,
  threshold: 0,  
  // third option is where before or after root it works
  rootMargin: '-100px',
});
observer.observe(sectionHero);

///////////////////////////////////////////////////////////
// Fixing flexbox gap property missing in some Safari versions
function checkFlexGap() {
  var flex = document.createElement("div");
  flex.style.display = "flex";
  flex.style.flexDirection = "column";
  flex.style.rowGap = "1px";

  flex.appendChild(document.createElement("div"));
  flex.appendChild(document.createElement("div"));

  document.body.appendChild(flex);
  var isSupported = flex.scrollHeight === 1;
  flex.parentNode.removeChild(flex);
  console.log(isSupported);

  if (!isSupported) document.body.classList.add("no-flexbox-gap");
}
checkFlexGap();

// https://unpkg.com/smoothscroll-polyfill@0.4.4/dist/smoothscroll.min.js

/*
.no-flexbox-gap .main-nav-list li:not(:last-child) {
  margin-right: 4.8rem;
}

.no-flexbox-gap .list-item:not(:last-child) {
  margin-bottom: 1.6rem;
}

.no-flexbox-gap .list-icon:not(:last-child) {
  margin-right: 1.6rem;
}

.no-flexbox-gap .delivered-faces {
  margin-right: 1.6rem;
}

.no-flexbox-gap .meal-attribute:not(:last-child) {
  margin-bottom: 2rem;
}

.no-flexbox-gap .meal-icon {
  margin-right: 1.6rem;
}

.no-flexbox-gap .footer-row div:not(:last-child) {
  margin-right: 6.4rem;
}

.no-flexbox-gap .social-links li:not(:last-child) {
  margin-right: 2.4rem;
}

.no-flexbox-gap .footer-nav li:not(:last-child) {
  margin-bottom: 2.4rem;
}

@media (max-width: 75em) {
  .no-flexbox-gap .main-nav-list li:not(:last-child) {
    margin-right: 3.2rem;
  }
}

@media (max-width: 59em) {
  .no-flexbox-gap .main-nav-list li:not(:last-child) {
    margin-right: 0;
    margin-bottom: 4.8rem;
  }
}
*/
