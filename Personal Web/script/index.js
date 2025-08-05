
document.addEventListener("DOMContentLoaded", function() {
   const NavToggleIcon = document.querySelector('.nav-toggle_icon');
   const Menu = document.querySelector('.nav-menu');
   const cover = document.querySelector('.cover');
   if (NavToggleIcon) {
     NavToggleIcon.addEventListener('click', function() {
       this.classList.toggle('nav-toggle_icon--open');
       Menu.classList.toggle('nav-menu--open');
       cover.classList.toggle('cover--show');
     });
   }
 });
 
document.addEventListener('DOMContentLoaded', function() {
  function setupTabs(listItemSelector, activeClass, contentShowClass) {
    const items = document.querySelectorAll(listItemSelector);
    let activeItem = document.querySelector(`.${activeClass}`);

    items.forEach(item => {
      item.addEventListener('click', function() {
        // Remove active class from current active item
        if (activeItem) {
          activeItem.classList.remove(activeClass);
        }

        // Get the content ID and the new content
        const contentId = this.getAttribute('data-content-id');
        const newContent = document.querySelector(contentId);

        // Remove content show class from current active content
        if (activeItem) {
          const activeContent = document.querySelector(`.${contentShowClass}`);
          if (activeContent) {
            activeContent.classList.remove(contentShowClass);
          }
        }

        // Add active class to clicked item and show new content
        this.classList.add(activeClass);
        if (newContent) {
          newContent.classList.add(contentShowClass);
        }

        activeItem = this;
      });
    });
  }

  // Initialize the setups
  setupTabs('.resume-list-left_item', 'resume-list-left_item--active', 'resume-content--show');
  setupTabs('.portfolio-list_item', 'portfolio-list_item--active', 'portfolio-content--show');
});
const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver(observerHandler, {
  threshold: 0.5
});

sections.forEach(section => observer.observe(section));

function observerHandler(entries) {
  entries.forEach(entry => {
    const navItem = document.querySelector(`.nav-menu_item[data-section="${entry.target.className}"]`);
    if (entry.isIntersecting) {
      document.querySelectorAll('.nav-menu_item').forEach(item => {
        item.classList.remove('nav-menu_item__active');
      });
      navItem.classList.add('nav-menu_item__active');
    }
  });
}
document.addEventListener("DOMContentLoaded", function() {
  const MenuItems = document.querySelectorAll('.nav-menu_item');
  const activeClass = 'nav-menu_item__active';
  let activeItem = document.querySelector(`.${activeClass}`);

  MenuItems.forEach(item => {
      item.addEventListener('click', function(e) {
          e.preventDefault();

          if (activeItem) {
              activeItem.classList.remove(activeClass);
          }

          item.classList.add(activeClass);
          activeItem = item;

          let sectionClass = item.dataset.section;
          let sectionElement = document.querySelector(`.${sectionClass}`);
          if (sectionElement) {
              let sectionOffsetTop = sectionElement.offsetTop;

              // محاسبه دقیق تر برای رسیدن به ابتدای سکشن
              let additionalOffset = 150; // مقدار قابل تنظیم؛ اگر لازم است عددی اضافه یا کم کنید

              window.scrollTo({
                  top: sectionOffsetTop - additionalOffset,
                  behavior: "smooth",
              });
          }
      });
  });
});

const ChangeThemeBtn = document.querySelector(".change_theme");
const lightmoode = `<svg  viewBox="0 0 24 24"><path d="M7 12c0 2.8 2.2 5 5 5s5-2.2 5-5-2.2-5-5-5S7 9.2 7 12zM12 9c1.7 0 3 1.3 3 3s-1.3 3-3 3-3-1.3-3-3S10.3 9 12 9zM13 5V3c0-.6-.4-1-1-1s-1 .4-1 1v2c0 .6.4 1 1 1S13 5.6 13 5zM19.1 4.9c-.4-.4-1-.4-1.4 0l-1.4 1.4c-.4.4-.4 1 0 1.4.2.2.5.3.7.3s.5-.1.7-.3l1.4-1.4C19.5 6 19.5 5.3 19.1 4.9zM21 11h-2c-.6 0-1 .4-1 1s.4 1 1 1h2c.6 0 1-.4 1-1S21.6 11 21 11zM17.7 16.2c-.4-.4-1-.4-1.4 0s-.4 1 0 1.4l1.4 1.4c.2.2.5.3.7.3s.5-.1.7-.3c.4-.4.4-1 0-1.4L17.7 16.2zM11 19v2c0 .6.4 1 1 1s1-.4 1-1v-2c0-.6-.4-1-1-1S11 18.4 11 19zM4.9 19.1c.2.2.5.3.7.3s.5-.1.7-.3l1.4-1.4c.4-.4.4-1 0-1.4s-1-.4-1.4 0l-1.4 1.4C4.5 18 4.5 18.7 4.9 19.1zM2 12c0 .6.4 1 1 1h2c.6 0 1-.4 1-1s-.4-1-1-1H3C2.4 11 2 11.4 2 12zM6.3 4.9c-.4-.4-1-.4-1.4 0s-.4 1 0 1.4l1.4 1.4C6.5 8 6.8 8.1 7.1 8.1S7.6 8 7.8 7.8c.4-.4.4-1 0-1.4L6.3 4.9z"/></svg>`;
const darkmoode = `<svg " viewBox="0 0 24 24"><path d="M12.3,4.9c0.4-0.2,0.6-0.7,0.5-1.1S12.2,3,11.7,3C6.8,3.1,3,7.1,3,12c0,5,4,9,9,9c3.8,0,7.1-2.4,8.4-5.9c0.2-0.4,0-0.9-0.4-1.2c-0.4-0.3-0.9-0.2-1.2,0.1c-1,0.9-2.3,1.4-3.7,1.4c-3.1,0-5.7-2.5-5.7-5.7C9.4,7.8,10.5,5.9,12.3,4.9zM15.1,17.4c0.5,0,1,0,1.4-0.1C15.3,18.4,13.7,19,12,19c-3.9,0-7-3.1-7-7c0-2.5,1.4-4.8,3.5-6c-0.7,1.1-1,2.4-1,3.8C7.4,14,10.9,17.4,15.1,17.4z"/></svg>`;
if(window.localStorage.getItem("theme")==="dark_theme"){
  document.documentElement.classList.add("dark_theme")
  ChangeThemeBtn.innerHTML= lightmoode
}
ChangeThemeBtn.addEventListener('click',function(){
  document.documentElement.classList.toggle("dark_theme")
  if(document.documentElement.classList.contains("dark_theme")){
    window.localStorage.setItem("theme","dark_theme")
    this.innerHTML= lightmoode;
  }
  else{
    window.localStorage.setItem("theme","light_theme")
    this.innerHTML= darkmoode;
  }
})

