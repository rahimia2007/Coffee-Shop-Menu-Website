import {
  productFetch,
  saveCartInLocalStorage,
  getCartFromLocalStorage,
  cart,
} from "./utils.js";

const productModal = document.getElementById("product-modal");
const productModalCloseBtn = document.getElementById("product-modal-close");
const productPageBg = document.getElementById("product-page-bg");
const productPageImg = document.getElementById("product-page-img");
const productPageTitle = document.getElementById("product-page-title");
const productPagePrice = document.getElementById("product-page-price");
const productPageDescription = document.getElementById(
  "product-page-description",
);
const productPageIncreaseBtn = document.getElementById(
  "product-page-increase-btn",
);
const productPageReductionBtn = document.getElementById(
  "product-page-reduction-btn",
);
const productPageNumber = document.getElementById("product-page-number");
const addToCartBtn = document.getElementById("add-to-cart-btn");
const addToCartTotalPrice = document.getElementById("add-to-cart-total-price");
const sizeBtns = document.querySelectorAll("#size-btn-wrapper button");

let productSize = "Regular";
let productShow = null;

// Fetches product data from Supabase for use in the product modal.
const products = await productFetch();

// Finding a product and displaying its information in a modal.
window.showProductModal = (productId) => {
  productSize = "Regular";
  productShow = products.find((product) => product.id === productId);

  if (productShow) {
    productModal.classList.remove("hidden");

    productPageImg.setAttribute(
      "src",
      `/asset/img/product-img/${productShow.image_url}`,
    );
    productPageTitle.textContent = productShow.name;
    productPageDescription.textContent = productShow.description;
    productPagePrice.textContent = productShow.price;
    addToCartBtn.setAttribute(
      "onclick",
      `addToCart(${JSON.stringify(productShow)})`,
    );

    sizeBtns.forEach((sizeBtn) => {
      sizeBtn.className =
        "py-2.5 rounded-xl text-sm font-medium transition-all bg-cards text-secondary-text";
    });

    sizeBtns[1].className =
      "py-2.5 rounded-xl text-sm font-medium transition-all bg-primary text-background";

    productPageNumber.textContent = showProductCount();

    addToCartTotalPrice.textContent = (
      Number(productShow.price) * showProductCount()
    ).toFixed(2);
  }
};

// Closes the product details modal.
const hideProductModal = () => {
  productModal.classList.add("hidden");
};

// Increase product quantity in the shopping cart
const increaseNumberProductPage = () => {
  let productPrice = 0;

  if (productSize === "Small") {
    productPrice = +productShow.price - 0.5;
  } else if (productSize === "Large") {
    productPrice = +productShow.price + 0.75;
  } else {
    productPrice = productShow.price;
  }

  if (productPageNumber.textContent <= 9) {
    productPageNumber.textContent = Number(productPageNumber.textContent) + 1;
    addToCartTotalPrice.textContent = (
      productPrice * Number(productPageNumber.textContent)
    ).toFixed(2);
  }
};

// Decrease product quantity in the shopping cart
const reductionNumberProductPage = () => {
  let productPrice = 0;

  if (productSize === "Small") {
    productPrice = +productShow.price - 0.5;
  } else if (productSize === "Large") {
    productPrice = +productShow.price + 0.75;
  } else {
    productPrice = productShow.price;
  }

  if (productPageNumber.textContent != 1) {
    productPageNumber.textContent = Number(productPageNumber.textContent) - 1;
    addToCartTotalPrice.textContent = (
      productPrice * Number(productPageNumber.textContent)
    ).toFixed(2);
  }
};

// Checking for the product's presence in the shopping cart, and adding or updating it.
window.addToCart = (product) => {
  let count = 0;
  const isInCart = cart.some((productInCart) => {
    count = count + 1;

    return (
      productInCart.id === product.id && productInCart.size === productSize
    );
  });

  let productPrice = product.price;

  if (productSize === "Small") {
    productPrice = +product.price - 0.5;
  } else if (productSize === "Large") {
    productPrice = +product.price + 0.75;
  }

  if (isInCart) {
    cart[count - 1].quantity = productPageNumber.textContent;
  } else {
    const newProduct = {
      id: product.id,
      name: product.name,
      price: Number(productPrice).toFixed(2),
      image_url: product.image_url,
      quantity: productPageNumber.textContent,
      size: productSize,
    };
    cart.push(newProduct);
  }
  saveCartInLocalStorage(cart);
};

window.addEventListener("load", getCartFromLocalStorage);
productModalCloseBtn.addEventListener("click", hideProductModal);
productPageBg.addEventListener("click", hideProductModal);
productPageIncreaseBtn.addEventListener("click", increaseNumberProductPage);
productPageReductionBtn.addEventListener("click", reductionNumberProductPage);

// Updates the displayed price and selected size when a size option is clicked.
sizeBtns.forEach((sizeBtn) => {
  sizeBtn.addEventListener("click", async () => {
    let showProduct = products.find((product) => product.id == productShow.id);

    if (sizeBtn.textContent.includes("Small")) {
      productSize = "Small";
      addToCartTotalPrice.textContent = (
        (showProduct.price - 0.5) *
        showProductCount()
      ).toFixed(2);
    } else if (sizeBtn.textContent.includes("Large")) {
      productSize = "Large";
      addToCartTotalPrice.textContent = (
        (+showProduct.price + 0.75) *
        showProductCount()
      ).toFixed(2);
    } else {
      productSize = "Regular";
      addToCartTotalPrice.textContent = (
        Number(showProduct.price) * showProductCount()
      ).toFixed(2);
    }

    sizeBtns.forEach((sizeBtn) => {
      sizeBtn.className =
        "py-2.5 rounded-xl text-sm font-medium transition-all bg-cards text-secondary-text";
    });
    sizeBtn.className =
      "py-2.5 rounded-xl text-sm font-medium transition-all bg-primary text-background";

    productPageNumber.textContent = showProductCount();
  });
});

// Displays the existing cart quantity for the selected product and size.
// Defaults to 1 if the product is not already in the cart.
const showProductCount = () => {
  const findProduct = cart.find((product) => {
    return product.id === productShow.id && product.size === productSize;
  });
  if (findProduct) {
    return findProduct.quantity;
  } else {
    return 1;
  }
};
export { cart };
