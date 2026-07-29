// NAVBAR CODE
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
const closeBtn = document.getElementById('closeBtn');

if (menuBtn && navLinks) {
	
    //openmoba
    menuBtn.addEventListener('click', () => {
        navLinks.classList.add('active');
    });

    //closemoba
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    }
	
const loginBtns = document.querySelectorAll(".loginbtn");

loginBtns.forEach(btn => {
    btn.addEventListener("click", function() {
        window.location.href = "login.html";
    });
});
	
   
    const mainNavLinks = navLinks.querySelectorAll('ul > li > a:not(.has-dropdown > a)'); 
    mainNavLinks.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active'); 
        });
    });

    
    const dropdownToggles = document.querySelectorAll('.has-dropdown > a');

    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', (event) => {
           
            if (window.innerWidth <= 992) { 
                event.preventDefault();
                const dropdownMenu = toggle.nextElementSibling;  
                if (dropdownMenu && dropdownMenu.classList.contains('dropdown-menu')) {
                    dropdownMenu.classList.toggle('show'); 
                    toggle.querySelector('.fa-caret-down, .fa-caret-up').classList.toggle('fa-caret-up'); 
                    toggle.querySelector('.fa-caret-down, .fa-caret-up').classList.toggle('fa-caret-down');
                }
            }
        });
    });
	
    
    navLinks.addEventListener('transitionend', () => {
        
    });

} 


/*thank you my goat inspector assistance*/
document.addEventListener("DOMContentLoaded", function () {
    const slider = document.querySelector(".slider-slides");
    const nextBtn = document.querySelector(".slider-arrow.right");
    const prevBtn = document.querySelector(".slider-arrow.left");
    const dots = document.querySelectorAll(".dot");

    if (!slider || !nextBtn || !prevBtn) {
        console.log("Slider not found.");
        return;
    }

    console.log("Slider initialized");


    function updateActiveDot() {
        const slideIndex = Math.round(slider.scrollLeft / slider.offsetWidth);
        dots.forEach(d => d.style.opacity = "0.6");
        if (dots[slideIndex]) {
            dots[slideIndex].style.opacity = "1";
        }
    }

    updateActiveDot();

    nextBtn.onclick = function () {
        slider.scrollLeft += slider.offsetWidth;
        setTimeout(updateActiveDot, 50);
    };

    prevBtn.onclick = function () {
        slider.scrollLeft -= slider.offsetWidth;
        setTimeout(updateActiveDot, 50);
    };

    dots.forEach((dot) => {
        dot.addEventListener("click", function () {
            const index = parseInt(this.dataset.index);
            slider.scrollLeft = slider.offsetWidth * index;
            updateActiveDot();
        });
    });

    slider.addEventListener("scroll", function () {
        updateActiveDot();
    });
});