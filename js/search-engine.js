// search-engine.js
import { SEARCH_ARTICLES } from './constants.js';
import { Utils } from './utils.js';
import { modalManager } from './modal-manager.js';

export class SearchEngine {
    constructor() {
        this.articles = SEARCH_ARTICLES;
        this.searchInput = null;
        this.resultsContainer = null;
        this.init();
    }

    init() {
        this.searchInput = document.getElementById('searchInput');
        this.resultsContainer = document.getElementById('searchResults');
        
        if (!this.searchInput || !this.resultsContainer) {
            return;
        }

        this.bindEvents();
    }

    bindEvents() {
        const debouncedSearch = Utils.debounce(() => this.search(), 300);
        this.searchInput.addEventListener('input', debouncedSearch);
        
        this.searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.search();
            }
        });
    }

    search() {
        const query = this.searchInput.value.toLowerCase().trim();
        
        if (query.length < 2) {
            this.resultsContainer.innerHTML = '<p>Введите минимум 2 символа для поиска</p>';
            return;
        }
        
        const results = this.articles.filter(article => 
            article.title.toLowerCase().includes(query) ||
            article.excerpt.toLowerCase().includes(query) ||
            article.content.toLowerCase().includes(query) ||
            article.tags.some(tag => tag.toLowerCase().includes(query))
        );
        
        this.displayResults(results);
    }

    displayResults(results) {
        if (results.length === 0) {
            this.resultsContainer.innerHTML = '<p>Ничего не найдено. Попробуйте другой запрос.</p>';
            return;
        }
        
        let html = '';
        results.forEach(article => {
            html += `
                <div class="search-result-item">
                    <h3>${article.title}</h3>
                    <p>${article.excerpt}</p>
                    <button onclick="window.openModal('${article.id}')" class="form-button">
                        Читать статью
                    </button>
                </div>
            `;
        });
        
        this.resultsContainer.innerHTML = html;
    }

    openArticle(articleId) {
        modalManager.openModal(articleId);
    }

    destroy() {
        this.searchInput = null;
        this.resultsContainer = null;
    }
}

export const searchEngine = new SearchEngine();