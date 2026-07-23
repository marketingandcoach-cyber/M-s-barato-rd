import { Product, DominicanBundle } from './types';

export const mockProducts: Product[] = [
  // CANASTA BÁSICA (Arroz, Habichuelas, Aceite, Harina, Pastas)
  {
    id: 'rd1',
    name: 'Arroz Selecto Campos Premium (10 lbs)',
    price: 365.00,
    store: 'Sirena',
    category: 'Canasta Básica',
    rating: 4.9,
    unit: '10 lbs',
    description: 'Arroz de grano largo entero y blanco de primera calidad. Rendimiento superior para el almuerzo dominicano.',
    originalPrice: 420.00,
    allStorePrices: [
      { store: 'Sirena', price: 365.00, inStock: true, isLowestPrice: true },
      { store: 'Hipermercados Olé', price: 372.00, inStock: true },
      { store: 'Aprecio', price: 375.00, inStock: true },
      { store: 'Supermercados Bravo', price: 389.00, inStock: true },
      { store: 'Jumbo', price: 395.00, inStock: true },
      { store: 'El Nacional', price: 420.00, inStock: true }
    ]
  },
  {
    id: 'rd2',
    name: 'Aceite Crisol de Soya 100% Puro (128 oz / 1 Galón)',
    price: 695.00,
    store: 'Hipermercados Olé',
    category: 'Canasta Básica',
    rating: 4.8,
    unit: '128 oz',
    description: 'El aceite vegetal líder en los hogares dominicanos. Cero colesterol, ideal para fritos y guisados.',
    originalPrice: 760.00,
    allStorePrices: [
      { store: 'Hipermercados Olé', price: 695.00, inStock: true, isLowestPrice: true },
      { store: 'Sirena', price: 710.00, inStock: true },
      { store: 'Garrido', price: 715.00, inStock: true },
      { store: 'Plaza Lama', price: 725.00, inStock: true },
      { store: 'Supermercados Bravo', price: 740.00, inStock: true },
      { store: 'El Nacional', price: 760.00, inStock: true }
    ]
  },
  {
    id: 'rd3',
    name: 'Habichuelas Rojas Goya (Funda 800g / ~2 lbs)',
    price: 95.00,
    store: 'Aprecio',
    category: 'Canasta Básica',
    rating: 4.8,
    unit: '800g',
    description: 'Habichuelas rojas de grano tierno seleccionadas. Indispensable para la bandera dominicana.',
    originalPrice: 120.00,
    allStorePrices: [
      { store: 'Aprecio', price: 95.00, inStock: true, isLowestPrice: true },
      { store: 'Sirena', price: 99.00, inStock: true },
      { store: 'Garrido', price: 102.00, inStock: true },
      { store: 'Jumbo', price: 108.00, inStock: true },
      { store: 'Supermercados Bravo', price: 112.00, inStock: true },
      { store: 'El Nacional', price: 120.00, inStock: true }
    ]
  },
  {
    id: 'rd4',
    name: 'Spaghetti Milano Enriquecido (Funda 400g)',
    price: 42.00,
    store: 'Supermercados Bravo',
    category: 'Canasta Básica',
    rating: 4.7,
    unit: '400g',
    description: 'Pasta de sémola de trigo duro. Cocción rápida al dente para espaguetis guisados estilo dominicano.',
    originalPrice: 52.00,
    allStorePrices: [
      { store: 'Supermercados Bravo', price: 42.00, inStock: true, isLowestPrice: true },
      { store: 'Aprecio', price: 44.00, inStock: true },
      { store: 'Sirena', price: 45.00, inStock: true },
      { store: 'Hipermercados Olé', price: 46.00, inStock: true },
      { store: 'Jumbo', price: 48.00, inStock: true }
    ]
  },
  {
    id: 'rd5',
    name: 'Pasta de Tomate Victorina Concentrada (Lata 400g)',
    price: 65.00,
    store: 'Garrido',
    category: 'Canasta Básica',
    rating: 4.9,
    unit: '400g',
    description: 'La salsa y sazón dominicano por excelencia. Color intenso y sabor concentrado para carnes y habichuelas.',
    originalPrice: 82.00,
    allStorePrices: [
      { store: 'Garrido', price: 65.00, inStock: true, isLowestPrice: true },
      { store: 'Hipermercados Olé', price: 68.00, inStock: true },
      { store: 'Sirena', price: 72.00, inStock: true },
      { store: 'Supermercados Bravo', price: 75.00, inStock: true },
      { store: 'El Nacional', price: 82.00, inStock: true }
    ]
  },
  {
    id: 'rd6',
    name: 'Café Santo Domingo Molido Original (1 lb / 454g)',
    price: 295.00,
    store: 'Sirena',
    category: 'Canasta Básica',
    rating: 5.0,
    unit: '1 lb',
    description: 'El café de los dominicanos. Tueste medio aromático de la Cordillera Central.',
    originalPrice: 345.00,
    allStorePrices: [
      { store: 'Sirena', price: 295.00, inStock: true, isLowestPrice: true },
      { store: 'Hipermercados Olé', price: 299.00, inStock: true },
      { store: 'Jumbo', price: 305.00, inStock: true },
      { store: 'Plaza Lama', price: 310.00, inStock: true },
      { store: 'Supermercados Bravo', price: 325.00, inStock: true },
      { store: 'El Nacional', price: 345.00, inStock: true }
    ]
  },

  // CARNES Y EMBUTIDOS (Salami, Pollo, Res, Queso, Jamón)
  {
    id: 'rd7',
    name: 'Salami Induveca Súper Especial (Tubo 1.5 lbs)',
    price: 285.00,
    store: 'Supermercados Bravo',
    category: 'Carnes y Embutidos',
    rating: 4.9,
    unit: '1.5 lbs',
    description: 'El auténtico salami dominicano con el toque criollo perfecto para el manguito con queso y huevo.',
    originalPrice: 335.00,
    allStorePrices: [
      { store: 'Supermercados Bravo', price: 285.00, inStock: true, isLowestPrice: true },
      { store: 'Aprecio', price: 289.00, inStock: true },
      { store: 'Sirena', price: 295.00, inStock: true },
      { store: 'Hipermercados Olé', price: 298.00, inStock: true },
      { store: 'Jumbo', price: 310.00, inStock: true },
      { store: 'El Nacional', price: 335.00, inStock: true }
    ]
  },
  {
    id: 'rd8',
    name: 'Pollo Fresco Entero Limpio (Por Libra)',
    price: 78.00,
    store: 'Aprecio',
    category: 'Carnes y Embutidos',
    rating: 4.7,
    unit: 'Por Libra',
    description: 'Pollo criollo fresco de granja limpia. Carne tierno sin marinados artificiales.',
    originalPrice: 92.00,
    allStorePrices: [
      { store: 'Aprecio', price: 78.00, inStock: true, isLowestPrice: true },
      { store: 'Supermercados Bravo', price: 79.00, inStock: true },
      { store: 'Sirena', price: 82.00, inStock: true },
      { store: 'Hipermercados Olé', price: 84.00, inStock: true },
      { store: 'Jumbo', price: 86.00, inStock: true },
      { store: 'El Nacional', price: 92.00, inStock: true }
    ]
  },
  {
    id: 'rd9',
    name: 'Queso Freír Don Pedro / Geo Criollo (1 lb)',
    price: 240.00,
    store: 'Sirena',
    category: 'Carnes y Embutidos',
    rating: 4.8,
    unit: '1 lb',
    description: 'Queso blanco especial para freír que no se derrite en el sartén y queda crujiente por fuera.',
    originalPrice: 285.00,
    allStorePrices: [
      { store: 'Sirena', price: 240.00, inStock: true, isLowestPrice: true },
      { store: 'Plaza Lama', price: 245.00, inStock: true },
      { store: 'Supermercados Bravo', price: 255.00, inStock: true },
      { store: 'Jumbo', price: 265.00, inStock: true },
      { store: 'El Nacional', price: 285.00, inStock: true }
    ]
  },
  {
    id: 'rd10',
    name: 'Carne de Res Molida Magra 85/15 (Por Libra)',
    price: 185.00,
    store: 'El Nacional',
    category: 'Carnes y Embutidos',
    rating: 4.9,
    unit: 'Por Libra',
    description: 'Corte magro fresco seleccionado de ganado de primera. Excelente para pastelón de plátano maduro.',
    originalPrice: 220.00,
    allStorePrices: [
      { store: 'El Nacional', price: 185.00, inStock: true, isLowestPrice: true },
      { store: 'Supermercados Bravo', price: 189.00, inStock: true },
      { store: 'Jumbo', price: 195.00, inStock: true },
      { store: 'Sirena', price: 199.00, inStock: true }
    ]
  },

  // VÍVERES Y FRESCOS (Plátanos, Yuca, Guineitos, Aguacate)
  {
    id: 'rd11',
    name: 'Plátano Verde Barahona (Unidad)',
    price: 18.00,
    store: 'Hipermercados Olé',
    category: 'Víveres y Frescos',
    rating: 4.9,
    unit: 'Unidad',
    description: 'Plátano verde de primera calidad de la región sur. Textura sueva y perfecto para manguito suave o tostones.',
    originalPrice: 28.00,
    allStorePrices: [
      { store: 'Hipermercados Olé', price: 18.00, inStock: true, isLowestPrice: true },
      { store: 'Garrido', price: 19.00, inStock: true },
      { store: 'Aprecio', price: 20.00, inStock: true },
      { store: 'Sirena', price: 22.00, inStock: true },
      { store: 'Supermercados Bravo', price: 24.00, inStock: true },
      { store: 'Jumbo', price: 25.00, inStock: true },
      { store: 'El Nacional', price: 28.00, inStock: true }
    ]
  },
  {
    id: 'rd12',
    name: 'Aguacate Mantequilla Seleccionado (Unidad Grande)',
    price: 45.00,
    store: 'Jumbo',
    category: 'Víveres y Frescos',
    rating: 4.8,
    unit: 'Unidad',
    description: 'Aguacate cremoso de piel verde suave. El acompañante estrella del almuerzo dominicano.',
    originalPrice: 65.00,
    allStorePrices: [
      { store: 'Jumbo', price: 45.00, inStock: true, isLowestPrice: true },
      { store: 'Sirena', price: 48.00, inStock: true },
      { store: 'Supermercados Bravo', price: 50.00, inStock: true },
      { store: 'El Nacional', price: 58.00, inStock: true }
    ]
  },
  {
    id: 'rd13',
    name: 'Yuca Mocana Suave (Por Libra)',
    price: 28.00,
    store: 'Aprecio',
    category: 'Víveres y Frescos',
    rating: 4.7,
    unit: 'Por Libra',
    description: 'Yuca seleccionada de Moca, blanda y sin hebras. Ideal para hervir con cebollitas salteadas.',
    originalPrice: 38.00,
    allStorePrices: [
      { store: 'Aprecio', price: 28.00, inStock: true, isLowestPrice: true },
      { store: 'Sirena', price: 30.00, inStock: true },
      { store: 'Supermercados Bravo', price: 32.00, inStock: true },
      { store: 'El Nacional', price: 38.00, inStock: true }
    ]
  },

  // LÁCTEOS Y HUEVOS
  {
    id: 'rd14',
    name: 'Leche Rica Entera UHT con Calcio (Tetra Pak 1 Litro)',
    price: 85.00,
    store: 'Sirena',
    category: 'Lácteos y Huevos',
    rating: 4.9,
    unit: '1 Litro',
    description: 'La leche número uno en nutrición para la familia dominicana. Larga duración sin refrigeración antes de abrir.',
    originalPrice: 98.00,
    allStorePrices: [
      { store: 'Sirena', price: 85.00, inStock: true, isLowestPrice: true },
      { store: 'Plaza Lama', price: 87.00, inStock: true },
      { store: 'Hipermercados Olé', price: 88.00, inStock: true },
      { store: 'Supermercados Bravo', price: 90.00, inStock: true },
      { store: 'El Nacional', price: 98.00, inStock: true }
    ]
  },
  {
    id: 'rd15',
    name: 'Cartón de Huevos Frescos Granjas Vega (Cartón 30 Unidades)',
    price: 225.00,
    store: 'MercaJumbo',
    category: 'Lácteos y Huevos',
    rating: 4.9,
    unit: '30 Unids',
    description: 'Huevos A-Grandes frescos de granjas locales. Excelente aporte de proteína diaria al mejor precio.',
    originalPrice: 275.00,
    allStorePrices: [
      { store: 'MercaJumbo', price: 225.00, inStock: true, isLowestPrice: true },
      { store: 'Aprecio', price: 229.00, inStock: true },
      { store: 'Garrido', price: 235.00, inStock: true },
      { store: 'Sirena', price: 245.00, inStock: true },
      { store: 'Supermercados Bravo', price: 255.00, inStock: true },
      { store: 'El Nacional', price: 275.00, inStock: true }
    ]
  },

  // BEBIDAS Y LICORES
  {
    id: 'rd16',
    name: 'Cerveza Presidente Fria Tipo Pilsener (Empaque 6-Pack Botellas 12oz)',
    price: 680.00,
    store: 'Plaza Lama',
    category: 'Bebidas y Licores',
    rating: 5.0,
    unit: '6-Pack',
    description: 'El orgullo dominicano servido en su punto de congelación ideal "vestida de novia".',
    originalPrice: 760.00,
    allStorePrices: [
      { store: 'Plaza Lama', price: 680.00, inStock: true, isLowestPrice: true },
      { store: 'Sirena', price: 690.00, inStock: true },
      { store: 'Jumbo', price: 695.00, inStock: true },
      { store: 'Hipermercados Olé', price: 710.00, inStock: true },
      { store: 'Supermercados Bravo', price: 730.00, inStock: true },
      { store: 'PriceSmart RD', price: 750.00, inStock: true }
    ]
  },
  {
    id: 'rd17',
    name: 'Refresco Coca-Cola Sabor Original (Botella Pet 2 Litros)',
    price: 110.00,
    store: 'Sirena',
    category: 'Bebidas y Licores',
    rating: 4.8,
    unit: '2 Litros',
    description: 'Bebida gaseosa refrescante para compartir en las comidas familiares y cumpleaños.',
    originalPrice: 130.00,
    allStorePrices: [
      { store: 'Sirena', price: 110.00, inStock: true, isLowestPrice: true },
      { store: 'Hipermercados Olé', price: 112.00, inStock: true },
      { store: 'Plaza Lama', price: 115.00, inStock: true },
      { store: 'Supermercados Bravo', price: 120.00, inStock: true }
    ]
  },

  // LIMPIEZA Y CUIDADO
  {
    id: 'rd18',
    name: 'Detergente en Polvo Arcoíris Multiusos (Funda 1 kg / 2.2 lbs)',
    price: 145.00,
    store: 'Garrido',
    category: 'Limpieza y Cuidado',
    rating: 4.6,
    unit: '1 kg',
    description: 'Detergente con alto poder quitamanchas y fragancia fresca duradera para ropa blanca y de color.',
    originalPrice: 180.00,
    allStorePrices: [
      { store: 'Garrido', price: 145.00, inStock: true, isLowestPrice: true },
      { store: 'Aprecio', price: 149.00, inStock: true },
      { store: 'Sirena', price: 155.00, inStock: true },
      { store: 'Hipermercados Olé', price: 159.00, inStock: true },
      { store: 'Jumbo', price: 168.00, inStock: true }
    ]
  },
  {
    id: 'rd19',
    name: 'Suavizante Suavitel Fresca Primavera (Botella 850 ml)',
    price: 135.00,
    store: 'Hipermercados Olé',
    category: 'Limpieza y Cuidado',
    rating: 4.7,
    unit: '850 ml',
    description: 'Mantiene las telas suaves, esponjosas y facilita el planchado con aroma duradero.',
    originalPrice: 165.00,
    allStorePrices: [
      { store: 'Hipermercados Olé', price: 135.00, inStock: true, isLowestPrice: true },
      { store: 'Sirena', price: 139.00, inStock: true },
      { store: 'Plaza Lama', price: 145.00, inStock: true },
      { store: 'Supermercados Bravo', price: 152.00, inStock: true }
    ]
  },

  // ELECTRO Y HOGAR
  {
    id: 'rd20',
    name: 'Air Fryer Freidora de Aire Oster Digital 4L',
    price: 3490.00,
    store: 'Plaza Lama',
    category: 'Electro y Hogar',
    rating: 4.9,
    unit: 'Unidad',
    description: 'Cocina rápida con 99.5% menos aceite. Cesta antiadherente extraíble y pantalla táctil LED.',
    originalPrice: 4290.00,
    allStorePrices: [
      { store: 'Plaza Lama', price: 3490.00, inStock: true, isLowestPrice: true },
      { store: 'Jumbo', price: 3690.00, inStock: true },
      { store: 'Sirena', price: 3790.00, inStock: true },
      { store: 'El Nacional', price: 4100.00, inStock: true }
    ]
  }
];

export const dominicanBundles: DominicanBundle[] = [
  {
    id: 'b1',
    title: 'Los Tres Golpes Dominicales',
    subtitle: 'El desayuno clásico nacional',
    iconName: 'Utensils',
    badge: 'MÁS POPULAR RD$',
    description: 'Ingredientes exactos para preparar un mangú suave con salami Induveca frito, queso de freír crujiente y huevos fritos.',
    items: [
      { productId: 'rd11', qty: 6 }, // 6 Plátanos verdes
      { productId: 'rd7', qty: 1 },  // Salami Induveca
      { productId: 'rd9', qty: 1 },  // Queso de freír
      { productId: 'rd15', qty: 1 }, // Cartón de huevos
      { productId: 'rd2', qty: 1 }   // Aceite Crisol
    ]
  },
  {
    id: 'b2',
    title: 'La Comprita Quincenal Familiar',
    subtitle: 'Ahorro masivo en la Canasta Básica',
    iconName: 'ShoppingBag',
    badge: 'AHORRO MÁXIMO',
    description: 'Los productos de mayor consumo para alimentar a una familia dominicana de 4 personas durante 15 días.',
    items: [
      { productId: 'rd1', qty: 1 }, // Arroz Campos 10lbs
      { productId: 'rd2', qty: 1 }, // Aceite Crisol Galón
      { productId: 'rd3', qty: 2 }, // Habichuelas Goya
      { productId: 'rd6', qty: 1 }, // Café Santo Domingo 1lb
      { productId: 'rd8', qty: 4 }, // 4 lbs Pollo fresco
      { productId: 'rd14', qty: 3 },// 3 Litros Leche Rica
      { productId: 'rd18', qty: 1 } // Detergente Arcoíris
    ]
  },
  {
    id: 'b3',
    title: 'Sancocho Criollo de Fin de Semana',
    subtitle: 'Para compartir con vecinos y familia',
    iconName: 'Flame',
    badge: 'ESPECIAL CRIOLLO',
    description: 'Víveres frescos, pollo, res, mazorca y verduras de sazón para la fiesta dominicana tradicional.',
    items: [
      { productId: 'rd11', qty: 8 },// Plátanos
      { productId: 'rd13', qty: 3 },// Yuca
      { productId: 'rd8', qty: 3 }, // Pollo fresco
      { productId: 'rd10', qty: 2 },// Carne res
      { productId: 'rd12', qty: 2 } // Aguacates
    ]
  }
];
