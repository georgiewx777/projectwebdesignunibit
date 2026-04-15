document.addEventListener('DOMContentLoaded', () => {
    
   
    const themeToggleBtn = document.getElementById('theme-toggle'); 
    const htmlElement = document.documentElement;
    
    
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) { 
        htmlElement.setAttribute('data-theme', savedTheme);
        updateButtonIcon(savedTheme);
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        let newTheme;
        if (currentTheme === 'dark') {
            newTheme = 'light';
        }else if (currentTheme === 'light') {
            newTheme = 'dark';
        }else {
           
            newTheme = 'light';
        }
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateButtonIcon(newTheme);
    });

    function updateButtonIcon(theme) {
        if (theme === 'dark') {
            themeToggleBtn.textContent = '☀️'; 
        } else {
            themeToggleBtn.textContent = '🌙'; 
        }
    }

    
    const hamburgerBtn = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');

    hamburgerBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
});