const navLinks = document.querySelectorAll('.header nav a');
const products = document.querySelectorAll('.product');
const cartButtons = document.querySelectorAll('.product button');
const viewAllBtn = document.querySelector('.banner-content button');

let cartCount = 0;

function getProductCategory(productEl) {
  const title = productEl.querySelector('h2').textContent.toLowerCase();
  if (title.includes('bag')) return 'bags';
  if (title.includes('google') || title.includes('glass')) return 'googles';
  return 'other';
}

function filterProducts(category) {
  navLinks.forEach((link) => {
    const linkCat = link.textContent.trim().toLowerCase();
    link.classList.toggle('active', linkCat === category);
  });

  products.forEach((product) => {
    const match = category === 'all' || getProductCategory(product) === category;
    product.classList.toggle('hidden', !match);
  });
}

// Mặc định active mục All
filterProducts('all');

navLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const category = link.textContent.trim().toLowerCase();
    filterProducts(category);
  });
});

if (viewAllBtn) {
  viewAllBtn.addEventListener('click', () => {
    filterProducts('all');
  });
}

cartButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    cartCount += 1;
    const productName = btn.closest('.product').querySelector('h2').textContent;
    alert(`Đã thêm "${productName}" vào giỏ hàng! (Tổng: ${cartCount})`);
  });
});