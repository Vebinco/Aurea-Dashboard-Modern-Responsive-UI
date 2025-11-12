document.addEventListener('DOMContentLoaded', function() {
    const menuIcon = document.querySelector('.menu-icon');
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const navLinks = document.querySelectorAll('.nav-link');
    const contentSections = document.querySelectorAll('.content-section');

    menuIcon.addEventListener('click', function() {
        if (window.innerWidth <= 768) {
            sidebar.classList.toggle('sidebar--open-mobile');
            mainContent.classList.toggle('main-content--pushed');
            menuIcon.classList.toggle('open');
        }
    });

    sidebarToggle.addEventListener('click', function() {
        sidebar.classList.toggle('sidebar--collapsed');
    });

    const userProfile = document.querySelector('.user-profile');
    const userDropdown = document.querySelector('.user-dropdown');

    userProfile.addEventListener('click', function() {
        userDropdown.classList.toggle('show');
        userProfile.classList.toggle('open');
    });

    window.addEventListener('click', function(event) {
        if (!userProfile.contains(event.target)) {
            userDropdown.classList.remove('show');
            userProfile.classList.remove('open');
        }
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function(event) {
            event.preventDefault();

            // Switch tabs
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            this.classList.add('active');

            const targetId = this.getAttribute('href').substring(1) + '-content';
            contentSections.forEach(section => {
                section.style.display = 'none';
                section.classList.remove('fade-in');
            });

            const targetSection = document.getElementById(targetId);
            if (targetSection) {
                targetSection.style.display = 'block';
                // Trigger reflow to restart animation
                void targetSection.offsetWidth;
                targetSection.classList.add('fade-in');
            }

            // Close sidebar on mobile after selection
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('sidebar--open-mobile');
                mainContent.classList.remove('main-content--pushed');
                menuIcon.classList.remove('open');
            }
        });
    });
});
