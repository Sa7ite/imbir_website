// main.js
import { modalManager } from './modal-manager.js';
import { feedManager } from './feed-manager.js';
import { searchEngine } from './search-engine.js';
import { navigationManager } from './navigation.js';
import { pageNavigation } from './page-navigation.js';
import { Utils } from './utils.js';

class App {
    constructor() {
        this.modules = [];
    }

    init() {
        this.initModules();
        this.exposeGlobalFunctions();
        this.setupGlobalEventListeners();
    }

    initModules() {
        this.modules = [modalManager, feedManager, searchEngine, navigationManager, pageNavigation];
        
        this.modules.forEach(module => {
            if (module.init) {
                try {
                    module.init();
                } catch (error) {
                    console.error(`Error initializing ${module.constructor.name}:`, error);
                }
            }
        });
    }

    exposeGlobalFunctions() {
        window.openModal = (modalId) => {
            if (modalManager && modalManager.openModal) {
                modalManager.openModal(modalId);
            }
        };
        
        window.closeModal = (modalId) => {
            if (modalManager && modalManager.closeModal) {
                modalManager.closeModal(modalId);
            }
        };
        
        window.scrollFeed = (direction) => {
            if (feedManager && feedManager.scrollFeed) {
                feedManager.scrollFeed(direction);
            }
        };
        
        window.refreshFeed = () => {
            if (feedManager && feedManager.refreshFeed) {
                feedManager.refreshFeed();
            }
        };
    }

    setupGlobalEventListeners() {
        document.addEventListener('click', (e) => {
            const articlePreview = e.target.closest('.article-preview');
            if (articlePreview && articlePreview.onclick) {
                const onclickAttr = articlePreview.getAttribute('onclick');
                if (onclickAttr && onclickAttr.includes('openModal')) {
                    const match = onclickAttr.match(/openModal\('(.+?)'\)/);
                    if (match && match[1]) {
                        e.preventDefault();
                        modalManager.openModal(match[1]);
                    }
                }
            }
            
            const closeBtn = e.target.closest('.close-btn');
            if (closeBtn && closeBtn.onclick) {
                const onclickAttr = closeBtn.getAttribute('onclick');
                if (onclickAttr && onclickAttr.includes('closeModal')) {
                    const match = onclickAttr.match(/closeModal\('(.+?)'\)/);
                    if (match && match[1]) {
                        e.preventDefault();
                        modalManager.closeModal(match[1]);
                    }
                }
            }
        });
    }

    destroy() {
        this.modules.forEach(module => {
            if (module.destroy) {
                try {
                    module.destroy();
                } catch (error) {
                    console.error(`Error destroying ${module.constructor.name}:`, error);
                }
            }
        });
        
        this.modules = [];
    }
}

const app = new App();

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => app.init());
} else {
    app.init();
}

export default app;