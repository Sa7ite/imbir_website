// navigation.js
export class NavigationManager {
    constructor() {
        this.currentPage = this.getCurrentPage();
        this.navLinks = new Map();
    }

    init() {
        this.highlightActiveLink();
        this.bindNavigationEvents();
        this.hideFunFactOnNonIndexPages();
    }

    getCurrentPage() {
        const path = window.location.pathname;
        if (path.includes('articles.html')) return 'articles';
        if (path.includes('media.html')) return 'media';
        if (path.includes('search.html')) return 'search';
        if (path.includes('about.html')) return 'about';
        return 'index';
    }

    highlightActiveLink() {
        const navLinks = document.querySelectorAll('.nav-link, .sidebar-link');
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            this.navLinks.set(link.getAttribute('href'), link);
        });
        
        this.navLinks.forEach((link, href) => {
            if (this.isCurrentPageLink(href)) {
                link.classList.add('active');
            }
        });
    }

    isCurrentPageLink(href) {
        const currentPage = this.currentPage;
        
        if (currentPage === 'index' && (href === 'index.html' || href === '/')) {
            return true;
        }
        
        if (currentPage === 'articles' && href.includes('articles.html')) {
            return true;
        }
        
        if (currentPage === 'media' && href.includes('media.html')) {
            return true;
        }
        
        if (currentPage === 'search' && href.includes('search.html')) {
            return true;
        }
        
        if (currentPage === 'about' && href.includes('about.html')) {
            return true;
        }
        
        return false;
    }

    hideFunFactOnNonIndexPages() {
        const funFactElement = document.querySelector('.sidebar-fun-fact');
        if (funFactElement && this.currentPage !== 'index') {
            funFactElement.style.display = 'none';
        }
    }

    bindNavigationEvents() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = anchor.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            });
        });

        document.querySelectorAll('a[href^="http"]').forEach(link => {
            if (!link.getAttribute('target')) {
                link.setAttribute('target', '_blank');
                link.setAttribute('rel', 'noopener noreferrer');
            }
        });
    }

    navigateTo(page) {
        let url;
        switch(page) {
            case 'articles': url = 'articles.html'; break;
            case 'media': url = 'media.html'; break;
            case 'search': url = 'search.html'; break;
            case 'about': url = 'about.html'; break;
            default: url = 'index.html';
        }
        
        window.location.href = url;
    }

    reloadNavigation() {
        this.currentPage = this.getCurrentPage();
        this.highlightActiveLink();
        this.hideFunFactOnNonIndexPages();
    }

    destroy() {
        this.navLinks.clear();
    }
}

export const navigationManager = new NavigationManager();