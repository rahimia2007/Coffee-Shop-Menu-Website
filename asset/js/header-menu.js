import { isSignIn, logoutHandler, usersFetch } from "./utils.js";

const menuToggle = document.getElementById("menu-toggle");
const mobileNav = document.getElementById("mobile-nav");
const showSignInBtns = document.querySelectorAll("#show-sign-in-btn");
const whenUserSignInBtn = document.getElementById("when-user-sign-in-btn");
const whenUserSignInName = document.getElementById("when-user-sign-in-name");
const whenUserSignInNameFirstLetterEls = document.querySelectorAll(
  "#when-user-sign-in-name-first-letter",
);
const userSignInInfo = document.getElementById("user-sign-in-info");
const userSignInNameEls = document.querySelectorAll("#user-sign-in-name");
const userSignInEmailEls = document.querySelectorAll("#user-sign-in-email");
const logoutBtns = document.querySelectorAll("#logout-btn");

const userMobileSignInInfo = document.getElementById(
  "user-mobile-sign-in-info",
);

// Handles opening and closing the mobile navigation menu.
const menuHandler = () => {
  if (mobileNav.className.includes("opacity-0")) {
    mobileNav.classList.remove("opacity-0");
    mobileNav.classList.add("opacity-100");
    mobileNav.classList.remove("h-0");
    mobileNav.classList.add("h-[300px]");
    mobileNav.classList.remove("-translate-y-96");
    mobileNav.classList.add("-translate-x-0");

    menuToggle.textContent = "";
    menuToggle.textContent = `<i data-lucide="x" class="w-4 h-4"></i>`;

    // For convert icons to SVG
    lucide.createIcons();
  } else {
    mobileNav.classList.add("opacity-0");
    mobileNav.classList.remove("opacity-100");
    mobileNav.classList.remove("h-[260px]");
    mobileNav.classList.add("h-0");
    mobileNav.classList.add("-translate-y-96");

    menuToggle.textContent = "";
    menuToggle.textContent = `<i data-lucide="menu" class="w-4 h-4"></i> `;

    // For convert icons to SVG
    lucide.createIcons();
  }
};

// Checks the user's authentication status when the page loads.
// If signed in, fetches and displays the user's account information.
window.addEventListener("load", async () => {
  const signInUserId = await isSignIn();

  if (signInUserId) {
    showSignInBtns[0].classList.remove("md:flex");
    showSignInBtns[1].classList.add("hidden");
    whenUserSignInBtn.classList.add("md:flex");
    userMobileSignInInfo.classList.remove("hidden");

    const users = await usersFetch();

    const findUser = users.find((user) => user.id === signInUserId);

    whenUserSignInName.textContent = findUser.full_name;
    whenUserSignInNameFirstLetterEls.forEach(
      (whenUserSignInNameFirstLetter) => {
        whenUserSignInNameFirstLetter.textContent = findUser.full_name.slice(
          0,
          1,
        );
      },
    );

    userSignInNameEls.forEach((userSignInNameEl) => {
      userSignInNameEl.textContent = findUser.full_name;
    });

    userSignInEmailEls.forEach((userSignInEmailEl) => {
      userSignInEmailEl.textContent = findUser.email;
    });
  }
});

// Registers logout event listeners for all logout buttons.
logoutBtns.forEach((logoutBtn) => {
  logoutBtn.addEventListener("click", logoutHandler);
});

// Toggles the visibility of the user's account information.
whenUserSignInBtn.addEventListener("click", () => {
  userSignInInfo.classList.toggle("hidden");
});

menuToggle.addEventListener("click", menuHandler);
