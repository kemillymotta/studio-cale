

(() => {
    'use strict';

    const root = document.documentElement;
    const KEY = 'cale-motion';

    const mq = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    const box = document.getElementById('motion');

    let user = null;
    let io = null;

    try {
        user = localStorage.getItem(KEY);
    } catch (e) {}


    // CONFIGURAÇÕES DE MOVIMENTO

    const reduced = () => {
        return mq.matches || user === 'reduce';
    };

    const par = [
        ...document.querySelectorAll(
            '.about>.brand-flower, ' +
            '.contact>.brand-flower, ' +
            '.footer>.brand-flower, ' +
            '.hero-flower'
        )
    ];


    // ANIMAÇÕES DE ENTRADA

    function show(el) {
        el.classList.add('is-in');

        const d = (
            parseFloat(
                getComputedStyle(el).getPropertyValue('--i')
            ) || 0
        ) * 90 + 1500;

        setTimeout(() => {
            el.removeAttribute('data-reveal');
        }, d);
    }


    function start() {
        if (!('IntersectionObserver' in window)) {
            return;
        }

        root.classList.add('motion-ready');

        io = new IntersectionObserver(
            es => {
                es.forEach(e => {
                    if (e.isIntersecting) {
                        io.unobserve(e.target);
                        show(e.target);
                    }
                });
            },
            {
                threshold: 0.12,
                rootMargin: '0px 0px -5% 0px'
            }
        );

        document.querySelectorAll(
            '[data-reveal]:not(.is-in)'
        ).forEach(el => {
            io.observe(el);
        });
    }


    // APLICAÇÃO DAS PREFERÊNCIAS DE MOVIMENTO

    function apply() {
        const r = reduced();

        root.classList.toggle('reduce-motion', r);

        if (box) {
            box.checked = r;
        }

        if (r) {
            if (io) {
                io.disconnect();
            }

            io = null;

            root.classList.remove('motion-ready');

            par.forEach(el => {
                el.style.translate = '';
            });

        } else if (!io) {
            start();
        }
    }


    // CONTROLE DE MOVIMENTO NAS CONFIGURAÇÕES DE ACESSIBILIDADE

    if (box) {
        box.addEventListener('change', () => {
            user = box.checked ? 'reduce' : null;

            try {
                if (user) {
                    localStorage.setItem(KEY, user);
                } else {
                    localStorage.removeItem(KEY);
                }
            } catch (e) {}

            apply();
        });
    }


    // RESTAURAÇÃO DAS PREFERÊNCIAS

    const reset = document.getElementById('reset');

    if (reset) {
        reset.addEventListener('click', () => {
            user = null;

            try {
                localStorage.removeItem(KEY);
            } catch (e) {}

            apply();
        });
    }


    // DETECÇÃO DA PREFERÊNCIA DO SISTEMA

    if (mq.addEventListener) {
        mq.addEventListener('change', apply);
    }


    /*
     * PARALAXE LEVE NAS FLORES DECORATIVAS
     */

    let tick = false;

    function onScroll() {
        if (tick || reduced()) {
            return;
        }

        tick = true;

        requestAnimationFrame(() => {
            tick = false;

            const vh = innerHeight;

            par.forEach(el => {
                const r = el.parentElement.getBoundingClientRect();

                if (r.bottom < -200 || r.top > vh + 200) {
                    return;
                }

                const k = el.classList.contains('hero-flower')
                    ? -0.05
                    : 0.12;

                el.style.translate =
                    '0 ' +
                    (
                        (r.top + r.height / 2 - vh / 2) * k
                    ).toFixed(1) +
                    'px';
            });
        });
    }

    addEventListener('scroll', onScroll, {
        passive: true
    });

    const topbar = document.querySelector('.top');
    const head = document.querySelector('.header');


    function chrome() {
        if (topbar && head) {
            root.style.setProperty(
                '--chrome',
                (topbar.offsetHeight + head.offsetHeight) + 'px'
            );
        }
    }


    // ATUALIZAÇÃO DA ALTURA

    chrome();

    addEventListener('resize', chrome);


    // OBSERVAÇÃO DE ALTERAÇÕES NO TAMANHO DOS ELEMENTOS

    if ('ResizeObserver' in window) {
        const ro = new ResizeObserver(chrome);

        [topbar, head].forEach(e => {
            if (e) {
                ro.observe(e);
            }
        });
    }


    // INICIALIZAÇÃO

    apply();
    onScroll();

})();
