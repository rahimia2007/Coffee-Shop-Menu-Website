import { showSignInModal } from "./sign-in-modal.js";

const accessModal = document.getElementById("access-modal");
const accessModalIcon = document.getElementById("access-modal-icon");
const accessModalTitle = document.getElementById("access-modal-title");
const accessModalDescription = document.getElementById(
  "access-modal-description",
);

// Retrieve information for all products
const productFetch = async () => {
  const productResponse = await fetch(
    "https://bqpbxsyxslyednegacov.supabase.co/rest/v1/products?select=*",
    {
      headers: {
        apikey: "sb_publishable_ktxKs7HPRQ2TLuXndm9hAg_Ls6AAIjJ",
        Authorization: "Bearer sb_publishable_ktxKs7HPRQ2TLuXndm9hAg_Ls6AAIjJ",
      },
    },
  );
  return await productResponse.json();
};

const usersFetch = async () => {
  const userResponse = await fetch(
    `https://bqpbxsyxslyednegacov.supabase.co/rest/v1/users?select=*`,
    {
      headers: {
        apikey: "sb_publishable_ktxKs7HPRQ2TLuXndm9hAg_Ls6AAIjJ",
        Authorization: "Bearer sb_publishable_ktxKs7HPRQ2TLuXndm9hAg_Ls6AAIjJ",
      },
    },
  );

  return await userResponse.json();
};

// Display a temporary message to the user
const showAccessModal = (icon, title, description) => {
  accessModalIcon.textContent = `<i data-lucide=${icon} class='w-8 h-8 text-primary'></i>`;
  lucide.createIcons();
  accessModalTitle.textContent = title;
  accessModalDescription.textContent = description;
  accessModal.classList.remove("hidden");

  setTimeout(() => {
    accessModal.classList.add("hidden");
  }, 3000);
};

// Checking user login status
const isSignIn = async () => {
  const userIdCookies = document.cookie.split("; ");
  let userId = null;
  userIdCookies.some((userIdCookie) => {
    if (userIdCookie.includes("userId")) {
      userId = userIdCookie.slice(userIdCookie.indexOf("=") + 1);
      return true;
    }
  });

  const users = await usersFetch();

  const isUser = users.some((user) => {
    return user.id === userId;
  });

  if (isUser) {
    return userId;
  }
};

// Clears the user's authentication cookie
const logoutHandler = () => {
  document.cookie = `userId=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
  location.href = "";
};

// To check whether or not the user is logged in
const executeOrLogin = async (callback) => {
  if (await isSignIn()) {
    callback();
  } else {
    showSignInModal();
  }
};

// Hides the initial loading screen after the page content is ready.
const loadingHandler = () => {
  const loading = document.getElementById("loading");
  loading.classList.add("hidden");
};

// Recovering a saved shopping cart
const getCartFromLocalStorage = () => {
  const data = JSON.parse(localStorage.getItem("cart"));
  if (data) {
    return data;
  }
};

// Save cart changes
const saveCartInLocalStorage = (cart) => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

// This shopping cart should be used everywhere.
let cart = getCartFromLocalStorage() ?? [];

export {
  productFetch,
  usersFetch,
  showAccessModal,
  isSignIn,
  logoutHandler,
  executeOrLogin,
  loadingHandler,
  saveCartInLocalStorage,
  getCartFromLocalStorage,
  cart,
};
