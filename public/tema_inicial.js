// Se carga de forma bloqueante en <head> para aplicar el tema antes de pintar la página.
(() => {
    let guardado = null;
    try {
        guardado = localStorage.getItem('tema');
    } catch {
        // Sin acceso al almacenamiento se usa la preferencia del sistema.
    }
    const oscuroSistema = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    const tema = guardado === 'oscuro' || guardado === 'claro' ? guardado : oscuroSistema ? 'oscuro' : 'claro';
    document.documentElement.dataset.tema = tema;
})();
