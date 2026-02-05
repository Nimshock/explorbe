    export const API_CONFIG = {
    GEOAPIFY_BASE_URL: 'https://api.geoapify.com/v2/places',
    UNSPLASH_BASE_URL: 'https://api.unsplash.com',
    WIKIPEDIA_BASE_URL: 'https://en.wikipedia.org/w/api.php',
    REQUEST_TIMEOUT: 10000, 
    } as const

    export const STORAGE_KEYS = {
    AUTH_USER: 'tripspot_auth_user',
    CART: 'tripspot_cart',
    FAVORITES: 'tripspot_favorites',
    ATTRACTIONS_CACHE: 'tripspot_attractions_cache',
    UNSPLASH_RATE_LIMIT: 'tripspot_unsplash_limit',
    } as const


    export const ROUTES = {
    HOME: '/',
    LOGIN: '/login',
    REGISTER: '/register',
    SHOP: '/shop',
    PRODUCT_DETAIL: '/product/:id',
    DASHBOARD: '/dashboard',
    FAVORITES: '/favorites',
    CART: '/cart',
    ABOUT: '/about',
    NOT_FOUND: '/404',
    } as const


    export const ATTRACTION_CATEGORIES = {
    TOURISM: 'building.tourism',
    HISTORIC: 'building.historic',
    WORSHIP: 'building.place_of_worship',
    MUSEUM: 'entertainment.museum',
    PARK: 'leisure.park',
    } as const

    export const UI = {
    DEFAULT_ITEMS_PER_PAGE: 12,
    SKELETON_COUNT: 8,
    TOAST_DURATION: 3000, 
    DEBOUNCE_DELAY: 300, 
    ANIMATION_DURATION: 200, 
    } as const

    export const VALIDATION = {
    PASSWORD_MIN_LENGTH: 8,
    NAME_MIN_LENGTH: 2,
    NAME_MAX_LENGTH: 50,
    EMAIL_MAX_LENGTH: 255,
    } as const

    export const MAP_CONFIG = {
    DEFAULT_ZOOM: 15,
    DEFAULT_CENTER: {
        lat: 40.4168, 
        lng: -3.7038,
    },
    TILE_LAYER_URL: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    TILE_LAYER_ATTRIBUTION:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    } as const

    export const ERROR_MESSAGES = {
    GENERIC: 'Ha ocurrido un error. Por favor, intenta de nuevo.',
    NETWORK: 'Error de conexión. Verifica tu internet.',
    AUTH_FAILED: 'Email o contraseña incorrectos.',
    SESSION_EXPIRED: 'Tu sesión ha expirado. Por favor, inicia sesión nuevamente.',
    NOT_FOUND: 'El recurso solicitado no existe.',
    UNAUTHORIZED: 'No tienes permisos para realizar esta acción.',
    } as const


    export const SUCCESS_MESSAGES = {
    LOGIN: 'Sesión iniciada correctamente',
    REGISTER: 'Cuenta creada exitosamente',
    LOGOUT: 'Sesión cerrada',
    ADDED_TO_CART: 'Agregado al carrito',
    REMOVED_FROM_CART: 'Eliminado del carrito',
    ADDED_TO_FAVORITES: 'Agregado a favoritos',
    REMOVED_FROM_FAVORITES: 'Eliminado de favoritos',
    } as const