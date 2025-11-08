document.addEventListener('DOMContentLoaded', () => {

    
    
    const themeToggle = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        htmlElement.setAttribute('data-theme', savedTheme);
        updateToggleText(savedTheme);
    } else {
        
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) {
            setTheme('dark');
        } else {
            setTheme('light');
        }
    }

    
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });

    function setTheme(theme) {
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        updateToggleText(theme);
    }
    
    function updateToggleText(theme) {
        themeToggle.textContent = theme === 'dark' ? 'Modo Claro' : 'Modo Escuro';
    }

    
    
    const elementsToReveal = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    elementsToReveal.forEach(el => {
        revealObserver.observe(el);
    });

  

    const sections = document.querySelectorAll('[data-nav]');
    const navLinks = document.querySelectorAll('.sidebar-nav a');

    const activeLinkObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
            
                navLinks.forEach(link => {
                    link.classList.remove('active');
                });

                
                const sectionId = entry.target.getAttribute('data-nav');
                const activeLink = document.querySelector(`.sidebar-nav a[data-section="${sectionId}"]`);
                if (activeLink) {
                    activeLink.classList.add('active');
                }
            }
        });
    }, { 
        rootMargin: '-50% 0px -50% 0px', 
        threshold: 0 
    });

    sections.forEach(section => {
        activeLinkObserver.observe(section);
    });

});