const germanyBtn = document.getElementById("germany-btn");
const englandBtn = document.getElementById("england-btn");
const franceBtn = document.getElementById("france-btn");

const germanyData = [
  { 
    img: "02.jpg", 
    name: "Курт Вернер",
    title: "Над городом",
    details: "Цветная литография (40х60)",
    price: "16 000 руб"
  },
  { 
    img: "02-1.jpg",
    name: "Макс Рихтер",
    title: "Птенцы",
    details: "Холст, масло (50х80) ",
    price: "14 500 руб"
  },
    { 
    img: "02-2.jpg",
    name: "Мартин Майер",
    title: "Среди листьев",
    details: "Цветная литография (40х60) ",
    price: "20 000 руб"
  },
    { 
    img: "02-3.jpg",
    name: "Герман Беккер",
    title: "Яркая птица",
    details: "Цветная литография (40х60) ",
    price: "13 000 руб"
  },
    { 
    img: "02-4.jpg",
    name: "Вульф Бауэр",
    title: "Дятлы",
    details: "Бумага, акрил (50х80)  ",
    price: "20 000 руб"
  },
      { 
    img: "02-5.jpg",
    name: "Вальтер Хартманн",
    title: "Большие воды",
    details: "Бумага, акрил (50х80)   ",
    price: "23 000 руб"
  },
  
];

const englandData = [
  { 
    img: "01.jpg",
    name: "Пол Смит",
    title: "Дикий зверь",
    details: "Акварель, бумага (50х80)",
    price: "19 500 руб"
  },
  { 
    img: "01-1.jpg",
    name: "Джон Уайт",
    title: "Скалистый берег",
    details: "Цветная литография (40х60) ",
    price: "17 500 руб"
  },
    { 
    img: "01-2.jpg",
    name: "Джим Уотсон",
    title: "Река и горы",
    details: "Акварель, бумага (50х80) ",
    price: "20 500 руб"
  },
    { 
    img: "01-3.jpg",
    name: "Юджин Зиллион",
    title: "Белый попугай",
    details: "Цветная литография (40х60)",
    price: "15 500 руб"
  },
    { 
    img: "01-4.jpg",
    name: "Эрик Гиллман",
    title: "Ночная рыба",
    details: "Бумага, акрил (50х80) ",
    price: "12 500 руб"
  },
    { 
    img: "01-5.jpg",
    name: "Альфред Барр",
    title: "Рыжий кот",
    details: "Цветная литография (40х60)",
    price: "21 000 руб"
  },
];
const franceData = [
  { 
    img: "03.jpg",
    name: "Марсель Руссо",
    title: "Охота Амура",
    details: "Холст, масло (50х80)",
    price: "14 500 руб"
  },
  { 
    img: "03-1.jpg",
    name: "Анри Селин",
    title: "Дама с собачкой",
    details: "Акрил, бумага (50х80)",
    price: "16 500 руб"
  },
  { 
    img: "03-2.jpg",
    name: "Франсуа Дюпон",
    title: "Процедура",
    details: "Цветная литография (40х60)",
    price: "20 000 руб"
  },
  { 
    img: "03-3.jpg",
    name: "Луи Детуш",
    title: "Роза",
    details: "Бумага, акрил (50х80)",
    price: "12 000 руб"
  },
  { 
    img: "03-4.jpg",
    name: "Франсуа Дюпон",
    title: "Птичья трапеза",
    details: "Цветная литография (40х60)",
    price: "22 500 руб"
  },
  { 
    img: "03-5.jpg",
    name: "Пьер Моранж",
    title: "Пейзаж с рыбой",
    details: "Цветная литография (40х60)",
    price: "20 000 руб"
  },
];

async function switchToCountry(data) {
  const items = document.querySelectorAll(".product-item");
  
  items.forEach(item => {
    item.querySelector(".replaceable-img").classList.add("fade-out");
    item.querySelectorAll(".replaceable-text").forEach(text => {
      text.classList.add("fade-out");
    });
  });

  await new Promise(resolve => setTimeout(resolve, 400));
  
  items.forEach((item, index) => {
    if (data[index]) {
      const img = item.querySelector(".replaceable-img");
      const texts = item.querySelectorAll(".replaceable-text");
      
      img.src = data[index].img;
      texts[0].textContent = data[index].name;
      texts[1].textContent = data[index].title;
      texts[2].textContent = data[index].details;
      texts[3].textContent = data[index].price;
    }
  });

  items.forEach(item => {
    const img = item.querySelector(".replaceable-img");
    const texts = item.querySelectorAll(".replaceable-text");
    
    img.classList.remove("fade-out");
    img.classList.add("fade-in");
    
    texts.forEach(text => {
      text.classList.remove("fade-out");
      text.classList.add("fade-in");
    });
  });


  setTimeout(() => {
    items.forEach(item => {
      item.querySelector(".replaceable-img").classList.remove("fade-in");
      item.querySelectorAll(".replaceable-text").forEach(text => {
        text.classList.remove("fade-in");
      });
    });
  }, 400);
}
germanyBtn.addEventListener("click", () => switchToCountry(germanyData));
englandBtn.addEventListener("click", () => switchToCountry(englandData));
franceBtn.addEventListener("click", () => switchToCountry(franceData));

window.addEventListener('DOMContentLoaded', () => {
  franceBtn.classList.add('active');
});
document.querySelectorAll('.product-buttons a').forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
    });
});
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      targetElement.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});
const exploreBtn = document.querySelector('.main2-content a[href="#reproductions?filter=france"]');

if (exploreBtn) {
  exploreBtn.addEventListener('click', (e) => {
    e.preventDefault();

    const reproductionsSection = document.getElementById('reproductions');
    if (reproductionsSection) {
      reproductionsSection.scrollIntoView({
        behavior: 'smooth', 
        block: 'start'      
      });

      setTimeout(() => {
        const franceBtn = document.getElementById('france-btn');
        if (franceBtn) {
          franceBtn.click();
        }
      }, 800); 
    }
  });
}
document.querySelector('.burger-menu').addEventListener('click', function() {
    document.querySelector('nav').classList.toggle('active');
});



let cart = [];


function updateCartModal() {
    const cartItems = document.getElementById('cartItems');
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Корзина пуста.</p>';
    } else {
        let html = '<ul>';
        cart.forEach(item => {
            html += `<li>${item.name} - ${item.price}</li>`;
        });
        html += '</ul>';
        cartItems.innerHTML = html;
    }
}




document.addEventListener('DOMContentLoaded', function() {
    
    document.querySelector('nav button').addEventListener('click', function() {
        document.getElementById('cartModal').style.display = 'block';
        updateCartModal();
    });

   
    document.querySelector('.close-modal').addEventListener('click', function() {
        document.getElementById('cartModal').style.display = 'none';
    });

   
    window.addEventListener('click', function(event) {
        if (event.target === document.getElementById('cartModal')) {
            document.getElementById('cartModal').style.display = 'none';
        }
    });

    document.getElementById('checkoutBtn').addEventListener('click', function() {
        alert('Заказ оформлен! Спасибо за покупку!');
        cart = []; 
        updateCartModal();
        document.getElementById('cartModal').style.display = 'none';
    });

    
    document.querySelectorAll('.product-item__chena a').forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const productItem = this.closest('.product-item');
            const product = {
                name: productItem.querySelector('h2').textContent,
                price: productItem.querySelector('.product-item__chena p').textContent
            };
            cart.push(product);
            updateCartModal();
            
           
            document.getElementById('cartModal').style.display = 'block';
        });
    });
});


function updateCartModal() {
    const cartItems = document.getElementById('cartItems');
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Корзина пуста.</p>';
    } else {
        let html = '<ul>';
        cart.forEach((item, index) => {
            html += `
                <li>
                    <div class="cart-item-header" onclick="toggleCartItem(${index})">
                        <span>${item.name} - ${item.price}</span>
                        <span class="cart-item-toggle">+</span>
                    </div>
                    <div class="cart-item-details" id="cart-item-details-${index}">
                        <p><strong>Название:</strong> ${item.title}</p>
                        <p><strong>Техника:</strong> ${item.details}</p>
                        <p><strong>Автор:</strong> ${item.name}</p>
                        <button onclick="removeFromCart(${index})" class="remove-btn">Удалить</button>
                    </div>
                </li>
            `;
        });
        html += '</ul>';
        cartItems.innerHTML = html;
    }
}

// Функция для переключения отображения деталей товара
function toggleCartItem(index) {
    const details = document.getElementById(`cart-item-details-${index}`);
    const toggle = document.querySelector(`#cart-item-details-${index}`).previousElementSibling.querySelector('.cart-item-toggle');
    
    details.classList.toggle('active');
    toggle.textContent = details.classList.contains('active') ? '−' : '+';
}

// Функция для удаления товара из корзины
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartModal();
}

// Обновите функцию добавления в корзину, чтобы она сохраняла все данные о товаре
document.querySelectorAll('.product-item__chena a').forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const productItem = this.closest('.product-item');
        const product = {
            name: productItem.querySelector('.replaceable-text:nth-of-type(1)').textContent,
            title: productItem.querySelector('h2').textContent,
            details: productItem.querySelector('.replaceable-text:nth-of-type(3)').textContent,
            price: productItem.querySelector('.product-item__chena p').textContent
        };
        cart.push(product);
        updateCartModal();
        document.getElementById('cartModal').style.display = 'block';
    });
});

