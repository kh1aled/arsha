document.addEventListener('DOMContentLoaded', () => {
  const navMenu = document.getElementById('navMenu');
  const toggler = document.querySelector('.navbar-toggler i');
  const header = document.getElementById('header');

  if (navMenu) {
    const collapse = bootstrap.Collapse.getOrCreateInstance(navMenu, { toggle: false });

    // swap the hamburger / close icon as the menu opens & closes
    navMenu.addEventListener('show.bs.collapse', () => {
      if (toggler) {
        toggler.classList.remove('bi-list');
        toggler.classList.add('bi-x');
      }
    });
    navMenu.addEventListener('hide.bs.collapse', () => {
      if (toggler) {
        toggler.classList.remove('bi-x');
        toggler.classList.add('bi-list');
      }
    });

    // close the mobile menu once a nav link is tapped
    navMenu.querySelectorAll('.nav-link:not(.dropdown-toggle)').forEach((link) => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('show')) {
          collapse.hide();
        }
      });
    });
  }

  // clients logo carousel — continuous, responsive, pauses on hover
  const clientsEl = document.querySelector('.clients-swiper');
  if (clientsEl && window.Swiper) {
    new Swiper(clientsEl, {
      loop: true,
      speed: 3500,
      spaceBetween: 40,
      slidesPerView: 2,
      allowTouchMove: true,
      autoplay: {
        delay: 1,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
      },
      breakpoints: {
        0: { slidesPerView: 2, spaceBetween: 30 },
        576: { slidesPerView: 3, spaceBetween: 36 },
        768: { slidesPerView: 4, spaceBetween: 44 },
        992: { slidesPerView: 5, spaceBetween: 50 },
        1200: { slidesPerView: 6, spaceBetween: 60 },
      },
    });
  }

  const portfolioData = {
    all: [
      "./media/portfolio/portfolio-1.webp",
      "./media/portfolio/portfolio-2.webp",
      "./media/portfolio/portfolio-3.webp",
      "./media/portfolio/portfolio-4.webp",
      "./media/portfolio/portfolio-5.webp",
      "./media/portfolio/portfolio-6.webp",
      "./media/portfolio/portfolio-7.webp",
      "./media/portfolio/portfolio-8.webp",
      "./media/portfolio/portfolio-9.webp",
    ],

    app: [
      "./media/portfolio/portfolio-1.webp",
      "./media/portfolio/portfolio-2.webp",
      "./media/portfolio/portfolio-3.webp",
    ],

    card: [
      "./media/portfolio/portfolio-4.webp",
      "./media/portfolio/portfolio-5.webp",
      "./media/portfolio/portfolio-6.webp",
      "./media/portfolio/portfolio-7.webp",
    ],

    web: [
      "./media/portfolio/portfolio-8.webp",
      "./media/portfolio/portfolio-9.webp",
    ]
  };

  const container = document.getElementById("portfolioContainer");
  const buttons = document.querySelectorAll(".portfolio-filter button");

  function renderImages(category) {

    container.innerHTML = "";

    portfolioData[category].forEach(img => {

      container.innerHTML += `
            <div class="col-md-6 col-lg-4">
                <div class="portfolio-item">
                    <img src="${img}" class="img-fluid" alt="">
                </div>
            </div>
        `;

    });

  }

  buttons.forEach(button => {

    button.addEventListener("click", () => {

      buttons.forEach(btn => btn.classList.remove("active"));

      button.classList.add("active");

      renderImages(button.dataset.filter);

    });

  });

  renderImages("all");

  // subtle shadow on the fixed header once the page scrolls
  const toggleHeaderShadow = () => {
    if (!header) return;
    header.classList.toggle('header-scrolled', window.scrollY > 20);
  };
  toggleHeaderShadow();
  window.addEventListener('scroll', toggleHeaderShadow);
});