    // src/utils/translations.ts

    /**
     * Traducciones de categorías de Geoapify al español
     */
    export const CATEGORY_TRANSLATIONS: Record<string, string> = {
    // Turismo
    'tourism': 'Turismo',
    'tourism.attraction': 'Atracción Turística',
    'tourism.sights': 'Punto de Interés',
    'tourism.information': 'Información Turística',
    
    // Entretenimiento
    'entertainment': 'Entretenimiento',
    'entertainment.museum': 'Museo',
    'entertainment.culture': 'Centro Cultural',
    'entertainment.theme_park': 'Parque Temático',
    'entertainment.zoo': 'Zoológico',
    'entertainment.aquarium': 'Acuario',
    'entertainment.cinema': 'Cine',
    'entertainment.theatre': 'Teatro',
    'entertainment.nightclub': 'Discoteca',
    'entertainment.casino': 'Casino',
    
    // Edificios
    'building': 'Edificio',
    'building.historic': 'Edificio Histórico',
    'building.place_of_worship': 'Lugar de Culto',
    'building.cathedral': 'Catedral',
    'building.church': 'Iglesia',
    'building.mosque': 'Mezquita',
    'building.synagogue': 'Sinagoga',
    'building.temple': 'Templo',
    'building.monastery': 'Monasterio',
    'building.castle': 'Castillo',
    'building.palace': 'Palacio',
    'building.fortress': 'Fortaleza',
    'building.tower': 'Torre',
    
    // Ocio
    'leisure': 'Ocio',
    'leisure.park': 'Parque',
    'leisure.garden': 'Jardín',
    'leisure.playground': 'Zona de Juegos',
    'leisure.beach': 'Playa',
    'leisure.stadium': 'Estadio',
    'leisure.sports_centre': 'Centro Deportivo',
    
    // Comercio
    'commercial': 'Comercial',
    'commercial.shopping_mall': 'Centro Comercial',
    'commercial.marketplace': 'Mercado',
    'commercial.supermarket': 'Supermercado',
    
    // Servicios
    'service': 'Servicio',
    'service.hospital': 'Hospital',
    'service.police': 'Policía',
    'service.post_office': 'Oficina de Correos',
    'service.library': 'Biblioteca',
    
    // Comida
    'catering': 'Gastronomía',
    'catering.restaurant': 'Restaurante',
    'catering.cafe': 'Cafetería',
    'catering.bar': 'Bar',
    'catering.pub': 'Pub',
    'catering.fast_food': 'Comida Rápida',
    
    // Naturaleza
    'natural': 'Natural',
    'natural.water': 'Agua',
    'natural.mountain': 'Montaña',
    'natural.forest': 'Bosque',
    'natural.beach': 'Playa',
    
    // Transporte
    'public_transport': 'Transporte Público',
    'public_transport.station': 'Estación',
    'public_transport.airport': 'Aeropuerto',
    };

    /**
     * Obtener traducción de una categoría
     */
    export const translateCategory = (category: string): string => {
    // Intentar traducción exacta
    if (CATEGORY_TRANSLATIONS[category]) {
        return CATEGORY_TRANSLATIONS[category];
    }
    
    // Intentar con la categoría base (primera parte antes del punto)
    const baseCategory = category.split('.')[0];
    if (CATEGORY_TRANSLATIONS[baseCategory]) {
        return CATEGORY_TRANSLATIONS[baseCategory];
    }
    
    // Si no hay traducción, formatear el texto
    return category
        .split('.')
        .pop()!
        .split('_')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
    };

    /**
     * Obtener color del badge según la categoría
     */
    export const getCategoryColor = (category: string): 'default' | 'success' | 'warning' | 'danger' | 'info' => {
    if (category.includes('tourism')) return 'info';
    if (category.includes('museum') || category.includes('culture')) return 'success';
    if (category.includes('building') || category.includes('historic')) return 'warning';
    if (category.includes('worship') || category.includes('church') || category.includes('cathedral')) return 'default';
    if (category.includes('leisure') || category.includes('park')) return 'success';
    return 'default';
    };
