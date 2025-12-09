// feed-manager.js
import { MAGAZINE_QUOTES, FUN_FACTS } from './constants.js';
import { Utils } from './utils.js';

export class FeedManager {
    constructor() {
        this.currentPage = 1;
        this.autoScrollInterval = null;
        this.funFactInterval = null;
        this.feedElement = null;
        this.pageCounterElement = null;
        this.funFactElement = null;
        this.quotes = [...MAGAZINE_QUOTES];
        this.config = {
            quotesPerPage: 3,
            factChangeInterval: 10000
        };
    }

    init() {
        this.feedElement = document.getElementById('magazineFeed');
        this.pageCounterElement = document.getElementById('currentPage');
        this.funFactElement = document.getElementById('funFact');
        
        if (this.feedElement) {
            this.loadCurrentPage();
            this.bindEvents();
        }
        
        if (this.funFactElement && window.location.pathname.includes('index.html')) {
            this.showRandomFunFact();
            this.startFunFactRotation();
        }
    }

    createQuoteCard(quote) {
        const card = document.createElement('div');
        card.className = 'quote-card';
        card.dataset.id = quote.id;
        card.style.animationDelay = `${(quote.id % 3) * 0.2}s`;
        
        card.innerHTML = `
            <div class="quote-content">
                <div class="quote-text">
                    <p>${quote.quote}</p>
                </div>
                <div class="quote-author">
                    <div class="author-name">${quote.name}</div>
                    <div class="author-role">${quote.role}</div>
                    <div class="quote-year">${quote.year}</div>
                </div>
            </div>
        `;
        
        return card;
    }

    async loadCurrentPage() {
        if (!this.feedElement || !this.pageCounterElement) return;

        const cards = this.feedElement.querySelectorAll('.quote-card');
        if (cards.length > 0) {
            await Promise.all(
                Array.from(cards).map((card, index) => 
                    Utils.animateElement(card, 'slideOut', 500)
                )
            );
        }

        this.pageCounterElement.textContent = this.currentPage;
        this.feedElement.innerHTML = '';
        const quotesToShow = this.getQuotesForPage();

        quotesToShow.forEach((quote, index) => {
            const card = this.createQuoteCard(quote);
            card.style.animationDelay = `${index * 0.15}s`;
            this.feedElement.appendChild(card);
        });
    }

    getQuotesForPage() {
        const startIndex = ((this.currentPage - 1) * this.config.quotesPerPage) % this.quotes.length;
        const endIndex = startIndex + this.config.quotesPerPage;
        
        if (endIndex <= this.quotes.length) {
            return this.quotes.slice(startIndex, endIndex);
        } else {
            return [
                ...this.quotes.slice(startIndex),
                ...this.quotes.slice(0, endIndex - this.quotes.length)
            ];
        }
    }

    scrollFeed(direction) {
        const totalPages = Math.ceil(this.quotes.length / this.config.quotesPerPage);
        
        if (direction > 0) {
            this.currentPage = this.currentPage === totalPages ? 1 : this.currentPage + 1;
        } else {
            this.currentPage = this.currentPage === 1 ? totalPages : this.currentPage - 1;
        }
        
        this.loadCurrentPage();
    }

    refreshFeed() {
        const event = window.event;
        const btn = event ? event.currentTarget : null;
        
        if (btn) {
            const icon = btn.querySelector('i');
            btn.disabled = true;
            icon.className = 'fas fa-spinner fa-spin';
            btn.textContent = ' Обновляем...';
        }
        
        this.quotes = Utils.shuffleArray([...this.quotes]);
        this.currentPage = 1;
        
        setTimeout(() => {
            this.loadCurrentPage();
            
            if (btn) {
                setTimeout(() => {
                    icon.className = 'fas fa-sync-alt';
                    btn.textContent = ' Обновить ленту';
                    btn.disabled = false;
                }, 500);
            }
        }, 800);
    }

    showRandomFunFact() {
        if (!this.funFactElement) return;
        
        const randomFact = Utils.getRandomItem(FUN_FACTS);
        
        Utils.animateElement(this.funFactElement, 'fadeOut', 200)
            .then(() => {
                this.funFactElement.textContent = randomFact;
                return Utils.animateElement(this.funFactElement, 'fadeIn', 200);
            });
    }

    startFunFactRotation() {
        if (this.funFactInterval) {
            clearInterval(this.funFactInterval);
        }
        
        this.funFactInterval = setInterval(() => {
            this.showRandomFunFact();
        }, this.config.factChangeInterval);
    }

    stopFunFactRotation() {
        if (this.funFactInterval) {
            clearInterval(this.funFactInterval);
            this.funFactInterval = null;
        }
    }

    bindEvents() {
        if (!this.feedElement) return;

        this.feedElement.addEventListener('click', (e) => {
            const card = e.target.closest('.quote-card');
            if (card) {
                card.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    card.style.transform = '';
                }, 200);
            }
        });
    }

    destroy() {
        this.stopFunFactRotation();
        this.feedElement = null;
        this.pageCounterElement = null;
        this.funFactElement = null;
    }
}

export const feedManager = new FeedManager();