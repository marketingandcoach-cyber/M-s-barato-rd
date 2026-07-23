import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { mockProducts } from './src/productsData';

// Load environment variables
dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Initialize Gemini Client with correct User-Agent header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Catalog endpoint
app.get('/api/products', (req, res) => {
  try {
    const { store, category, search } = req.query;
    let filtered = [...mockProducts];

    if (store) {
      filtered = filtered.filter(p => p.store.toLowerCase() === (store as string).toLowerCase());
    }
    if (category) {
      filtered = filtered.filter(p => p.category.toLowerCase() === (category as string).toLowerCase());
    }
    if (search) {
      const q = (search as string).toLowerCase();
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    res.json(filtered);
  } catch (error: any) {
    res.status(500).json({ error: 'Error al obtener los productos', details: error.message });
  }
});

// Gemini Optimization endpoint
app.post('/api/gemini/optimize', async (req, res) => {
  const { listText } = req.body;

  if (!listText || typeof listText !== 'string' || listText.trim() === '') {
    res.status(400).json({ error: 'La lista de compras no puede estar vacía.' });
    return;
  }

  try {
    const catalogString = mockProducts.map(p => 
      `ID: ${p.id} | Nombre: ${p.name} | Precio: RD$ ${p.price} | Tienda: ${p.store} | Categoría: ${p.category} | Descripción: ${p.description}`
    ).join('\n');

    const systemInstruction = `Eres "DOMIAHORRO SHOP AI Optimizer", el asistente inteligente especialista en comparación de precios de la canasta familiar en República Dominicana.
Tu trabajo es analizar la lista de supermercado o compras del usuario (que puede contener víveres, embutidos, abarrotes o electrodomésticos en español con términos dominicanos como mangú, salami induveca, arroz campos, aceite crisol, plátano verde, etc.) y organizarla dividiéndola entre las principales cadenas de supermercados dominicanos para lograr el MAYOR AHORRO EN PESOS DOMINICANOS (RD$):

Perfiles de Cadenas Dominicanas:
1. "Sirena": Excelente precio en marcas masivas, víveres, carnes, electrodomésticos y ofertas de fin de semana.
2. "Jumbo": Gran variedad en frescos, abarrotes, tecnología y promociones especiales.
3. "Supermercados Bravo": Líder en marcas propias de alta calidad, carnes limpias, productos importados y panadería.
4. "El Nacional": Supermercado de alta gama, carnes gourmet, productos orgánicos y finos.
5. "Hipermercados Olé": Conocido como el rompe-precios en abarrotes masivos, víveres y productos de limpieza.
6. "Plaza Lama": Excelente en licores, cerveza Presidente fria, electrodomésticos y hogar.
7. "Aprecio": Supermercado de descuento con precios imbatibles en arroz, habichuelas, pollo y huevos.
8. "Garrido": Gran opción popular para limpieza, abarrotes en cantidad y bazar.
9. "MercaJumbo": Precios de mayorista para compras familiares de alto volumen.
10. "PriceSmart RD": Club de compras de volumen.

Instrucciones de Emparejamiento:
- Revisa el catálogo disponible que se te proporciona a continuación. Si un artículo de la lista del usuario coincide directamente con un producto del catálogo (o es un equivalente muy cercano), debes asignar el "matchedProductId" con su ID exacto y usar su precio exacto del catálogo.
- Si no hay una coincidencia exacta en el catálogo, genera un artículo realista para el usuario, asígnale la tienda sugerida idónea según el perfil y calcula un "estimatedPrice" (precio estimado realista en Pesos Dominicanos RD$).
- Para cada artículo, explica brevemente el "reason" de tu elección en buen español dominicano respetuoso y profesional.
- Ofrece una tienda alternativa razonable ("alternativeStore") y su precio aproximado en RD$ ("alternativePrice") para comparar, e indica el "itemSavings" en RD$ (cuánto dinero ahorra el usuario en RD$).
- Calcula un "totalSavingsEstimate" estimado en RD$ (pesos dominicanos).
- Proporciona un consejo general "overallAdvice" en español.

Catálogo disponible:
${catalogString}`;

    const userPrompt = `Optimiza esta lista de compras: "${listText}"`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            analyzedItems: {
              type: Type.ARRAY,
              description: "Lista de artículos procesados y distribuidos por tienda.",
              items: {
                type: Type.OBJECT,
                properties: {
                  originalQuery: { 
                    type: Type.STRING, 
                    description: "Nombre del artículo tal como lo escribió el usuario." 
                  },
                  matchedProductId: { 
                    type: Type.STRING, 
                    description: "ID exacto del producto del catálogo si hubo coincidencia directa (ej: 'm1', 'p2', etc.). Si no coincide, dejar vacío o nulo." 
                  },
                  suggestedStore: { 
                    type: Type.STRING, 
                    description: "Debe ser exactamente una de estas: 'Sirena', 'Jumbo', 'Supermercados Bravo', 'El Nacional', 'Hipermercados Olé', 'Plaza Lama', 'Aprecio', 'Garrido', 'MercaJumbo' o 'PriceSmart RD'." 
                  },
                  estimatedPrice: { 
                    type: Type.NUMBER, 
                    description: "Precio exacto del catálogo o precio estimado en Pesos Dominicanos (RD$)." 
                  },
                  reason: { 
                    type: Type.STRING, 
                    description: "Explicación breve en español sobre por qué se sugiere esta tienda o este artículo." 
                  },
                  alternativeStore: { 
                    type: Type.STRING, 
                    description: "Tienda alternativa para comparar (opcional)." 
                  },
                  alternativePrice: { 
                    type: Type.NUMBER, 
                    description: "Precio aproximado en la tienda alternativa (opcional)." 
                  },
                  itemSavings: {
                    type: Type.NUMBER,
                    description: "Ahorro directo estimado en euros al elegir esta tienda frente a la alternativa o al precio habitual."
                  }
                },
                required: ["originalQuery", "suggestedStore", "estimatedPrice", "reason"]
              }
            },
            totalSavingsEstimate: { 
              type: Type.NUMBER, 
              description: "Ahorro total estimado en euros al optimizar la compra de esta manera (ej: 12.50)." 
            },
            overallAdvice: { 
              type: Type.STRING, 
              description: "Resumen o consejo estratégico de compra en español para el usuario." 
            }
          },
          required: ["analyzedItems", "totalSavingsEstimate", "overallAdvice"]
        }
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error('Gemini no devolvió un texto válido.');
    }

    const optimizationResult = JSON.parse(resultText.trim());
    res.json(optimizationResult);

  } catch (error: any) {
    console.error('Error in Gemini API route:', error);
    res.status(500).json({ error: 'Error al procesar la optimización con Inteligencia Artificial', details: error.message });
  }
});

// Vite & Static file handler
const isProduction = process.env.NODE_ENV === 'production';

async function setupServer() {
  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[MultiCart Shop] Server running on http://localhost:${PORT}`);
  });
}

setupServer();
