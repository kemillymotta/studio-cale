
'use strict';

document.documentElement.classList.add('js');

const $ = id => document.getElementById(id);
const root = document.documentElement;

const defaults = {
    size: 100,
    contrast: false,
    readable: false,
    palette: 'default'
};

let settings = { ...defaults };

try {
    const s = JSON.parse(
        localStorage.getItem('cale-accessibility') || '{}'
    );

    settings = {
        size: [100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200]
            .includes(s.size) ? s.size : 100,

        contrast: s.contrast === true,
        readable: s.readable === true,

        palette: ['default', 'protanopia', 'deuteranopia', 'tritanopia']
            .includes(s.palette) ? s.palette : 'default'
    };

} catch (e) {}


function apply() {
    root.style.fontSize = settings.size + '%';

    root.classList.toggle('high-contrast', settings.contrast);
    root.classList.toggle('readable', settings.readable);

    root.dataset.palette = settings.palette;

    $('text-size').value = settings.size + '%';
    $('contrast').checked = settings.contrast;
    $('readable').checked = settings.readable;

    document.querySelectorAll('[name=palette]').forEach(x => {
        x.checked = x.value === settings.palette;
    });

    $('smaller').disabled = settings.size === 100;
    $('larger').disabled = settings.size === 200;

    try {
        localStorage.setItem(
            'cale-accessibility',
            JSON.stringify(settings)
        );
    } catch (e) {}
}

apply();


function access(open) {
    $('access-panel').hidden = !open;

    $('access-toggle').setAttribute(
        'aria-expanded',
        String(open)
    );

    $('access-toggle').querySelector('span').textContent =
        open ? '−' : '＋';

    if (!open) {
        $('access-toggle').focus();
    }
}


$('access-toggle').onclick = () => {
    access($('access-panel').hidden);
};

$('access-close').onclick = () => {
    access(false);
};

$('access-panel').addEventListener('keydown', e => {
    if (e.key === 'Escape') {
        e.stopPropagation();
        access(false);
    }
});


$('smaller').onclick = () => {
    settings.size = Math.max(100, settings.size - 10);
    apply();
};

$('larger').onclick = () => {
    settings.size = Math.min(200, settings.size + 10);
    apply();
};


['contrast', 'readable'].forEach(k => {
    $(k).onchange = e => {
        settings[k] = e.target.checked;
        apply();
    };
});


document.querySelectorAll('[name=palette]').forEach(x => {
    x.onchange = () => {
        settings.palette = x.value;
        apply();

        $('announcer').textContent =
            'Adaptação de cores: ' +
            x.parentElement.textContent.trim();
    };
});


$('reset').onclick = () => {
    settings = { ...defaults };
    apply();

    $('announcer').textContent = 'Preferências restauradas.';
};


// MENU DE NAVEGAÇÃO

const menu = $('menu-toggle');
const nav = $('navigation');

function closeMenu() {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
}

menu.onclick = () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';

    nav.classList.toggle('open', open);

    menu.setAttribute('aria-expanded', String(open));
};

nav.querySelectorAll('a').forEach(a => {
    a.onclick = () => {
        closeMenu();

        const el = document.querySelector(a.getAttribute('href'));

        if (el) {
            el.setAttribute('tabindex', '-1');
            el.focus();
        }
    };
});

nav.onkeydown = e => {
    if (e.key === 'Escape') {
        closeMenu();
        menu.focus();
    }
};


// INTEGRAÇÃO COM VLIBRAS

let librasPromise;

function loadLibras() {
    if (!librasPromise) {
        librasPromise = new Promise((resolve, reject) => {
            const s = document.createElement('script');

            s.src = 'https://vlibras.gov.br/app/vlibras-plugin.js';

            s.onload = resolve;

            s.onerror = () => {
                librasPromise = null;

                s.remove();

                reject(new Error('load'));
            };

            document.body.append(s);
        });
    }

    return librasPromise;
}


$('libras').onclick = async () => {
    $('libras-status').textContent = 'Carregando o VLibras…';

    try {
        await loadLibras();

        let attempts = 0;

        const timer = setInterval(() => {
            const btn = window.VLibrasWidget?.initBtn;

            if (btn) {
                clearInterval(timer);

                btn.click();

                $('libras-status').textContent =
                    'VLibras disponível. Use o painel do tradutor.';

            } else if (++attempts >= 20) {
                clearInterval(timer);

                $('libras-status').textContent =
                    'Use o botão flutuante do VLibras. Se ele não aparecer, verifique sua conexão e tente novamente.';
            }

        }, 250);

    } catch (e) {
        $('libras-status').textContent =
            'Não foi possível carregar o VLibras. Verifique sua conexão e tente novamente.';
    }
};


// CARREGAMENTO AUTOMÁTICO DO VLIBRAS

loadLibras().catch(() => {});

// Consulta de disponibilidade pelo WhatsApp do Studio Calê
const bookingDialog = document.getElementById('booking');
const bookingForm = document.getElementById('booking-form');
const bookingLink = document.getElementById('booking-link');
const bookingButton = document.getElementById('open-booking');
const { nome, atendimento, data } = bookingForm.elements;

bookingButton.addEventListener('click', () => {
    const hoje = new Date();
    data.min = [hoje.getFullYear(), String(hoje.getMonth() + 1).padStart(2, '0'), String(hoje.getDate()).padStart(2, '0')].join('-');
    bookingLink.hidden = true;
    bookingDialog.showModal();
});
document.getElementById('close-booking').onclick = () => bookingDialog.close();
bookingDialog.addEventListener('close', () => bookingButton.focus());
bookingForm.addEventListener('input', () => {
    nome.setCustomValidity('');
    bookingLink.hidden = true;
});
bookingForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!nome.value.trim()) {
        nome.setCustomValidity('Digite seu nome.');
        nome.reportValidity();
        return;
    }
    const dia = data.value.split('-').reverse().join('/');
    const mensagem = `Olá! Meu nome é ${nome.value.trim()}. Eu gostaria de ${atendimento.value}. Vocês têm disponibilidade para o dia ${dia}?`;
    bookingLink.href = 'https://wa.me/5513988600338?text=' + encodeURIComponent(mensagem);
    bookingLink.hidden = false;
    window.open(bookingLink.href, '_blank', 'noopener,noreferrer');
});
