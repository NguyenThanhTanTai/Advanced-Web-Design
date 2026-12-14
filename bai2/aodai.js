const addButtons = document.querySelectorAll(".add-btn");
const cartCount = document.getElementById("cart-count");
const searchInput = document.getElementById("search-input");
const products = document.querySelectorAll(".product");

let count = 0;

// Thêm vào giỏ hàng
addButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const productCard = button.parentElement;
        const name = productCard.querySelector("h3").textContent;
        const price = productCard.querySelector(".price").textContent;

        count++;
        cartCount.textContent = count;
        alert("Đã thêm: " + name + " (" + price + ") vào giỏ hàng!");
    });
});

// Tìm kiếm sản phẩm
searchInput.addEventListener("input", () => {
    const keyword = searchInput.value.toLowerCase();

    products.forEach((product) => {
        const name = product.querySelector("h3").textContent.toLowerCase();
        if (name.includes(keyword)) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }
    });
});