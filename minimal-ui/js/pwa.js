// Registro del Service Worker de esta versión.
if ('serviceWorker' in navigator) {
    window.addEventListener('load', async () => {
        try {
            await navigator.serviceWorker.register('./sw.js');
            console.info('UrbanStyle: Service Worker registrado.');
        } catch (error) {
            console.error('Error al registrar Service Worker:', error);
        }
    });
}
