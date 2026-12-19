import { loadingHandler, productFetch } from "./utils.js";

const productContainer = document.getElementById("product-container");
const categoriesContainer = document.getElementById("categories-container");

// Stores the products fetched from the database.
let products = [];

// Fetches products and categories, then selects the category
// specified in the URL or defaults to the first available category.
const fetchHandler = async () => {
  try {
    products = await productFetch();
    const categoriesResponse = await fetch(
      "https://bqpbxsyxslyednegacov.supabase.co/rest/v1/categories?select=*",
      {
        headers: {
          apikey: "sb_publishable_ktxKs7HPRQ2TLuXndm9hAg_Ls6AAIjJ",
          Authorization:
            "Bearer sb_publishable_ktxKs7HPRQ2TLuXndm9hAg_Ls6AAIjJ",
        },
      },
    );
    const categoriesData = await categoriesResponse.json();

    const selectedCategory = location.search
      .replace("?", "")
      .split("-")
      .join(" ")
      .split("=")[1];

    const findcategory = await categoriesData.find((category) => {
      return category.name === selectedCategory;
    });

    showCategories(
      categoriesData,
      findcategory?.id ? findcategory.id : categoriesData[0].id,
    );
    showProduct(findcategory?.id ? findcategory.id : categoriesData[0].id);
  } finally {
    loadingHandler();
  }
};

// Filters products by category and renders the matching product cards.
window.showProduct = (categoryId) => {
  productContainer.textContent = "";
  const findProducts = products.filter((product) => {
    return product.category_id === categoryId;
  });

  findProducts.forEach((product) => {
    productContainer.insertAdjacentHTML(
      "beforeend",
      `
      <div
        class="group rounded-2xl overflow-hidden bg-elevated-cards border border-primary/15 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
        <div class="relative overflow-hidden h-74">
            <img
            class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            src="../asset/img/product-img/${product.image_url}"
            alt=""
            />
            <div
            class="absolute inset-0 flex items-center justify-center opacity-100 group-hover:opacity-0 transition-opacity duration-300 bg-background/52"
            >
            </div>
            ${product.is_best_seller ? '<span class="absolute top-3 left-3 text-xs text-background bg-primary font-dmmono px-2.5 py-1 rounded-full font-medium">Best Seller</span>' : ""}
        </div>
        <div class="p-4">
            <h3 class="text-primary-text font-semibold mb-1 text-sm">
            ${product.name}
            </h3>
            <p
            class="text-xs leading-relaxed mb-3 line-clamp-2 text-secondary-text"
            >
            ${product.description}
            </p>
            <div class="flex items-center justify-between">
            <span class="font-dmmono text-sm font-bold text-primary"
                >$${product.price}</span
            >
            <button
                onclick='showProductModal("${product.id}")'
                class="text-xs px-3 py-1.5 rounded-full font-medium transition-all hover:opacity-80 bg-primary/15 text-primary border border-primary/25"
            >
                +add
            </button>
            </div>
        </div>
        </div>

        `,
    );
  });
};

// Displays all available categories and highlights the selected category.
const showCategories = (categories, categoryId) => {
  categories.forEach((category) => {
    categoriesContainer.insertAdjacentHTML(
      "beforeend",
      `
      <button onclick="showProduct('${category.id}')" class="${categoryId === category.id ? "px-4 py-2 rounded-full text-sm font-medium transition-all bg-primary text-background" : "px-4 py-2 rounded-full text-sm font-medium transition-all bg-transparent text-secondary-text border border-primary/15 hover:bg-primary hover:text-background"}">
        ${category.name}
      </button>
      `,
    );
  });

  const categoryBtns = categoriesContainer.querySelectorAll("button");
  categoryBtns.forEach((btn) => {
    // Updates the active category button and synchronizes the selected category with the URL.
    btn.addEventListener("click", () => {
      categoryBtns.forEach((btn) => {
        btn.className =
          "px-4 py-2 rounded-full text-sm font-medium transition-all bg-transparent text-secondary-text border border-primary/15 hover:bg-primary hover:text-background";
      });
      btn.className =
        "px-4 py-2 rounded-full text-sm font-medium transition-all bg-primary text-background";

      window.history.replaceState(
        null,
        "",
        `?category=${btn.textContent.trim().split(" ").join("-")}`,
      );
    });
  });
};

window.addEventListener("load", fetchHandler);
