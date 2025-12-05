/**
 * Hero Slider - 이미지 슬라이드 기능
 */

let heroSliderInterval = null;

/**
 * Hero 슬라이더 시작 (외부 호출용)
 */
function startHeroSlider() {
  // 이미 실행 중이면 중복 방지
  if (heroSliderInterval) return;
  
  const slides = document.querySelectorAll('.hero__slide');
  if (slides.length <= 1) return;
  
  let currentSlide = 0;
  const slideInterval = 3000; // 3초
  
  heroSliderInterval = setInterval(function() {
    slides[currentSlide].classList.remove('hero__slide--active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('hero__slide--active');
  }, slideInterval);
}
