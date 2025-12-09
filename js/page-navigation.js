// page-navigation.js
export class PageNavigation {
    constructor() {
        this.sections = new Map();
        this.navLinks = new Map();
        this.currentSection = null;
        this.isScrolling = false;
    }

    init() {
        this.collectSections();
        this.bindEvents();
        this.highlightCurrentSection();
        
        window.addEventListener('scroll', () => {
            if (!this.isScrolling) {
                this.highlightCurrentSection();
            }
        });
        
        window.addEventListener('resize', () => {
            this.collectSections();
            this.highlightCurrentSection();
        });
    }

    collectSections() {
        this.sections.clear();
        
        const sectionIds = ['latest-articles', 'music-quotes', 'trending', 'updates'];
        
        sectionIds.forEach(sectionId => {
            const element = document.getElementById(sectionId);
            if (element) {
                const rect = element.getBoundingClientRect();
                this.sections.set(sectionId, {
                    element: element,
                    top: window.pageYOffset + rect.top,
                    height: rect.height
                });
            }
        });

        this.navLinks.clear();
        document.querySelectorAll('.page-nav-link').forEach(link => {
            const sectionId = link.getAttribute('data-section') || link.getAttribute('href')?.substring(1);
            if (sectionId) {
                this.navLinks.set(sectionId, link);
            }
        });
    }

    bindEvents() {
        document.querySelectorAll('.page-nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const sectionId = link.getAttribute('data-section') || link.getAttribute('href')?.substring(1);
                if (sectionId) {
                    this.scrollToSection(sectionId);
                }
            });
        });
    }

    scrollToSection(sectionId) {
        const sectionData = this.sections.get(sectionId);
        if (sectionData) {
            this.isScrolling = true;
            
            window.scrollTo({
                top: sectionData.top - 80,
                behavior: 'smooth'
            });
            
            const link = this.navLinks.get(sectionId);
            if (link) {
                link.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    link.style.transform = '';
                }, 200);
            }
            
            setTimeout(() => {
                this.isScrolling = false;
                this.highlightCurrentSection();
            }, 500);
        }
    }

    highlightCurrentSection() {
        if (this.isScrolling || this.sections.size === 0) return;
        
        const scrollPosition = window.pageYOffset + 100;
        let closestSection = null;
        let closestDistance = Infinity;

        this.sections.forEach((data, sectionId) => {
            const sectionTop = data.top;
            const sectionBottom = sectionTop + data.height;
            
            if (scrollPosition >= sectionTop && scrollPosition <= sectionBottom) {
                const distance = Math.abs(scrollPosition - sectionTop);
                if (distance < closestDistance) {
                    closestDistance = distance;
                    closestSection = sectionId;
                }
            }
            
            if (scrollPosition < sectionTop) {
                const distance = sectionTop - scrollPosition;
                if (distance < closestDistance) {
                    closestDistance = distance;
                    closestSection = sectionId;
                }
            }
        });

        if (closestSection && closestSection !== this.currentSection) {
            this.navLinks.forEach((link, sectionId) => {
                if (sectionId === closestSection) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });
            this.currentSection = closestSection;
        }
    }

    destroy() {
        this.isScrolling = false;
        this.sections.clear();
        this.navLinks.clear();
    }
}

export const pageNavigation = new PageNavigation();