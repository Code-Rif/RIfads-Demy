
// Carousel class with dot indicators
class Carousel {
	constructor(carouselSelector) {
		this.carousel = document.querySelector(carouselSelector);
		this.track = this.carousel.querySelector('.carousel-track');
		this.slides = this.track.querySelectorAll('.slide');
		this.totalSlides = this.slides.length;
		this.currentSlide = 0;
		this.dots = [];
		this.createDots();
		this.attachEvents();
		this.update();
		this.autoSlide = setInterval(() => this.moveSlide(1), 4500);
	}

	createDots() {
		const dotsContainer = document.createElement('div');
		dotsContainer.className = 'carousel-dots';
		for (let i = 0; i < this.totalSlides; i++) {
			const dot = document.createElement('button');
			dot.className = 'carousel-dot';
			dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
			dot.addEventListener('click', () => this.goToSlide(i));
			dotsContainer.appendChild(dot);
		}
		this.carousel.appendChild(dotsContainer);
		this.dots = Array.from(dotsContainer.children);
		this.updateDots();
	}

	updateDots() {
		this.dots.forEach((dot, i) => {
			dot.classList.toggle('active', i === this.currentSlide);
		});
	}

	attachEvents() {
		const prevBtn = this.carousel.querySelector('.c-btn.prev');
		const nextBtn = this.carousel.querySelector('.c-btn.next');
		if (prevBtn) prevBtn.addEventListener('click', () => this.moveSlide(-1));
		if (nextBtn) nextBtn.addEventListener('click', () => this.moveSlide(1));
	}

	moveSlide(dir) {
		this.currentSlide = (this.currentSlide + dir + this.totalSlides) % this.totalSlides;
		this.update();
	}

	goToSlide(i) {
		this.currentSlide = Math.max(0, Math.min(this.totalSlides - 1, i));
		this.update();
	}

	update() {
		if (this.track) {
			this.track.style.transform = `translateX(-${this.currentSlide * 100}%)`;
		}
		this.updateDots();
	}
}

// Backwards-compatible setup for main.js
export function setupCarousel() {
	const carouselEl = document.querySelector('.carousel');
	if (!carouselEl) return;
	if (!window.carousel) {
		window.carousel = new Carousel('.carousel');
	}
}
