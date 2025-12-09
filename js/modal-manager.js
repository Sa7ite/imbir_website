// modal-manager.js
export class ModalManager {
    constructor() {
        this.modals = new Map();
        this.currentModal = null;
        this.config = {
            animationDuration: 300,
            escKey: 'Escape',
            bodyOverflowHidden: 'hidden',
            bodyOverflowAuto: 'auto'
        };
    }

    init() {
        this.collectModals();
        this.bindEvents();
    }

    collectModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            this.modals.set(modal.id, modal);
        });
    }

    bindEvents() {
        document.addEventListener('click', (event) => {
            if (event.target.classList.contains('modal')) {
                this.closeModal(event.target.id);
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === this.config.escKey && this.currentModal) {
                this.closeModal(this.currentModal);
            }
        });

        document.querySelectorAll('.close-btn').forEach(button => {
            button.addEventListener('click', (event) => {
                const modal = event.target.closest('.modal');
                if (modal) {
                    this.closeModal(modal.id);
                }
            });
        });
    }

    openModal(modalId) {
        const modal = this.modals.get(modalId);
        
        if (!modal) {
            console.error('Modal not found:', modalId);
            return;
        }

        modal.style.display = 'block';
        document.body.style.overflow = this.config.bodyOverflowHidden;
        this.currentModal = modalId;
        
        setTimeout(() => {
            modal.style.opacity = '1';
        }, 10);
    }

    closeModal(modalId) {
        const modal = this.modals.get(modalId);
        if (modal) {
            modal.style.opacity = '0';
            setTimeout(() => {
                modal.style.display = 'none';
                document.body.style.overflow = this.config.bodyOverflowAuto;
                this.currentModal = null;
            }, this.config.animationDuration);
        }
    }

    closeAllModals() {
        this.modals.forEach((modal, id) => {
            modal.style.display = 'none';
        });
        document.body.style.overflow = this.config.bodyOverflowAuto;
        this.currentModal = null;
    }

    destroy() {
        this.modals.clear();
        this.currentModal = null;
    }
}

export const modalManager = new ModalManager();