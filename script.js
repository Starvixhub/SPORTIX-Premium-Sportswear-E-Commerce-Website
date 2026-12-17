const cartCount = document.getElementById('cart-count');
const cartTop = document.getElementById('cart-count-top');
const toast = document.getElementById('toast');
let cart = 0;
let toastTimer;

function notify(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
}

function addToCart(productName) {
  cart += 1;
  cartCount.textContent = cart;
  cartTop.textContent = cart;
  notify(`${productName} added to your cart`);
}

document.querySelectorAll('.quick-add').forEach(button => {
  button.addEventListener('click', () => {
    const product = button.closest('.product-card');
    addToCart(product.dataset.name);
  });
});

document.querySelectorAll('.wishlist').forEach(button => {
  button.addEventListener('click', () => {
    button.classList.toggle('selected');
    button.textContent = button.classList.contains('selected') ? '♥' : '♡';
    notify(button.classList.contains('selected') ? 'Added to your wishlist' : 'Removed from your wishlist');
  });
});

document.querySelectorAll('.category').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.category').forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.category;
    let visible = 0;
    document.querySelectorAll('.product-card').forEach(card => {
      const show = category === 'All' || card.dataset.category === category;
      card.hidden = !show;
      if (show) visible++;
    });
    document.getElementById('empty-state').hidden = visible !== 0;
    document.querySelectorAll('.products-section h2').forEach((heading, index) => {
      heading.textContent = category === 'All' ? (index === 0 ? 'Best Sellers' : 'Latest Products') : category;
    });
    document.getElementById('products').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

document.getElementById('search-form').addEventListener('submit', event => {
  event.preventDefault();
  const query = document.getElementById('search-input').value.trim().toLowerCase();
  let visible = 0;
  document.querySelectorAll('.product-card').forEach(card => {
    const show = !query || card.dataset.name.toLowerCase().includes(query) || card.dataset.category.toLowerCase().includes(query);
    card.hidden = !show;
    if (show) visible++;
  });
  document.querySelectorAll('.category').forEach(item => item.classList.remove('active'));
  document.getElementById('empty-state').hidden = visible !== 0;
  document.querySelectorAll('.products-section h2').forEach((heading, index) => {
    heading.textContent = query ? `Search: ${query}` : (index === 0 ? 'Best Sellers' : 'Latest Products');
  });
  document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('view-all').addEventListener('click', event => {
  event.preventDefault();
  document.querySelectorAll('.product-card').forEach(card => card.hidden = false);
  document.getElementById('empty-state').hidden = true;
  document.querySelectorAll('.products-section h2').forEach((heading, index) => {
    heading.textContent = index === 0 ? 'Best Sellers' : 'Latest Products';
  });
  document.querySelectorAll('.category').forEach(item => item.classList.remove('active'));
  document.querySelector('.category[data-category="All"]').classList.add('active');
});

document.getElementById('cart-button').addEventListener('click', () => notify(`Your cart has ${cart} item${cart === 1 ? '' : 's'}`));
document.querySelector('.cart-mini').addEventListener('click', () => notify(`Your cart has ${cart} item${cart === 1 ? '' : 's'}`));

document.getElementById('menu-toggle').addEventListener('click', () => {
  document.getElementById('nav-bar').classList.toggle('open');
});

document.getElementById('newsletter-form').addEventListener('submit', event => {
  event.preventDefault();
  notify('Thanks for subscribing!');
  event.target.reset();
});

let activeSlide = 0;
const dots = [...document.querySelectorAll('.dot')];
function setSlide(index) {
  activeSlide = (index + dots.length) % dots.length;
  dots.forEach((dot, i) => dot.classList.toggle('active', i === activeSlide));
  const photo = document.querySelector('.hero-photo');
  photo.style.filter = `brightness(${activeSlide === 1 ? '.72' : activeSlide === 2 ? '.96' : '.88'})`;
  document.querySelector('.hero-content .eyebrow').textContent = ['THE NEW PERFORMANCE COLLECTION', 'BUILT TO PUSH YOUR LIMITS', 'FIND YOUR EVERYDAY EDGE'][activeSlide];
}
document.querySelector('.slider-arrow.prev').addEventListener('click', () => setSlide(activeSlide - 1));
document.querySelector('.slider-arrow.next').addEventListener('click', () => setSlide(activeSlide + 1));
dots.forEach((dot, i) => dot.addEventListener('click', () => setSlide(i)));
