// Chefs Slider
$(document).ready(function () {
  $('.chefs-slider').slick({
    dots: true,
    infinite: false,
    speed: 300,
    arrows: true,
    prevArrow: '<span class="prev-arrow"><i class="fa-solid fa-arrow-left"></i></span>',
    nextArrow: '<span class="next-arrow"><i class="fa-solid fa-arrow-right"></i></span>',
    slidesToShow: 4,
    slidesToScroll: 4,
    responsive: [
      {
        breakpoint: 1250,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3
        }
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2
        }
      },
      {
        breakpoint: 560,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  });
});

// Blog Grid Carousel
$(document).ready(function () {
  $('.blog-carousel').slick({
    rows: 2,
    dots: true,
    customPaging: function (slider, i) {
      var thumb = $(slider.$slides[i]).data();
      return '<a class="dot">' + (i + 1) + '</a>';
    },
    infinite: false,
    speed: 300,
    arrows: true,
    prevArrow: '<span class="blog-prev"><i class="fa-solid fa-angle-left"></i></span>',
    nextArrow: '<span class="blog-next"><i class="fa-solid fa-angle-right"></i></span>',
    slidesToShow: 3,
    slidesToScroll: 3,
    responsive: [
      {
        breakpoint: 1022,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
        }
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  });
});

//On mobile devices the navbar closes on scrolling 
document.addEventListener("scroll", function () {
  var navbarCollapse = document.querySelector(".navbar-collapse");

  if (navbarCollapse.classList.contains("show")) {
    var bsCollapse = new bootstrap.Collapse(navbarCollapse, {
      toggle: false
    });
    bsCollapse.hide();
  }
});

//On larger devices fixed navabar is added while scrolling
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', function () {

  if (window.innerWidth > 992) {
    if (window.scrollY > 0) {
      navbar.classList.add('fixed-navbar');
    } else {
      navbar.classList.remove('fixed-navbar');
    }
  } else if (this.window.innerWidth < 991) {
    navbar.classList.remove('fixed-navbar');
  }
});

// Lightbox Image Gallery
document.addEventListener('DOMContentLoaded', () => {
  // --- Create LightBox
  const galleryGrid = document.querySelector(".gallery-grid");
  const links = galleryGrid.querySelectorAll("a");
  const imgs = galleryGrid.querySelectorAll("img");
  const lightboxModal = document.getElementById("lightbox-modal");
  const bsModal = new bootstrap.Modal(lightboxModal);
  const modalBody = lightboxModal.querySelector(".lightbox-content");

  function createCaption(caption) {
    return `<div class="carousel-caption d-none d-md-block">
    <h4 class="m-0">${caption}</h4>
  </div>`;
  }

  function createIndicators(img) {
    let markup = "", i, len;

    const countSlides = links.length;
    const parentCol = img.closest('.col');
    const curIndex = [...parentCol.parentElement.children].indexOf(parentCol);

    for (i = 0, len = countSlides; i < len; i++) {
      markup += `
    <button type="button" data-bs-target="#lightboxCarousel"
      data-bs-slide-to="${i}"
      ${i === curIndex ? 'class="active" aria-current="true"' : ''}
      aria-label="Slide ${i + 1}">
    </button>`;
    }

    return markup;
  }

  function createSlides(img) {
    let markup = "";
    const currentImgSrc = img.closest('.gallery-item').getAttribute("href");

    for (const img of imgs) {
      const imgSrc = img.closest('.gallery-item').getAttribute("href");
      const imgAlt = img.getAttribute("alt");

      markup += `
    <div class="carousel-item${currentImgSrc === imgSrc ? " active" : ""}">
      <img class="d-block img-fluid w-100" src=${imgSrc} alt="${imgAlt}">
      ${imgAlt ? createCaption(imgAlt) : ""}
    </div>`;
    }

    return markup;
  }

  function createCarousel(img) {
    const markup = `
  <!-- Lightbox Carousel -->
  <div id="lightboxCarousel" class="carousel slide carousel-fade" data-bs-ride="true">
    <!-- Indicators/dots -->
    <div class="carousel-indicators">
      ${createIndicators(img)}
    </div>
    <!-- Wrapper for Slides -->
    <div class="carousel-inner justify-content-center mx-auto">
      ${createSlides(img)}
    </div>
    <!-- Controls/icons -->
    <button class="carousel-control-prev" type="button" data-bs-target="#lightboxCarousel" data-bs-slide="prev">
      <span class="carousel-control-prev-icon" aria-hidden="true"></span>
      <span class="visually-hidden">Previous</span>
    </button>
    <button class="carousel-control-next" type="button" data-bs-target="#lightboxCarousel" data-bs-slide="next">
      <span class="carousel-control-next-icon" aria-hidden="true"></span>
      <span class="visually-hidden">Next</span>
    </button>
  </div>
  `;

    modalBody.innerHTML = markup;
  }

  for (const link of links) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const currentImg = link.querySelector("img");
      const lightboxCarousel = document.getElementById("lightboxCarousel");

      if (lightboxCarousel) {
        const parentCol = link.closest('.col');
        const index = [...parentCol.parentElement.children].indexOf(parentCol);

        const bsCarousel = new bootstrap.Carousel(lightboxCarousel);
        bsCarousel.to(index);
      } else {
        createCarousel(currentImg);
      }

      bsModal.show();
    });
  }

  // --- Support Fullscreen
  const fsEnlarge = document.querySelector(".btn-fullscreen-enlarge");
  const fsExit = document.querySelector(".btn-fullscreen-exit");

  function enterFS() {
    lightboxModal.requestFullscreen().then({}).catch(err => {
      alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
    });
    fsEnlarge.classList.toggle("d-none");
    fsExit.classList.toggle("d-none");
  }

  function exitFS() {
    document.exitFullscreen();
    fsExit.classList.toggle("d-none");
    fsEnlarge.classList.toggle("d-none");
  }

  fsEnlarge.addEventListener("click", (e) => {
    e.preventDefault();
    enterFS();
  });

  fsExit.addEventListener("click", (e) => {
    e.preventDefault();
    exitFS();
  });
})


document.addEventListener('DOMContentLoaded', () => {
  const scrollUpBtn = document.getElementById('scrollUpBtn');
  const circleProgress = document.querySelector('.circle-progress');

  const updateProgress = () => {
    const scrollPosition = window.scrollY;
    const documentHeight = document.body.scrollHeight - window.innerHeight;
    const scrollPercentage = (scrollPosition / documentHeight) * 100;

    if (scrollPosition > 100) {
      scrollUpBtn.style.opacity = 1;
    } else {
      scrollUpBtn.style.opacity = 0;
    }

    const circumference = 283;
    const offset = circumference - (scrollPercentage / 100) * circumference;
    circleProgress.style.strokeDashoffset = offset;
  };

  window.addEventListener('scroll', updateProgress);

  scrollUpBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
});

// 
// var loader = document.querySelector("#loader")
// setTimeout(function () {
//   loader.style.top = "-100%"
// }, 3000)