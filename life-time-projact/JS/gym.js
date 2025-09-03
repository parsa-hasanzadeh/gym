const gymSlides = document.querySelectorAll('.about-gym .slides img');
let gymIndex = 0;

document.querySelector('.about-gym .next').addEventListener('click', () => {
  gymSlides[gymIndex].classList.remove('active');
  gymIndex = (gymIndex + 1) % gymSlides.length;
  gymSlides[gymIndex].classList.add('active');
});

document.querySelector('.about-gym .prev').addEventListener('click', () => {
  gymSlides[gymIndex].classList.remove('active');
  gymIndex = (gymIndex - 1 + gymSlides.length) % gymSlides.length;
  gymSlides[gymIndex].classList.add('active');
});
