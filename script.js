{
    /* Selects all buttons that toggle the sidebar */
    const sidebarToggleBtns = document.querySelectorAll(".sidebar-toggle");
    
    /* Selects the sidebar element */
    const sidebar = document.querySelector(".sidebar");
    
    /* Selects the search form inside the sidebar */
    const searchForm = document.querySelector(".search-form");
    
    /* Selects the theme toggle button */
    const themeToggleBtn = document.querySelector(".theme-toggle");
    
    /* Selects the theme icon inside the theme toggle button */
    const themeIcon = themeToggleBtn.querySelector(".theme-icon");
    
    /* Selects all sidebar menu links */
    const menuLinks = document.querySelectorAll(".menu-link");
    
    /* Updates the theme icon based on current theme and sidebar state */
    const updateThemeIcon = () => {
      /* Checks if dark theme is currently active */
      const isDark = document.body.classList.contains("dark-theme");
    
      /* Updates the icon depending on sidebar state and current theme */
      themeIcon.textContent = sidebar.classList.contains("collapsed")
        ? (isDark ? "light_mode" : "dark_mode")
        : "dark_mode";
    };
    
    /* Retrieves saved theme from localStorage */
    const savedTheme = localStorage.getItem("theme");
    
    /* Checks if the user's system prefers dark mode */
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    /* Determines if dark theme should be used */
    const shouldUseDarkTheme = savedTheme === "dark" || (!savedTheme && systemPrefersDark);
    
    /* Applies the appropriate theme on page load */
    document.body.classList.toggle("dark-theme", shouldUseDarkTheme);
    
    /* Updates the theme icon on initial load */
    updateThemeIcon();
    
    /* Toggles between light and dark theme when the theme button is clicked */
    themeToggleBtn.addEventListener("click", () => {
      /* Toggles the dark-theme class on the body */
      const isDark = document.body.classList.toggle("dark-theme");
    
      /* Stores the selected theme in localStorage */
      localStorage.setItem("theme", isDark ? "dark" : "light");
    
      /* Updates the theme icon after toggling */
      updateThemeIcon();
    });
    
    /* Toggles sidebar collapsed state when any toggle button is clicked */
    sidebarToggleBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        /* Adds or removes the collapsed class */
        sidebar.classList.toggle("collapsed");
    
        /* Updates the theme icon after sidebar state changes */
        updateThemeIcon();
      });
    });
    
    /* Expands the sidebar when the search form is clicked */
    searchForm.addEventListener("click", () => {
      /* Checks if the sidebar is currently collapsed */
      if (sidebar.classList.contains("collapsed")) {
        /* Expands the sidebar */
        sidebar.classList.remove("collapsed");
    
        /* Automatically focuses the search input field */
        searchForm.querySelector("input").focus();
      }
    });
    
    /* Expands the sidebar by default on large screens */
    if (window.innerWidth > 768) sidebar.classList.remove("collapsed");
    }
    