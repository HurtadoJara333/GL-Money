// Configuración pública de la app (se sube con el sitio; NO poner secretos aquí).
window.NEXT_PUBLIC_SUPABASE_URL = 'https://ezflhmsflyndcrgjxtdi.supabase.co';
window.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_yiMtuMrjqhKMjk_GdxCBYg_Vv4PU_gI';

// Clave pública para notificaciones push (la privada está solo en .env local).
window.VAPID_PUBLIC_KEY = 'BOMNe7fJSaclmmmDzvU7c2aIDTIvLU0ead8wcxtkHqdo1HXboir8kwcI4XaxF4T2Z3n-hHhG-mmp6l7OKWg3Z14';

// Google Maps JavaScript API key.
// IMPORTANTE: restringir en Google Cloud a "Referenciadores HTTP"
// (127.0.0.1:8080/*, localhost:8080/* y el dominio de producción)
// y a la API "Maps JavaScript API".
window.GMAPS_KEY = 'AIzaSyAgniD3oov4vYXEfKiniUeQ5TwGAyoMOXs';
