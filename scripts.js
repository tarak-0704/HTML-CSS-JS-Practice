const dotsContainer = document.querySelector('.dots-contain');
const nextbutton = document.querySelector('.next');
const prevbutton = document.querySelector('.prev');
const slides = document.querySelectorAll('.slide');

slides.forEach(slide => {
    const dot = document.createElement('button');
    dot.classList.add('dot');
    dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');
dots[0].classList.add('active-dot');

const updateDots = (targetIndex) =>{
    dots.forEach(dot => {
        dot.classList.remove('active-dot');
    });

    dots[targetIndex].classList.add('active-dot');
}


nextbutton.addEventListener('click',()=>{
    const currentSlide = document.querySelector('.active-slide');
    const currentIndex = Array.from(slides).indexOf(currentSlide);

    let nextIndex = currentIndex +1;

    if(nextIndex === slides.length){
        nextIndex = 0;
    }

    const nextSlide = slides[nextIndex];

    currentSlide.classList.remove('active-slide');
    nextSlide.classList.add('active-slide');

    updateDots(nextIndex);
});

prevbutton.addEventListener('click',()=>{
    const currentSlide = document.querySelector('.active-slide');
    const currentIndex = Array.from(slides).indexOf(currentSlide);

    let prevIndex = currentIndex -1;

    if(prevIndex < 0){
        prevIndex = slides.length -1;
    }

    const prevSlide = slides[prevIndex];

    currentSlide.classList.remove('active-slide');
    prevSlide.classList.add('active-slide');

    updateDots(prevIndex);
});

setInterval(()=>{
    nextbutton.click();
},3000);