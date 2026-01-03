// ^ Write your JavaScript code here
//~ 1 *//
//~ Scroll active *//
const links = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("section");
window.addEventListener("scroll", () => {
  let current = "";  
  for (let i = 0; i < sections.length; i++) {
    if (scrollY >= sections[i].offsetTop) {
      current = sections[i].id;
    }
  }
  for (let i = 0; i < links.length; i++) {
    links[i].classList.remove("text-primary", "font-bold");

    if (links[i].getAttribute("href") === `#${current}`) {
      links[i].classList.add("text-primary", "font-bold");
    }
  }
});
//~ End of Scroll active *//



//^ 2 *//
//^ Toggle Dark Mode *//
const themeToggleButton = document.getElementById("theme-toggle-button");
if (localStorage.getItem("darkMode") === "enabled") {
  document.documentElement.classList.add("dark");
} else {
  document.documentElement.classList.remove("dark");
}
themeToggleButton.addEventListener("click", () => {
  const isDark = document.documentElement.classList.toggle("dark");
  localStorage.setItem("darkMode", isDark ? "enabled" : "disabled");
});


//^ End of Toggle Dark Mode *//


//?  3    //
//?  Filter    //
const filterButtons = document.querySelectorAll(".portfolio-filter");
const portfolioItems = document.querySelectorAll(".portfolio-item");
for (const btn of filterButtons) {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    for (const b of filterButtons) {
      b.classList.remove("active");
    }
    btn.classList.add("active");
    for (const item of portfolioItems) {
      const category = item.dataset.category;
      if (filter === "all" || category === filter) {
        item.style.display = "block";
        setTimeout(() => {
          item.classList.remove("hide");
        }, 10);
      } else {
        item.classList.add("hide");
        setTimeout(() => {
          item.style.display = "none";
        }, 10); 
      }
    }
  });
}
//? End of Filter  ?//



//~4
//~ Testimonials Carousel *//
const cards = document.querySelectorAll(".testimonial-card");
const nextBtn = document.getElementById("next-testimonial");
const prevBtn = document.getElementById("prev-testimonial");
let index = 0;
nextBtn.onclick = () => {
  index++;
  if (index === cards.length) {
    index = 0;
  }
  cards[index].scrollIntoView({ behavior: "smooth", inline: "start" });
};
prevBtn.onclick = () => {
  index--;
  if (index < 0) {
    index = cards.length - 1;
  }
  cards[index].scrollIntoView({ behavior: "smooth", inline: "start" });
};
//~ End of Testimonials Carousel *//





//* 5 *//  
//* open settings sidebar *//  
const settingsToggle = document.getElementById("settings-toggle");
const settingsSidebar = document.getElementById("settings-sidebar");
const closeSettings = document.getElementById("close-settings");
let isOpen = false;

function openSidebar() {
  settingsSidebar.classList.remove("translate-x-full");
  isOpen = true;
}

function closeSidebar() {
  settingsSidebar.classList.add("translate-x-full");
  isOpen = false;
}
settingsToggle.addEventListener("click", () => {
  if (isOpen) {
    closeSidebar();
  } else {
    openSidebar();
  }
});
closeSettings.addEventListener("click", closeSidebar);

document.addEventListener("click", (e) => {
  if (
    isOpen &&
    !settingsSidebar.contains(e.target) &&
    !settingsToggle.contains(e.target)
  ) {
    closeSidebar();
  }
});
// Font //
const fontButtons = document.querySelectorAll(".font-option");
const body = document.body;
for (const btn of fontButtons) {
  btn.addEventListener("click", () => {
    const selectedFont = btn.dataset.font;
    body.classList.remove("font-alexandria", "font-tajawal", "font-cairo");
    body.classList.add(`font-${selectedFont}`);
    for (let i = 0; i < fontButtons.length; i++) {
      fontButtons[i].classList.remove("active");
    }
    btn.classList.add("active");
  });
}
// End of Font //

// Theme Colors *//
const colorButtons = document.querySelectorAll(".theme-color");
for (const btn of colorButtons) {
  btn.addEventListener("click", () => {
    const primaryColor = btn.dataset.primary;
    const secondaryColor = btn.dataset.secondary;

    document.documentElement.style.setProperty("--color-primary", primaryColor);
    document.documentElement.style.setProperty("--color-secondary", secondaryColor);
  });
}
// End of Theme Colors *//

//* end of open settings sidebar *//





//& 6 *//
//& Scroll to Top Button *//
const scrollBtn = document.getElementById("scroll-to-top");
window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    scrollBtn.classList.remove("opacity-0", "invisible");
  } else {
    scrollBtn.classList.add("opacity-0", "invisible");
  }
});
scrollBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

//* End of Scroll to Top Button *//





































































