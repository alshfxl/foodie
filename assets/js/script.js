'use strict';



/**
 * navbar toggle
 */

const navbar = document.querySelector("[data-navbar]");
const navbarLinks = document.querySelectorAll("[data-nav-link]");
const menuToggleBtn = document.querySelector("[data-menu-toggle-btn]");

menuToggleBtn.addEventListener("click", function () {
  navbar.classList.toggle("active");
  this.classList.toggle("active");
});

for (let i = 0; i < navbarLinks.length; i++) {
  navbarLinks[i].addEventListener("click", function () {
    navbar.classList.toggle("active");
    menuToggleBtn.classList.toggle("active");
  });
}



/**
 * header sticky & back to top
 */

const header = document.querySelector("[data-header]");
const backTopBtn = document.querySelector("[data-back-top-btn]");

window.addEventListener("scroll", function () {
  if (window.scrollY >= 100) {
    header.classList.add("active");
    backTopBtn.classList.add("active");
  } else {
    header.classList.remove("active");
    backTopBtn.classList.remove("active");
  }
});



/**
 * search box toggle
 */

const searchBtn = document.querySelector("[data-search-btn]");
const searchContainer = document.querySelector("[data-search-container]");
const searchSubmitBtn = document.querySelector("[data-search-submit-btn]");
const searchCloseBtn = document.querySelector("[data-search-close-btn]");

const searchBoxElems = [searchBtn, searchSubmitBtn, searchCloseBtn];

for (let i = 0; i < searchBoxElems.length; i++) {
  searchBoxElems[i].addEventListener("click", function () {
    searchContainer.classList.toggle("active");
    document.body.classList.toggle("active");
  });
}



/**
 * move cycle on scroll
 */


// 5
const text = "Supper delicious Burger in town!";
const typing = document.querySelector('.hero-title');
let i = 0;

function typeEffect() {
  if (i < text.length) {
    typing.textContent += text.charAt(i);
    i++;
    setTimeout(typeEffect, 100);
  }
}
window.addEventListener('load', typeEffect);



// 6

const filterButtons = document.querySelectorAll('.filter-btn');
const foodCards = document.querySelectorAll('.food-menu-card');

filterButtons.forEach(button => {
  button.addEventListener('click', () => {
    // Меняем активную кнопку
    filterButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');

    const category = button.getAttribute('data-filter');

    foodCards.forEach(card => {
      // Проверяем категорию
      if (category === 'all' || card.getAttribute('data-category') === category) {
        // Показываем карточку с плавным появлением
        card.style.display = 'block';
        setTimeout(() => {
          card.style.opacity = '1';
          card.style.transform = 'scale(1)';
        }, 10);
      } else {
        // Плавно скрываем и убираем из потока
        card.style.opacity = '0';
        card.style.transform = 'scale(0.9)';
        setTimeout(() => {
          card.style.display = 'none';
        }, 300);
      }
    });
  });
});


// 7
const form = document.querySelector('.footer-form');
const message = document.getElementById('formMessage');

form.addEventListener('submit', function (e) {
  e.preventDefault(); // чтобы страница не перезагружалась

  // Проверка заполненности всех полей
  const inputs = form.querySelectorAll('.input-field');
  let valid = true;

  inputs.forEach(input => {
    if (!input.value.trim()) valid = false;
  });

  if (valid) {
    // Показать сообщение об успехе
    message.textContent = "Thank you! Your request has been successfully submitted.";
    message.className = "form-message success show";

    // Очистить форму
    form.reset();

    // Убрать сообщение через 4 секунды
    setTimeout(() => {
      message.classList.remove('show');
    }, 4000);
  } else {
    // Ошибка
    message.textContent = "Please fill in all fields.";
    message.className = "form-message error show";

    setTimeout(() => {
      message.classList.remove('show');
    }, 4000);
  }
});

// 8

const zoomImgs = document.querySelectorAll(".img-hover-zoom");
  zoomImgs.forEach(img => {
    img.addEventListener("mouseenter", () => {
      img.style.transition = "transform 0.3s ease";
      img.style.transform = "scale(1.1)";
    });
    img.addEventListener("mouseleave", () => {
      img.style.transform = "scale(1)";
    });
  });

  // 9
  const cards = document.querySelectorAll(".food-menu-card");
  cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = "scale(1.05)";
      card.style.boxShadow = "0 8px 20px rgba(0,0,0,0.15)";
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "scale(1)";
      card.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
    });
  });