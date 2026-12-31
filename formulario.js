// Formulario de asistencia. No hace falta tocarlo: el link de la planilla va en index.html, en data-planilla.
(() => {
    const form = document.getElementById('asistencia');
    const planilla = (form.dataset.planilla || '').trim();
    const quien = form.elements.nombre;
    const aviso = form.querySelector('.aviso');
    const envio = document.querySelector('.envio');
    const texto = envio.querySelector('p');
    quien.addEventListener('input', () => quien.setCustomValidity(''));

    form.addEventListener('submit', async ev => {
        ev.preventDefault();
        if (form.hidden) return;
        if (!quien.value.trim()) {
            quien.setCustomValidity('Escribí tu nombre y apellido');
            quien.reportValidity();
            return;
        }
        const datos = new FormData();
        datos.append('CUMPLE', form.dataset.nombre);
        datos.append('NOMBRE', quien.value.trim());
        datos.append('PERSONAS', form.elements.personas.value);
        datos.append('MENSAJE', form.elements.mensaje.value.trim());

        // El dibujo toma el lugar del formulario
        aviso.textContent = '';
        envio.style.minHeight = form.offsetHeight + 'px';
        form.hidden = true;
        envio.hidden = false;
        envio.classList.add('cargando');
        texto.textContent = 'Enviando…';
        envio.focus({ preventScroll: true });
        envio.scrollIntoView({ block: 'center', behavior: 'smooth' });

        const espera = new Promise(listo => setTimeout(listo, 1500)); // para que el dibujo se llegue a ver
        try {
            if (planilla) {
                const r = await fetch(planilla, { method: 'POST', body: datos });
                if (!r.ok || !(await r.json()).ok) throw new Error('La planilla no guardó la respuesta');
            }
            await espera;
            texto.textContent = '¡Gracias por enviar!';
            if (!planilla) {
                const nota = document.createElement('small');
                nota.textContent = 'Es una prueba: falta conectar la planilla.';
                texto.append(nota);
            }
        } catch {
            envio.hidden = true;
            form.hidden = false;
            aviso.textContent = 'No se pudo enviar. Probá de nuevo.';
        }
        envio.classList.remove('cargando');
    });
})();
