/**
 * ========================================
 * ATLAS DA MENTE HUMANA - script.js
 * ========================================
 * Funcionalidades para a home page
 * JavaScript puro, organizado e expansível
 */

(function() {
    'use strict';

    // ========================================
    // CONSTANTES E CONFIGURAÇÕES
    // ========================================
    const CONFIG = {
        scrollThreshold: 50,
        backToTopThreshold: 300,
        animationThreshold: 0.1,
        animationOffset: '0px 0px -50px 0px',
        searchMinLength: 2,
        maxSearchResults: 8,
        transitionDuration: 600
    };

    // ========================================
    // BANCO DE DADOS DE TÓPICOS
    // ========================================
    const topicsDatabase = [
        // Emoções
        { id: 'ansiedade', title: 'Ansiedade', category: 'Emoções', path: 'topics/ansiedade.html', desc: 'Estado de preocupação e tensão emocional' },
        { id: 'medo', title: 'Medo', category: 'Emoções', path: 'topics/medo.html', desc: 'Resposta emocional a ameaças' },
        { id: 'raiva', title: 'Raiva', category: 'Emoções', path: 'topics/raiva.html', desc: 'Emoção intensa de frustração' },
        { id: 'tristeza', title: 'Tristeza', category: 'Emoções', path: 'topics/tristeza.html', desc: 'Emoção de perda e dor emocional' },
        { id: 'alegria', title: 'Alegria', category: 'Emoções', path: 'topics/alegria.html', desc: 'Emoção positiva de felicidade' },
        { id: 'culpa', title: 'Culpa', category: 'Emoções', path: 'topics/culpa.html', desc: 'Sentimento de responsabilidade por erro' },
        
        // Personalidade
        { id: 'bigfive', title: 'Big Five', category: 'Personalidade', path: 'topics/bigfive.html', desc: 'Modelo dos cinco fatores de personalidade' },
        { id: 'introversao-extroversao', title: 'Introversão e Extroversão', category: 'Personalidade', path: 'topics/introversao-extroversao.html', desc: 'Traços de personalidade social' },
        { id: 'narcisismo', title: 'Narcisismo', category: 'Personalidade', path: 'topics/narcisismo.html', desc: 'Trato de personalidade narcisista' },
        { id: 'empatia', title: 'Empatia', category: 'Personalidade', path: 'topics/empatia.html', desc: 'Capacidade de compreender outros' },
        
        // Cognição
        { id: 'vieses-cognitivos', title: 'Vieses Cognitivos', category: 'Cognição', path: 'topics/vieses-cognitivos.html', desc: 'Padrões de pensamento distorcido' },
        { id: 'memoria', title: 'Memória', category: 'Cognição', path: 'topics/memoria.html', desc: 'Processo de armazenamento mental' },
        
        // Trauma
        { id: 'trauma-infantil', title: 'Trauma Infantil', category: 'Trauma', path: 'topics/trauma-infantil.html', desc: 'Experiências traumáticas na infância' },
        { id: 'dissociacao', title: 'Dissociação', category: 'Trauma', path: 'topics/dissociacao.html', desc: 'Mecanismo de defesa psicológico' },
        
        // Relações
        { id: 'apego', title: 'Teoria do Apego', category: 'Relações', path: 'topics/apego.html', desc: 'Vínculos emocionais primários' },
        { id: 'manipulacao', title: 'Manipulação', category: 'Relações', path: 'topics/manipulacao.html', desc: 'Influência psicológica nociva' },
        
        // Decisões
        { id: 'tomada-de-decisao', title: 'Tomada de Decisão', category: 'Decisões', path: 'topics/tomada-de-decisao.html', desc: 'Processo de escolha e julgamento' }
    ];

    // ========================================
    // UTILITÁRIOS
    // ========================================
    const Utils = {
        /**
         * Verifica se um elemento existe no DOM
         */
        exists: (selector) => document.querySelector(selector) !== null,
        
        /**
         * Obtém todos os elementos que correspondem ao seletor
         */
        queryAll: (selector) => document.querySelectorAll(selector),
        
        /**
         * Obtém o primeiro elemento que corresponde ao seletor
         */
        query: (selector) => document.querySelector(selector),
        
        /**
         * Adiciona uma classe com verificação
         */
        addClass: (element, className) => {
            if (element && !element.classList.contains(className)) {
                element.classList.add(className);
            }
        },
        
        /**
         * Remove uma classe com verificação
         */
        removeClass: (element, className) => {
            if (element && element.classList.contains(className)) {
                element.classList.remove(className);
            }
        },
        
        /**
         * Alterna uma classe
         */
        toggleClass: (element, className) => {
            if (element) {
                element.classList.toggle(className);
            }
        },
        
        /**
         * Debounce - limita a frequência de execução de uma função
         */
        debounce: (func, wait) => {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        },
        
        /**
         * Throttle - limita a frequência de execução de uma função
         */
        throttle: (func, limit) => {
            let inThrottle;
            return function(...args) {
                if (!inThrottle) {
                    func.apply(this, args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            };
        }
    };

    // ========================================
    // NAVBAR
    // ========================================
    const Navbar = {
        element: null,
        
        init() {
            this.element = Utils.query('.navbar');
            if (!this.element) return;
            
            this.bindEvents();
            this.checkScroll();
        },
        
        bindEvents() {
            window.addEventListener('scroll', Utils.throttle(() => {
                this.checkScroll();
            }, 100));
        },
        
        checkScroll() {
            if (window.scrollY > CONFIG.scrollThreshold) {
                Utils.addClass(this.element, 'scrolled');
            } else {
                Utils.removeClass(this.element, 'scrolled');
            }
        }
    };

    // ========================================
    // MENU RESPONSIVO
    // ========================================
    const ResponsiveMenu = {
        toggle: null,
        navLinks: null,
        isOpen: false,
        
        init() {
            this.toggle = Utils.query('#menuToggle');
            this.navLinks = Utils.query('#navLinks');
            
            if (!this.toggle || !this.navLinks) return;
            
            this.bindEvents();
        },
        
        bindEvents() {
            // Toggle do menu
            this.toggle.addEventListener('click', () => this.toggleMenu());
            
            // Fechar ao clicar em um link
            Utils.queryAll('#navLinks a').forEach(link => {
                link.addEventListener('click', () => this.closeMenu());
            });
            
            // Fechar ao pressionar Escape
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && this.isOpen) {
                    this.closeMenu();
                }
            });
            
            // Fechar ao clicar fora
            document.addEventListener('click', (e) => {
                if (this.isOpen && 
                    !this.toggle.contains(e.target) && 
                    !this.navLinks.contains(e.target)) {
                    this.closeMenu();
                }
            });
        },
        
        toggleMenu() {
            this.isOpen = !this.isOpen;
            Utils.toggleClass(this.navLinks, 'active');
            this.animateToggle(this.isOpen);
            this.toggle.setAttribute('aria-expanded', this.isOpen);
        },
        
        closeMenu() {
            this.isOpen = false;
            Utils.removeClass(this.navLinks, 'active');
            this.animateToggle(false);
            this.toggle.setAttribute('aria-expanded', 'false');
        },
        
        animateToggle(isActive) {
            const spans = Utils.queryAll('#menuToggle span');
            
            if (isActive) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        }
    };

    // ========================================
    // BUSCA
    // ========================================
    const Search = {
        input: null,
        results: null,
        
        init() {
            this.input = Utils.query('#searchInput');
            this.results = Utils.query('#searchResults');
            
            if (!this.input || !this.results) return;
            
            this.bindEvents();
        },
        
        bindEvents() {
            // Input de busca
            this.input.addEventListener('input', Utils.debounce((e) => {
                this.handleSearch(e.target.value);
            }, 200));
            
            // Fechar ao clicar fora
            document.addEventListener('click', (e) => {
                if (!this.input.contains(e.target) && !this.results.contains(e.target)) {
                    this.hideResults();
                }
            });
            
            // Navegação com Enter
            this.input.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    this.navigateToFirstResult();
                }
            });
        },
        
        handleSearch(query) {
            const normalizedQuery = query.toLowerCase().trim();
            
            if (normalizedQuery.length < CONFIG.searchMinLength) {
                this.hideResults();
                return;
            }
            
            const results = this.filterResults(normalizedQuery);
            this.displayResults(results, normalizedQuery);
        },
        
        filterResults(query) {
            return topicsDatabase.filter(topic => 
                topic.title.toLowerCase().includes(query) ||
                topic.category.toLowerCase().includes(query) ||
                topic.desc.toLowerCase().includes(query)
            ).slice(0, CONFIG.maxSearchResults);
        },
        
        displayResults(results, query) {
            if (results.length > 0) {
                this.results.innerHTML = results.map(topic => `
                    <a href="${topic.path}" class="search-result-item">
                        <div class="result-icon">${topic.category.charAt(0)}</div>
                        <div class="result-text">
                            <div class="result-title">${this.highlightMatch(topic.title, query)}</div>
                            <div class="result-category">${topic.category}</div>
                        </div>
                    </a>
                `).join('');
            } else {
                this.results.innerHTML = `
                    <div class="search-result-item no-results">
                        <div class="result-text">
                            <div class="result-title">Nenhum resultado encontrado</div>
                        </div>
                    </div>
                `;
            }
            
            Utils.addClass(this.results, 'active');
        },
        
        highlightMatch(text, query) {
            const regex = new RegExp(`(${query})`, 'gi');
            return text.replace(regex, '<strong>$1</strong>');
        },
        
        hideResults() {
            Utils.removeClass(this.results, 'active');
        },
        
        navigateToFirstResult() {
            const firstResult = Utils.query('.search-result-item a', this.results);
            if (firstResult) {
                window.location.href = firstResult.href;
            }
        }
    };

    // ========================================
    // BOTÃO VOLTAR AO TOPO
    // ========================================
    const BackToTop = {
        button: null,
        
        init() {
            this.button = Utils.query('#backToTop');
            if (!this.button) return;
            
            this.bindEvents();
            this.updateVisibility();
        },
        
        bindEvents() {
            // Scroll event
            window.addEventListener('scroll', Utils.throttle(() => {
                this.updateVisibility();
            }, 100));
            
            // Click event
            this.button.addEventListener('click', () => {
                this.scrollToTop();
            });
            
            // Keyboard accessibility
            this.button.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.scrollToTop();
                }
            });
        },
        
        updateVisibility() {
            if (window.scrollY > CONFIG.backToTopThreshold) {
                Utils.addClass(this.button, 'visible');
            } else {
                Utils.removeClass(this.button, 'visible');
            }
        },
        
        scrollToTop() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    };

    // ========================================
    // ANIMAÇÕES DE ENTRADA (SCROLL ANIMATIONS)
    // ========================================
    const ScrollAnimations = {
        observer: null,
        animatedElements: new Set(),
        
        init() {
            this.setupObserver();
            this.observeElements();
            this.animateHero();
        },
        
        setupObserver() {
            const options = {
                threshold: CONFIG.animationThreshold,
                rootMargin: CONFIG.animationOffset
            };
            
            this.observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !this.animatedElements.has(entry.target)) {
                        this.animateElement(entry.target);
                        this.animatedElements.add(entry.target);
                    }
                });
            }, options);
        },
        
        observeElements() {
            const selectors = [
                '.area-card',
                '.how-card', 
                '.featured-card',
                '.topic-card',
                '.mapa-node',
                '.section-header',
                '.mapa-container'
            ];
            
            const elements = Utils.queryAll(selectors.join(', '));
            
            elements.forEach((el, index) => {
                // Adiciona delay escalonado para elementos em grupo
                const parent = el.parentElement;
                if (parent && (
                    parent.classList.contains('areas-grid') ||
                    parent.classList.contains('how-grid') ||
                    parent.classList.contains('featured-grid')
                )) {
                    const siblings = parent.querySelectorAll(':scope > *');
                    const siblingIndex = Array.from(siblings).indexOf(el);
                    el.style.setProperty('--animation-delay', `${siblingIndex * 100}ms`);
                }
                
                // Configura estado inicial
                el.style.opacity = '0';
                el.style.transform = 'translateY(30px)';
                el.style.transition = `opacity ${CONFIG.transitionDuration}ms ease, transform ${CONFIG.transitionDuration}ms ease`;
                
                this.observer.observe(el);
            });
        },
        
        animateElement(element) {
            requestAnimationFrame(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            });
        },
        
        animateHero() {
            // Animação especial para o hero
            const heroTitle = Utils.query('.hero-title');
            const heroSubtitle = Utils.query('.hero-subtitle');
            const heroButtons = Utils.query('.hero-buttons');
            
            if (heroTitle) {
                const lines = Utils.queryAll('.title-line', heroTitle);
                lines.forEach((line, index) => {
                    line.style.opacity = '0';
                    line.style.transform = 'translateY(30px)';
                    line.style.transition = `opacity 0.8s ease ${index * 0.2}s, transform 0.8s ease ${index * 0.2}s`;
                    
                    setTimeout(() => {
                        line.style.opacity = '1';
                        line.style.transform = 'translateY(0)';
                    }, 100);
                });
            }
            
            if (heroSubtitle) {
                heroSubtitle.style.opacity = '0';
                heroSubtitle.style.transition = 'opacity 0.8s ease 0.4s';
                setTimeout(() => {
                    heroSubtitle.style.opacity = '1';
                }, 400);
            }
            
            if (heroButtons) {
                heroButtons.style.opacity = '0';
                heroButtons.style.transition = 'opacity 0.8s ease 0.6s';
                setTimeout(() => {
                    heroButtons.style.opacity = '1';
                }, 600);
            }
        }
    };

    // ========================================
    // MAPA INTERATIVO DA MENTE
    // ========================================
    const MindMap = {
        nodes: null,
        lines: null,
        
        init() {
            this.nodes = Utils.queryAll('.mapa-node');
            this.lines = Utils.queryAll('.mapa-line');
            
            if (this.nodes.length === 0) return;
            
            this.bindEvents();
            this.animateLines();
        },
        
        bindEvents() {
            this.nodes.forEach(node => {
                // Mouse enter - efeito de destaque
                node.addEventListener('mouseenter', (e) => this.handleNodeEnter(e, node));
                
                // Mouse leave - remove efeito
                node.addEventListener('mouseleave', (e) => this.handleNodeLeave(e, node));
                
                // Focus accessibility
                node.addEventListener('focus', () => this.handleNodeEnter(null, node));
                node.addEventListener('blur', () => this.handleNodeLeave(null, node));
            });
        },
        
        handleNodeEnter(event, node) {
            const circle = Utils.query('.node-circle', node);
            const text = Utils.query('.node-text', node);
            
            if (circle) {
                circle.style.filter = 'drop-shadow(0 0 20px rgba(99, 102, 241, 0.8))';
                circle.style.transform = 'scale(1.1)';
                circle.style.transition = 'all 0.3s ease';
            }
            
            if (text) {
                text.style.fontWeight = '600';
                text.style.transition = 'font-weight 0.3s ease';
            }
            
            // Destaca linhas conectadas
            this.highlightConnectedLines(node);
            
            // Efeito de pulse no nó central
            const centralNode = Utils.query('.mapa-node.central .node-circle');
            if (centralNode && !node.classList.contains('central')) {
                centralNode.style.filter = 'drop-shadow(0 0 15px rgba(99, 102, 241, 0.5))';
            }
        },
        
        handleNodeLeave(event, node) {
            const circle = Utils.query('.node-circle', node);
            const text = Utils.query('.node-text', node);
            
            if (circle) {
                circle.style.filter = '';
                circle.style.transform = '';
            }
            
            if (text) {
                text.style.fontWeight = '';
            }
            
            // Remove destaque das linhas
            this.unhighlightLines();
            
            // Remove efeito do nó central
            const centralNode = Utils.query('.mapa-node.central .node-circle');
            if (centralNode) {
                centralNode.style.filter = '';
            }
        },
        
        highlightConnectedLines(activeNode) {
            // Obtém posição do nó ativo
            const activeCircle = Utils.query('.node-circle', activeNode);
            if (!activeCircle) return;
            
            const cx = parseFloat(activeCircle.getAttribute('cx'));
            const cy = parseFloat(activeCircle.getAttribute('cy'));
            
            this.lines.forEach(line => {
                const x1 = parseFloat(line.getAttribute('x1'));
                const y1 = parseFloat(line.getAttribute('y1'));
                const x2 = parseFloat(line.getAttribute('x2'));
                const y2 = parseFloat(line.getAttribute('y2'));
                
                // Verifica se a linha está conectada ao nó ativo
                const isConnected = (
                    (Math.abs(x1 - cx) < 50 && Math.abs(y1 - cy) < 50) ||
                    (Math.abs(x2 - cx) < 50 && Math.abs(y2 - cy) < 50)
                );
                
                if (isConnected) {
                    line.style.stroke = 'rgba(99, 102, 241, 0.8)';
                    line.style.strokeWidth = '3';
                    line.style.transition = 'all 0.3s ease';
                }
            });
        },
        
        unhighlightLines() {
            this.lines.forEach(line => {
                line.style.stroke = '';
                line.style.strokeWidth = '';
            });
        },
        
        animateLines() {
            // Animação de entrada das linhas
            this.lines.forEach((line, index) => {
                line.style.strokeDasharray = '200';
                line.style.strokeDashoffset = '200';
                line.style.transition = `stroke-dashoffset 1.5s ease ${index * 0.1}s`;
                
                setTimeout(() => {
                    line.style.strokeDashoffset = '0';
                }, 100);
            });
        }
    };

    // ========================================
    // INTERAÇÕES NOS CARDS
    // ========================================
    const CardInteractions = {
        init() {
            this.initAreaCards();
            this.initFeaturedCards();
            this.initHowCards();
        },
        
        initAreaCards() {
            const cards = Utils.queryAll('.area-card');
            cards.forEach(card => {
                card.addEventListener('mouseenter', (e) => this.handleCardEnter(e, card));
                card.addEventListener('mouseleave', (e) => this.handleCardLeave(e, card));
            });
        },
        
        initFeaturedCards() {
            const cards = Utils.queryAll('.featured-card');
            cards.forEach(card => {
                card.addEventListener('mouseenter', (e) => this.handleCardEnter(e, card));
                card.addEventListener('mouseleave', (e) => this.handleCardLeave(e, card));
            });
        },
        
        initHowCards() {
            const cards = Utils.queryAll('.how-card');
            cards.forEach(card => {
                card.addEventListener('mouseenter', (e) => this.handleCardEnter(e, card));
                card.addEventListener('mouseleave', (e) => this.handleCardLeave(e, card));
            });
        },
        
        handleCardEnter(event, card) {
            // Efeito de escala
            card.style.transform = 'translateY(-8px) scale(1.02)';
            card.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.15)';
            card.style.transition = 'all 0.3s ease';
            
            // Animação do ícone
            const icon = Utils.query('.area-icon, .featured-icon', card);
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
                icon.style.transition = 'transform 0.3s ease';
            }
        },
        
        handleCardLeave(event, card) {
            card.style.transform = '';
            card.style.boxShadow = '';
            
            const icon = Utils.query('.area-icon, .featured-icon', card);
            if (icon) {
                icon.style.transform = '';
            }
        }
    };

    // ========================================
    // SCROLL SUAVE
    // ========================================
    const SmoothScroll = {
        init() {
            const links = Utils.queryAll('a[href^="#"]');
            
            links.forEach(link => {
                link.addEventListener('click', (e) => this.handleClick(e, link));
            });
        },
        
        handleClick(event, link) {
            const href = link.getAttribute('href');
            
            // Ignora links vazios ou apenas "#"
            if (!href || href === '#') return;
            
            const target = Utils.query(href);
            if (!target) return;
            
            event.preventDefault();
            
            // Calcula offset para o header fixo
            const headerHeight = Utils.query('.navbar')?.offsetHeight || 0;
            const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
            
            // Atualiza URL sem recarregar
            history.pushState(null, '', href);
        }
    };

    // ========================================
    // SCROLL INDICATOR (HERO)
    // ========================================
    const ScrollIndicator = {
        init() {
            const indicator = Utils.query('.hero-scroll');
            if (!indicator) return;
            
            // Esconde o indicador quando o usuário começar a rolar
            window.addEventListener('scroll', Utils.throttle(() => {
                if (window.scrollY > 100) {
                    indicator.style.opacity = '0';
                    indicator.style.pointerEvents = 'none';
                }
            }, 100));
        }
    };

    // ========================================
    // PARTICLES (HERO BACKGROUND)
    // ========================================
    const HeroParticles = {
        container: null,
        
        init() {
            this.container = Utils.query('.hero-particles');
            if (!this.container) return;
            
            this.createParticles();
        },
        
        createParticles() {
            const particleCount = 20;
            
            for (let i = 0; i < particleCount; i++) {
                const particle = document.createElement('div');
                particle.className = 'particle';
                particle.style.cssText = `
                    position: absolute;
                    width: ${Math.random() * 4 + 2}px;
                    height: ${Math.random() * 4 + 2}px;
                    background: rgba(99, 102, 241, ${Math.random() * 0.5 + 0.2});
                    border-radius: 50%;
                    left: ${Math.random() * 100}%;
                    top: ${Math.random() * 100}%;
                    animation: float ${Math.random() * 10 + 10}s linear infinite;
                    animation-delay: ${Math.random() * 5}s;
                `;
                
                this.container.appendChild(particle);
            }
        }
    };

    // ========================================
    // INICIALIZAÇÃO PRINCIPAL
    // ========================================
    const App = {
        init() {
            // Verifica se o DOM está pronto
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', () => this.start());
            } else {
                this.start();
            }
        },
        
        start() {
            // Inicializa todos os módulos
            Navbar.init();
            ResponsiveMenu.init();
            Search.init();
            BackToTop.init();
            ScrollAnimations.init();
            MindMap.init();
            CardInteractions.init();
            SmoothScroll.init();
            ScrollIndicator.init();
            HeroParticles.init();
            
            // Log de inicialização
            console.log('◈ Atlas da Mente Humana - Inicializado com sucesso');
        }
    };

    // ========================================
    // INICIA O APP
    // ========================================
    App.init();

})();
