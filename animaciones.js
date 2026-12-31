// Lo que sube al bajar (como en Tutti) e iconos que saltan al tocarlos.
(() => {
    // Las partes suben al bajar; los círculos del dress code saltan de a uno
    const partes = document.querySelectorAll('.sube, .aclaracion > h2, .aclaracion > p, .aclaracion > ul, .aclaracion > .copiar');
    if ('IntersectionObserver' in window) {
        partes.forEach(e => e.classList.add('aparece'));
        const obs = new IntersectionObserver(es => es.forEach(e => {
            if (e.isIntersecting) { e.target.classList.add('visto'); obs.unobserve(e.target); }
        }), { threshold: .18, rootMargin: '0px 0px -10% 0px' });
        partes.forEach(e => obs.observe(e));
    }

    // Tocar un icono lo hace saltar
    document.querySelectorAll('.icono, .fecha img').forEach(i => {
        i.addEventListener('click', () => i.classList.add('toque'));
        i.addEventListener('animationend', e => { if (e.animationName === 'icono-salto') i.classList.remove('toque'); });
    });

    // Botón "Copiar alias"
    document.querySelectorAll('.copiar').forEach(b => {
        const texto = b.textContent;
        // Para navegadores que no dejan copiar de la otra forma
        const aMano = () => {
            const t = document.createElement('textarea');
            t.value = b.dataset.alias;
            t.style.cssText = 'position:fixed;top:0;opacity:0;font-size:16px';
            t.readOnly = true;
            document.body.append(t);
            t.select();
            t.setSelectionRange(0, t.value.length);
            const ok = document.execCommand('copy');
            t.remove();
            return ok;
        };
        b.addEventListener('click', async () => {
            let ok;
            try { await navigator.clipboard.writeText(b.dataset.alias); ok = true; } catch { ok = aMano(); }
            b.textContent = ok ? '¡Copiado!' : b.dataset.alias;
            setTimeout(() => { b.textContent = texto; }, 2000);
        });
    });
})();
