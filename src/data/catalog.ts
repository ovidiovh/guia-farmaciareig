import productImages from "./product-images.json";

export type Product = {
  name: string;
  url: string;
  use: string;
  note?: string;
};

export function imageFor(url: string): string | null {
  const slug = url.split("/").pop() ?? "";
  return (productImages as Record<string, string>)[slug] ?? null;
}

export const voeProducts: Product[] = [
  {
    name: "VOE Mentonera Estándar 1003 Alabaster Talla S",
    url: "https://farmaciareig.net/es-es/product/voe-mentonera-estandar-1003-alabaster-talla-s",
    use: "Compresión de la zona mentoniana. Talla S: contorno de cuello aprox. 27–31 cm.",
    note: "Hay tallas M y L según contorno de cuello. Confirma la talla antes de comprar.",
  },
  {
    name: "VOE Mentonera Reforzada 1002 Talla S",
    url: "https://farmaciareig.net/es-es/product/voe-mentonera-reforzada-1002-talla-s",
    use: "Mentón, mandíbula y cuello. Doble tejido para más compresión que la estándar.",
  },
  {
    name: "VOE Mentonera Reforzada Talla M",
    url: "https://farmaciareig.net/es-es/product/voe-mentonera-reforzada-talla-m",
    use: "Misma mentonera reforzada, talla M.",
  },
  {
    name: "Mentonera Sin Costuras VOE 1006 Talla M Color Maquillaje",
    url: "https://farmaciareig.net/es-es/product/mentonera-sin-costuras-voe-1006-talla-m-color-maquillaje",
    use: "Clean Cut, sin costuras, recortable en la zona auricular. Color maquillaje.",
  },
  {
    name: "VOE Mentonera Sin Costuras Con Maquillaje 1006 Talla S",
    url: "https://farmaciareig.net/es-es/product/voe-mentonera-sin-costuras-con-maquillaje-modelo-1006-talla-s",
    use: "Misma línea 1006, talla S, color maquillaje.",
  },
  {
    name: "Banda Facial Postoperatoria VOE Ref. 1004 Blanco Talla única",
    url: "https://farmaciareig.net/es-es/product/banda-facial-postoperatoria-voe-ref-1004-blanco-talla-unica",
    use: "Banda facial de apoyo. No sustituye a la mentonera cuando el cirujano pide compresión de mentón y cuello.",
  },
  {
    name: "Sujetador Postoperatorio VOE 2012-VF Visón Copa B Talla 95",
    url: "https://farmaciareig.net/es-es/product/sujetador-postoperatorio-voe-2012-vf-vison-copa-b-talla-95",
    use: "Cremallera frontal, copas sin costuras, sin aros. Talla 95 = M. Copa B.",
    note: "La gama del modelo va de la 80 (XXS) a la 105 (XL). Confirma copa, talla y color.",
  },
  {
    name: "Sujetador Postoperatorio VOE 2020C-VF Negro Talla 90 Copa C",
    url: "https://farmaciareig.net/es-es/product/sujetador-postoperatorio-voe-2020c-vf-negro-talla-90-copa-c",
    use: "Sujetador postoperatorio y postmastectomía, negro, copa C, talla 90.",
  },
  {
    name: "VOE Sujetador Postquirúrgico Sin Copa 2061N-VF Basic Negro",
    url: "https://farmaciareig.net/es-es/product/voe-sujetador-postquirurgico-sin-copa-2061n-vf-basic-negro",
    use: "Sin copa y sin aros, abertura frontal, tejido multi stretch.",
  },
  {
    name: "Sujetador Postoperatorio VOE Mima Negro Copa B Talla 105",
    url: "https://farmaciareig.net/es-es/product/sujetador-postoperatorio-voe-mima-negro-copa-b-talla-105",
    use: "Línea Mima, negro, copa B, talla 105.",
  },
  {
    name: "VOE Nuha Ébano Sujetador Postoperatorio Negro Copa B Talla 85",
    url: "https://farmaciareig.net/es-es/product/voe-nuha-ebano-sujetador-postoperatorio-negro-copa-b-talla-85",
    use: "Línea Nuha, negro, copa B, talla 85.",
  },
  {
    name: "Faja Postoperatoria VOE 3004E-2 Prolongación Abdominal Por Encima De Rodilla Negra",
    url: "https://farmaciareig.net/es-es/product/faja-postoperatoria-voe-3004e-2-prolongacion-abdominal-por-encima-de-rodilla-negra",
    use: "Liposucción de abdomen, flancos, cartucheras y muslos. Corchetes en 3 posiciones.",
  },
  {
    name: "VOE Faja 3004E Prolongación Abdominal Por Encima De Rodilla Talla 90",
    url: "https://farmaciareig.net/es-es/product/voe-faja-3004e-prolongacion-abdominal-por-encima-de-rodilla-talla-90",
    use: "Misma familia 3004E, talla 90.",
  },
  {
    name: "Faja Postoperatoria VOE X-Shape 3004X-2 Talla 85",
    url: "https://farmaciareig.net/es-es/product/faja-postoperatoria-voe-x-shape-3004x-2-transferencia-de-grasa-a-gluteos-talla-85",
    use: "Transferencia de grasa a glúteos: comprime zonas donantes y deja libre la proyección glútea. Talla 85 = XS.",
    note: "La talla se elige con medidas de pecho, cintura y cadera previas a la cirugía.",
  },
  {
    name: "VOE 3006 Faja Por Debajo De Rodilla Beige Talla S",
    url: "https://farmaciareig.net/es-es/product/voe-3006-faja-por-debajo-de-rodilla-beige-talla-s",
    use: "Faja por debajo de la rodilla, beige, talla S.",
  },
  {
    name: "VOE Faja Post Liposucción 3009Z-2 Por Debajo De Rodilla Talla S",
    url: "https://farmaciareig.net/es-es/product/voe-faja-post-liposuccion-3009z-2-con-prolongacion-abdominales-por-debajo-de-rodilla-talla-s",
    use: "Prolongación abdominal por debajo de la rodilla, con cremalleras, talla S.",
  },
  {
    name: "Faja Abdominal VOE 3004-2 XL Prolongada Postquirúrgica",
    url: "https://farmaciareig.net/es-es/product/faja-abdominal-voe-3004-2-xl-prolongada-postquirurgica",
    use: "Faja abdominal prolongada postquirúrgica, talla XL.",
  },
  {
    name: "VOE Manga de Lipo Modelo 1008 Talla M Beige",
    url: "https://farmaciareig.net/es-es/product/voe-manga-de-lipo-modelo-1008-talla-m-color-beige",
    use: "Compresión para brazos tras liposucción o braquioplastia. Dos mangas unidas en una sola prenda.",
    note: "Talla M: contorno de la mitad del brazo de 27–30 cm.",
  },
  {
    name: "VOE Chaleco Hombre Apertura Frontal 5007S-2 Talla 95",
    url: "https://farmaciareig.net/es-es/product/voe-chaleco-hombre-apertura-frontal-negro-t-95-5007s-2",
    use: "Chaleco corto sin mangas para cirugía pectoral o ginecomastia. Abertura frontal con tres hileras de corchetes.",
    note: "Color negro. Talla 95 = M.",
  },
];

export const diabetesProducts: Product[] = [
  {
    name: "Monitor Glucosa GlucoMen iCan CGM Sensor",
    url: "https://farmaciareig.net/es-es/product/monitor-glucosa-glucomen-ican-cgm-sensor",
    use: "Sensor CGM de hasta 15 días. Lecturas cada 3 minutos. App iCan. Menos pinchazos de rutina.",
  },
  {
    name: "Prim Ytex Brazalete Para Sensor FreeStyle Libre 2 Y 3",
    url: "https://farmaciareig.net/es-es/product/prim-ytex-brazalete-para-sensor-freestyle-libre-2-y-3",
    use: "Sujeción de FreeStyle Libre 2 y 3 en deporte, playa y agua. Brazo 25–45 cm. Talla única.",
  },
  {
    name: "Brazalete Tubular YTEX T-M/L 31-36 cm",
    url: "https://farmaciareig.net/es-es/product/brazalete-tubular-ytex-t-m-l-31-36-cm",
    use: "Brazalete textil de secado rápido para sujetar el sensor CGM. Perímetro de brazo 31–36 cm.",
  },
  {
    name: "Lancetas FreeStyle 50 Unidades",
    url: "https://farmaciareig.net/es-es/product/lancetas-freestyle-50-unidades",
    use: "Lancetas para control capilar de apoyo cuando el CGM y los síntomas no coinciden.",
  },
  {
    name: "OMRON Complete HEM-7530T-E3 Tensiómetro Brazo Con ECG",
    url: "https://farmaciareig.net/es-es/product/omron-complete-hem-7530t-e3-tensiometro-brazo-con-ecg",
    use: "Tensión de brazo + ECG de una derivación. Manguito 22–42 cm. App OMRON connect.",
  },
  {
    name: "Tensiómetro Omron M3 Comfort HEM-7154-E",
    url: "https://farmaciareig.net/es-es/product/tensiometro-omron-m3-comfort-hem-7154-e",
    use: "Tensiómetro de brazo automático. Manguito 22–42 cm. Memoria para 2 usuarios.",
  },
  {
    name: "OMRON Evolv Tensiómetro De Brazo Todo En Uno HEM-7600T-E",
    url: "https://farmaciareig.net/es-es/product/omron-evolv-tensiometro-de-brazo-todo-en-uno-hem-7600t-e",
    use: "Todo en uno, sin tubos. Manguito Intelli Wrap 22–42 cm. Bluetooth.",
  },
  {
    name: "OMRON Manguito Intelli Wrap HEM-FL31 22-42 cm",
    url: "https://farmaciareig.net/es-es/product/omron-manguito-intelli-wrap-hem-fl31-brazalete-universal-22-42cm",
    use: "Manguito de recambio 22–42 cm. Mide el perímetro a mitad entre hombro y codo.",
  },
];

export const diabetesCgmProducts: Product[] = diabetesProducts.filter((product) =>
  product.url.includes("glucomen-ican"),
);

export const diabetesSensorProtectProducts: Product[] = diabetesProducts.filter((product) =>
  ["prim-ytex-brazalete-para-sensor-freestyle-libre-2-y-3", "brazalete-tubular-ytex-t-m-l-31-36-cm", "lancetas-freestyle-50-unidades"].some((slug) =>
    product.url.endsWith(slug),
  ),
);

export const diabetesCuffProducts: Product[] = diabetesProducts.filter((product) =>
  product.url.includes("omron-manguito-intelli-wrap"),
);

export const diabetesTensiometerProducts: Product[] = diabetesProducts.filter((product) =>
  ["omron-complete-hem-7530t-e3-tensiometro-brazo-con-ecg", "tensiometro-omron-m3-comfort-hem-7154-e", "omron-evolv-tensiometro-de-brazo-todo-en-uno-hem-7600t-e"].some((slug) =>
    product.url.endsWith(slug),
  ),
);

export const ivbProducts: Product[] = [
  {
    name: "IVB Magnesio Total 180 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-magnesio-total-180-capsulas",
    use: "Descanso, músculos y sistema nervioso. 2 cápsulas al día, con comida.",
  },
  {
    name: "IVB Magnesio Total 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-magnesio-total-60-capsulas",
    use: "Misma fórmula en formato de 60 cápsulas.",
  },
  {
    name: "IVB Somnilove Sabor Neutro 180 g",
    url: "https://farmaciareig.net/es-es/product/ivb-somnilove-sabor-neutro-180-gramos",
    use: "Descanso nocturno. Glicina, pasiflora, melisa y L-teanina. Sin melatonina.",
  },
  {
    name: "IVB Stress OFF 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-stress-off-60-capsulas",
    use: "Estrés diario. Adaptógenos: reishi, eleuterococo y schisandra.",
  },
  {
    name: "IVB FemmeBalance 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-femmebalance-60-capsulas",
    use: "Fórmula que se consulta en relación con el ciclo femenino. 2 cápsulas al día con el estómago lleno.",
  },
  {
    name: "IVB Myo-Inositol Plus 144 g",
    url: "https://farmaciareig.net/es-es/product/ivb-myo-inositol-plus-144-g",
    use: "Myo-inositol, NAC, zinc y cobre. Polvo sabor piña.",
  },
  {
    name: "IVB MenoMaster 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-menomaster-60-capsulas",
    use: "Fórmula que se consulta en peri y menopausia. Isoflavonas de soja, valeriana, salvia y azafrán.",
  },
  {
    name: "IVB SatiSens 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-satisens-60-capsulas",
    use: "Complemento que se consulta cuando se busca una fórmula relacionada con el apetito. 2 cápsulas al día, 6–8 h antes del pico de apetito.",
  },
  {
    name: "IVB Metabolic-Max 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-metabolic-max-60-capsulas",
    use: "Berberina fitosomada, gimnema, cardo mariano y cromo. Consultar si tomas medicación.",
  },
  {
    name: "IVB FerroPlus 90 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-ferroplus-90-capsulas",
    use: "Hierro bisglicinato, vitamina C, cobre, B12 y folatos. 1 cápsula al día.",
  },
  {
    name: "IVB TyroEnergy 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-tyroenergy-60-capsulas",
    use: "Rhodiola, yodo, selenio y Q10. Con comida. No sustituye la medicación tiroidea.",
  },
  {
    name: "IVB Energy Up 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-energy-up-60-capsulas",
    use: "Energía sin cafeína. Ginseng, rhodiola, cordyceps, Q10 y vitaminas.",
  },
  {
    name: "IVB Memory-On 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-memory-on-60-capsulas",
    use: "Citicolina Cognizin, zinc y cobre. Fórmula que se consulta para memoria y concentración.",
  },
  {
    name: "IVB Vita C 500 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-vita-c-500-60-capsulas",
    use: "500 mg de vitamina C por cápsula. 1 cápsula al día.",
  },
  {
    name: "IVB Zerodol PEA 500 mg 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-zerodol-pea-500-mg-60-capsulas",
    use: "PEA 500 mg. 1 cápsula al día, preferiblemente con comida.",
  },
  {
    name: "IVB Zinc Plus 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-zinc-plus-60-capsulas",
    use: "Zinc y cobre. Separar de magnesio y de café o té.",
  },
  {
    name: "IVB Vitamina D3+K2 90 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-vitamina-d3-k2-90-capsulas",
    use: "D3 1000 UI + K2 MK-7. 1 cápsula al día.",
  },
  {
    name: "IVB Creamag Fresa-Kiwi 300 g",
    url: "https://farmaciareig.net/es-es/product/ivb-creamag-fresa-kiwi-300-g",
    use: "Magnesio en polvo sabor fresa-kiwi. Alternativa al formato cápsula.",
  },
  {
    name: "IVB Circudren 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-circudren-60-capsulas",
    use: "Extractos vegetales. Fórmula que se consulta cuando se habla de piernas cansadas.",
  },
  {
    name: "IVB Omega 3 Rico en DHA 30 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-omega-3-rico-en-dha-30-capsulas",
    use: "Omega 3 de aceite de pescado, con EPA y DHA. 1 cápsula al día.",
    note: "Una vez abierto, conservar en la nevera.",
  },
  {
    name: "IVB Vegan Omega 3+ 30 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-vegan-omega-3-30-capsulas",
    use: "Omega 3 de microalga, con EPA y DHA. Opción sin pescado para dietas veganas o vegetarianas.",
    note: "1 cápsula al día, preferiblemente con la comida.",
  },
  {
    name: "IVB FiberTotal Chocolate 120 g 20 Dosis",
    url: "https://farmaciareig.net/es-es/product/ivb-fibertotal-chocolate-120-g-20-dosis",
    use: "Fibra prebiótica soluble en polvo, sabor chocolate. 20 dosis de 6 g.",
    note: "Si no estás acostumbrado a la fibra, empieza con media dosis los primeros 7 días.",
  },
  {
    name: "IVB Creatine Essential 60 Tomas 204,6 g",
    url: "https://farmaciareig.net/es-es/product/ivb-creatine-essential-60-tomas-2046-g",
    use: "Creatina monohidrato en polvo, apta para veganos. 3,4 g al día disueltos en agua u otra bebida.",
  },
  {
    name: "IVB Vitalnatal Woman 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-vitalnatal-woman-60-capsulas",
    use: "Multivitamínico peri-gestacional. 2 cápsulas al día con el estómago lleno. Envase de 60 cápsulas, cerca de 1 mes.",
    note: "Consulta al médico o al farmacéutico antes de tomarlo en el embarazo o la lactancia.",
  },
  {
    name: "IVB Lactanatal 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-lactanatal-60-capsulas",
    use: "Complemento para la lactancia. 2 cápsulas al día con agua, preferiblemente con comida. Empezar tras el parto.",
    note: "Contiene soja. Consulta al médico, a la matrona o al farmacéutico antes de empezar.",
  },
];

export const mediasProducts: Product[] = [
  {
    name: "Mediven Sheer & Soft Ad Natural Puntera Abierta Ccl1 Talla 1 (1 Par)",
    url: "https://farmaciareig.net/es-es/product/mediven-sheer-soft-ad-natural-puntera-abierta-ccl1-talla-1-1-par",
    use: "Media corta hasta la rodilla, aspecto más fino. Puntera abierta. Talla 1.",
    note: "En la tienda, Talla 1 corresponde a la talla I de Sheer & Soft. Confirma las medidas con la tabla de esta guía antes de comprar.",
  },
  {
    name: "Medias Elegance Ad Puntera Abierta Medi Talla Iii",
    url: "https://farmaciareig.net/es-es/product/medias-elegance-ad-puntera-abierta-medi-talla-iii",
    use: "mediven Elegance AD, puntera abierta, talla III. Ejemplo de tabla: tobillo 22–24 cm y pantorrilla 33–40 cm.",
  },
  {
    name: "Mediven Comfort Ad Color Cashmere Puntera Abierta Ccl1 Talla Iv",
    url: "https://farmaciareig.net/es-es/product/mediven-comfort-ad-color-cashmere-puntera-abierta-ccl1-talla-iv",
    use: "Media corta opaca y suave, color cashmere, puntera abierta. Talla IV.",
  },
  {
    name: "Mediven Plus Ad Beige Ccl1 P/a Talla Iv",
    url: "https://farmaciareig.net/es-es/product/mediven-plus-ad-beige-ccl1-p-a-talla-iv",
    use: "mediven Plus AD beige, puntera abierta, talla IV. Longitud hasta la rodilla.",
  },
  {
    name: "Mediven Active Ad Ccl1 Talla Ii Puntera Cerrada Petite Negro 1 Par",
    url: "https://farmaciareig.net/es-es/product/mediven-active-ad-ccl1-talla-ii-puntera-cerrada-petite-negro-1-par",
    use: "Media corta negra, puntera cerrada, versión Petite. Talla II: tobillo 20–22 cm y pantorrilla 30–37 cm.",
  },
  {
    name: "Mediven Travel Ad Men Negro Talla M",
    url: "https://farmaciareig.net/es-es/product/mediven-travel-ad-men-negro-talla-m",
    use: "Calcetín de viaje para hombre, hasta la rodilla, negro. La talla se elige por la circunferencia del tobillo.",
  },
  {
    name: "Mediven Plus Ag Beige Ccl1 T-iii Puntera Abierta",
    url: "https://farmaciareig.net/es-es/product/mediven-plus-ag-beige-ccl1-t-iii-puntera-abierta",
    use: "Media larga hasta el muslo (AG), beige, puntera abierta, talla III. Hace falta medir también el muslo.",
  },
  {
    name: "Mediven Angio Media Corta Ccl1 Caramelo Talla Iv Pie Corto",
    url: "https://farmaciareig.net/es-es/product/mediven-angio-media-corta-ccl1-caramelo-talla-iv-pie-corto",
    use: "Media corta caramelo, talla IV, versión de pie corto. Tobillo de referencia: 24–26 cm.",
  },
  {
    name: "Calzador Arion Easy-slide Talla M Puntera Abierta",
    url: "https://farmaciareig.net/es-es/product/calzador-arion-easy-slide-talla-m-puntera-abierta",
    use: "Calzador para medias de puntera abierta, talla M. Ayuda a colocar la media sin tirar del tejido.",
  },
];

export const rodillerasProducts: Product[] = [
  {
    name: "Rodillera Elastica Prim Aqtivo Skin Talla M",
    url: "https://farmaciareig.net/es-es/product/rodillera-elastica-prim-aqtivo-skin-talla-m",
    use: "Rodillera elástica de sujeción suave para molestias leves y actividad diaria. Talla M.",
  },
  {
    name: "Rodillera Prim Neoprair Np133 Con Rodete Talla M",
    url: "https://farmaciareig.net/es-es/product/rodillera-prim-neoprair-np133-con-rodete-talla-m",
    use: "Neopreno con rodete rotuliano, para ayudar a centrar la rótula. Talla M.",
  },
  {
    name: "Rodillera Prim Neoprair Np133 Rodete Y Flejes Talla L 1 Unidad",
    url: "https://farmaciareig.net/es-es/product/rodillera-prim-neoprair-np133-rodete-y-flejes-talla-l-1-unidad",
    use: "Rodete rotuliano y flejes laterales. Talla L.",
  },
  {
    name: "Rodillera Estabilizadora 3m Futuro Comfort Fit",
    url: "https://farmaciareig.net/es-es/product/rodillera-estabilizadora-3m-futuro-comfort-fit",
    use: "Sujeción firme con correas. Talla única ajustable para un perímetro de rodilla de 27,9 a 55,9 cm.",
  },
  {
    name: "Rodillera Prim Con Flejes Y Cinchas Np136 Talla M",
    url: "https://farmaciareig.net/es-es/product/rodillera-prim-con-flejes-y-cinchas-np136-talla-m",
    use: "Flejes y cinchas para estabilizar sin bloquear el movimiento. Talla M.",
  },
  {
    name: "Rodillera Prim Airtex T141 Articulación Policéntrica Talla L",
    url: "https://farmaciareig.net/es-es/product/rodillera-prim-airtex-t141-articulacion-policentrica-talla-l",
    use: "Rodillera articulada con articulación policéntrica, para más control lateral. Talla L.",
  },
  {
    name: "Prim Rodillera Rom E-sense Rs-3000 Talla Unica",
    url: "https://farmaciareig.net/es-es/product/prim-rodillera-rom-e-sense-rs-3000-talla-unica",
    use: "Rodillera postoperatoria ROM: limita o regula el grado de flexión. Uso según indicación médica. Talla única.",
  },
  {
    name: "Farmalastic Advance Banda Tendinitis Rotuliana Fix Talla Unica",
    url: "https://farmaciareig.net/es-es/product/farmalastic-advance-banda-tendinitis-rotuliana-fix-talla-unica",
    use: "Banda rotuliana de presión sobre el tendón rotuliano. Talla única.",
  },
  {
    name: "Orliman Rodillera Envolvente con Flejes 3-TEX 7119",
    url: "https://farmaciareig.net/es-es/product/orliman-rodillera-envolvente-con-flejes-3-tex-7119-negro-t-u",
    use: "Rodillera envolvente con flejes laterales y rótula abierta con rodete. Cierre con dos cinchas.",
    note: "Talla universal, válida para ambas rodillas.",
  },
];

export const munequerasProducts: Product[] = [
  {
    name: "Muñequera Elastica Graduable Orliman Sport Os6261 Talla Unica",
    url: "https://farmaciareig.net/es-es/product/munequera-elastica-graduable-orliman-sport-os6261-talla-unica",
    use: "Muñequera elástica graduable para sujeción ligera en deporte o molestias leves. Talla única.",
  },
  {
    name: "Prim Aqtivo Skin Muñequera Metacarpiana Elástica P704bg Beige Talla M",
    url: "https://farmaciareig.net/es-es/product/prim-aqtivo-skin-munequera-metacarpiana-elastica-p704bg-beige-talla-m",
    use: "Cubre muñeca y parte de la mano. Beige, talla M.",
  },
  {
    name: "Muñequera Orliman Mf-d60 Férula Palmar Mano Derecha Talla 2",
    url: "https://farmaciareig.net/es-es/product/munequera-orliman-mf-d60-ferula-palmar-mano-derecha-talla-2",
    use: "Férula palmar que limita la flexión y la extensión de la muñeca. Mano derecha, talla 2.",
  },
  {
    name: "3m Futuro Muñequera Ferula Soporte Nocturno Talla Unica",
    url: "https://farmaciareig.net/es-es/product/3m-futuro-munequera-ferula-soporte-nocturno-talla-unica",
    use: "Soporte con férula para uso nocturno: mantiene la muñeca en posición de reposo. Talla única.",
  },
  {
    name: "Muñequera Orliman Mfp-d80 Con Férula Palmar Y Pulgar Derecha Talla 1",
    url: "https://farmaciareig.net/es-es/product/munequera-orliman-mfp-d80-con-ferula-palmar-y-pulgar-derecha-talla-1",
    use: "Férula palmar y de pulgar. Mano derecha, talla 1.",
  },
  {
    name: "Munequera Ferula Essencial C800 Pulgar Talla M Izquierda",
    url: "https://farmaciareig.net/es-es/product/munequera-ferula-essencial-c800-pulgar-talla-m-izquierda",
    use: "Férula de pulgar: sujeta el pulgar y deja libre el resto de la mano. Talla M, izquierda.",
  },
  {
    name: "Orliman Manutec Fix Rizart Plus Ortesis Estabilizadora Cmc Pulgar M780d-3 T3 Derecha",
    url: "https://farmaciareig.net/es-es/product/orliman-manutec-fix-rizart-plus-ortesis-estabilizadora-cmc-pulgar-m780d-3-t3-derecha",
    use: "Órtesis para rizartrosis: estabiliza la base del pulgar. Talla 3, derecha.",
  },
  {
    name: "Munequera Farmalastic Innova Artrosis Pulgar Izquierda Talla P",
    url: "https://farmaciareig.net/es-es/product/munequera-farmalastic-innova-artrosis-pulgar-izquierda-talla-p",
    use: "Muñequera para artrosis del pulgar. Mano izquierda, talla P.",
  },
  {
    name: "3M Futuro Muñequera con Férula Reversible Talla M",
    url: "https://farmaciareig.net/es-es/product/3m-futuro-munequera-con-ferula-reversible-talla-m",
    use: "Férula palmar metálica para una estabilización moderada. Tres correas de ajuste.",
    note: "Reversible: sirve para la mano derecha o la izquierda. Talla M.",
  },
];

export const probioticosProducts: Product[] = [
  {
    name: "Casenbiotic 30 Comprimidos Sabor Fresa",
    url: "https://farmaciareig.net/es-es/product/casenbiotic-30-comprimidos-sabor-fresa",
    use: "Comprimidos masticables sabor fresa. Formato práctico para niños y adultos.",
  },
  {
    name: "Reuteri Gotas 10 Ml Probiotico Lactobacillus Reuteri Protectis",
    url: "https://farmaciareig.net/es-es/product/reuteri-gotas-10-ml-probiotico-lactobacillus-reuteri-protectis",
    use: "Gotas con Limosilactobacillus reuteri Protectis. Formato pensado para bebés y niños.",
  },
  {
    name: "Bivos Gotas Lactobacillus Rhamnosus Gg 8 Ml",
    url: "https://farmaciareig.net/es-es/product/bivos-gotas-lactobacillus-rhamnosus-gg-8-ml",
    use: "Gotas con Lactobacillus rhamnosus GG. Formato de 8 ml.",
  },
  {
    name: "Prodefen Plus 10 Sobres",
    url: "https://farmaciareig.net/es-es/product/prodefen-plus-10-sobres",
    use: "Probiótico en sobres. Formato de 10 unidades.",
  },
  {
    name: "Kaleidon Probiotic 120 20 Sobres Sabor Neutro",
    url: "https://farmaciareig.net/es-es/product/kaleidon-probiotic-120-20-sobres-sabor-neutro",
    use: "Sobres de sabor neutro con Lactobacillus rhamnosus GG. 20 sobres.",
  },
  {
    name: "Alflorex 30 Cápsulas Probiótico Bifidobacterium Longum 35624",
    url: "https://farmaciareig.net/es-es/product/alflorex-30-capsulas-probiotico-bifidobacterium-longum-35624",
    use: "Cápsulas con Bifidobacterium longum 35624. 1 cápsula al día.",
  },
  {
    name: "Donacilus Probiótico Vaginal 30 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/donacilus-probiotico-vaginal-30-capsulas",
    use: "Probiótico oral con Lactobacillus rhamnosus GR-1 y Lactobacillus reuteri RC-14. Liofilizado: no necesita nevera.",
  },
  {
    name: "Hivital Probiótico 20 Cepas 40 Mil Millones Ufc 120 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/hivital-probiotico-20-cepas-40-mil-millones-ufc-120-capsulas",
    use: "Cápsulas con 20 cepas. Más UFC no significa mejor: importa la cepa y el uso.",
  },
  {
    name: "Lactoflora Protector Intestinal Adulto 10 Viales",
    url: "https://farmaciareig.net/es-es/product/lactoflora-protector-intestinal-adulto-10-viales",
    use: "Simbiótico para adultos en viales bebibles sabor fresa. Combina probióticos, prebióticos, zinc y vitaminas del grupo B.",
    note: "10 viales monodosis de 7 ml.",
  },
];

export const nutricionProducts: Product[] = [
  {
    name: "Meritene Fuerza Y Vitalidad Batido Vainilla 15 Sobres 30 G",
    url: "https://farmaciareig.net/es-es/product/meritene-fuerza-y-vitalidad-batido-vainilla-15-sobres-30-g",
    use: "Batido en sobres sabor vainilla. Se disuelve en leche. 15 sobres de 30 g.",
  },
  {
    name: "Nestlé Meritene Fuerza Y Vitalidad Batido Chocolate 15 Sobres",
    url: "https://farmaciareig.net/es-es/product/nestle-meritene-fuerza-y-vitalidad-batido-chocolate-15-sobres",
    use: "Batido en sobres sabor chocolate. Misma línea Fuerza y Vitalidad.",
  },
  {
    name: "Meritene Fresa 15 Sobres Suplemento Nutricional Fuerza Y Vitalidad",
    url: "https://farmaciareig.net/es-es/product/meritene-fresa-15-sobres-suplemento-nutricional-fuerza-y-vitalidad",
    use: "Batido en sobres sabor fresa. Alternar sabores ayuda a que no canse.",
  },
  {
    name: "Meritene Fuerza Y Vitalidad Drink 6 Botellas 180",
    url: "https://farmaciareig.net/es-es/product/meritene-fuerza-y-vitalidad-drink-6-botellas-180",
    use: "Botellas Drink listas para beber, sabor chocolate. Pack de 6 botellas de 180 ml.",
  },
  {
    name: "Meritene Fuerza Y Vitalidad Crema De Verduras Pack 2 X 200 Ml",
    url: "https://farmaciareig.net/es-es/product/meritene-fuerza-y-vitalidad-crema-2-tarrinas-200-1",
    use: "Crema salada en tarrina. Opción para quien prefiere un sabor no dulce. Pack de 2 × 200 ml.",
  },
  {
    name: "Meritene Fuerza Y Vitalidad Natillas Caramelo Pack 4 X 125 G",
    url: "https://farmaciareig.net/es-es/product/meritene-fuerza-y-vitalidad-natillas-4-tarrinas",
    use: "Natillas sabor caramelo. Textura de postre. Pack de 4 × 125 g.",
  },
  {
    name: "Nutricia Souvenaid Vainilla 125 ml",
    url: "https://farmaciareig.net/es-es/product/nutricia-souvenaid-vainilla-125-ml",
    use: "Alimento para usos médicos especiales. Una botella de 125 ml al día, sabor vainilla, bajo supervisión médica.",
  },
  {
    name: "Souvenaid Cappuccino 125 Ml 4 Botellas",
    url: "https://farmaciareig.net/es-es/product/souvenaid-cappuccino-125-ml-4-botellas",
    use: "Misma línea Souvenaid, sabor cappuccino. También bajo supervisión médica.",
  },
  {
    name: "Ensure Nutrivigor Vainilla 850 G",
    url: "https://farmaciareig.net/es-es/product/ensure-nutrivigor-vainilla-850-g",
    use: "Complemento en polvo con proteínas, calcio, vitamina D y HMB. Orientado a adultos a partir de los 50.",
  },
  {
    name: "Fontactiv Forte Vainilla 30 G 14 Sobres",
    url: "https://farmaciareig.net/es-es/product/fontactiv-forte-vainilla-30-g-14-sobres",
    use: "Suplemento nutricional completo en polvo con fibra, fórmula Nutrisenior. 14 sobres de 30 g.",
  },
  {
    name: "Meritene Cereal Instant Multicereales con Miel 520 g",
    url: "https://farmaciareig.net/es-es/product/meritene-cereal-instant-multicereales-con-miel-520-g",
    use: "Crema de cereales instantánea con vitaminas y minerales, para desayuno o merienda. Se disuelve en leche u otros líquidos.",
    note: "Contiene gluten.",
  },
];

export const frioCalorProducts: Product[] = [
  {
    name: "Compresa Emo Thermo Cryo Frio-calor 20x30 Cm",
    url: "https://farmaciareig.net/es-es/product/compresa-emo-thermo-cryo-frio-calor-20x30-cm",
    use: "Compresa reutilizable de frío y calor, 20 × 30 cm. Aplicar siempre con funda o paño.",
  },
  {
    name: "Nexcare Coldhot Comfort Bolsa Frio Calor 11x26cm Rf 1571",
    url: "https://farmaciareig.net/es-es/product/nexcare-coldhot-comfort-bolsa-frio-calor-11x26cm-rf-1571",
    use: "Bolsa de gel frío-calor, 11 × 26 cm. Sirve para ambos usos según las instrucciones.",
  },
  {
    name: "3m Nexcare Coldhot Maxi Bolsa Frio Calor 30x20 Cm",
    url: "https://farmaciareig.net/es-es/product/3m-nexcare-coldhot-maxi-bolsa-frio-calor-30x20-cm",
    use: "Bolsa maxi 30 × 20 cm para zonas amplias. Incluye funda protectora.",
  },
  {
    name: "Thermacare Parche Térmico Lumbar Y Cadera 4 Parches",
    url: "https://farmaciareig.net/es-es/product/thermacare-parche-termico-lumbar-y-cadera-4-parches",
    use: "Parches térmicos sin medicamentos. Unos 40 °C durante hasta 8 horas. Zona lumbar y cadera.",
  },
  {
    name: "Thermacare Parches Térmicos Cuello Y Hombro 2 Unidades",
    url: "https://farmaciareig.net/es-es/product/thermacare-parches-termicos-cuello-y-hombro-2-unidades",
    use: "Parches térmicos para cuello y hombro. 2 unidades.",
  },
  {
    name: "Almohadilla Térmica Ufesa Flexy Heat E4 Xxxl 75x40 Cm",
    url: "https://farmaciareig.net/es-es/product/almohadilla-termica-ufesa-flexy-heat-e4-xxxl-75x40-cm",
    use: "Almohadilla eléctrica de calor seco, 75 × 40 cm. No dormir con ella puesta.",
  },
  {
    name: "Daga Flexyheat Colors 2 Almohadilla Eléctrica 45x35 Cm",
    url: "https://farmaciareig.net/es-es/product/daga-flexyheat-colors-2-almohadilla-electrica-45x35-cm",
    use: "Almohadilla eléctrica 45 × 35 cm. Calor regulable; seguir el apagado automático del fabricante.",
  },
  {
    name: "Deep Heat Roll-on Masaje Muscular 50 Ml",
    url: "https://farmaciareig.net/es-es/product/deep-heat-roll-on-masaje-muscular-50-ml",
    use: "Roll-on de efecto calor para masaje muscular. Aplicador de bola, 50 ml.",
  },
  {
    name: "Physiorelax Polar Spray Efecto Frío 150 ml",
    url: "https://farmaciareig.net/es-es/product/physiorelax-polar-spray-efecto-frio-150-ml",
    use: "Spray de masaje con efecto frío. Formato 150 ml para aplicación localizada.",
  },
  {
    name: "Physiorelax Polar Crema Efecto Frío 75 ml",
    url: "https://farmaciareig.net/es-es/product/physiorelax-polar-crema-efecto-frio-75-ml",
    use: "Crema de masaje con efecto frío. Tubo de 75 ml.",
  },
  {
    name: "Physiorelax Ultra Heat Calor 75 ml",
    url: "https://farmaciareig.net/es-es/product/physiorelax-ultra-heat-calor-75-ml",
    use: "Crema de masaje con efecto calor. Tubo de 75 ml.",
  },
  {
    name: "Physiorelax Forte Plus Crema de Masaje 250 ml",
    url: "https://farmaciareig.net/es-es/product/physiorelax-forte-plus-crema-de-masaje-250-ml",
    use: "Crema de masaje para preparación y recuperación muscular. Formato 250 ml.",
  },
  {
    name: "Physiorelax Forte Plus Fast Roll-On 75 ml",
    url: "https://farmaciareig.net/es-es/product/physiorelax-forte-plus-fast-roll-on-75-ml",
    use: "Crema de masaje muscular con mentol, de efecto refrescante. El roll-on permite aplicarla sin mancharte las manos.",
  },
];

export const tobillerasProducts: Product[] = [
  {
    name: "Prim Aqtivo Skin Tobillera Elastica Talla L",
    url: "https://farmaciareig.net/es-es/product/prim-aqtivo-skin-tobillera-elastica-talla-l",
    use: "Tobillera elástica, sin costuras y de tejido transpirable. Bilateral. Talla L para 23–26 cm.",
  },
  {
    name: "Orliman Tobillera Elástica Cruzada Tob-500n Talla 2",
    url: "https://farmaciareig.net/es-es/product/orliman-tobillera-elastica-cruzada-tob-500n-talla-2",
    use: "Elástica tipo calcetín con banda cruzada en ocho. Talla 2 para 19–20 cm, medido 2 cm por encima del maléolo.",
  },
  {
    name: "3m Futuro Comfort Fit Tobillera Ajustable 1 Unidad",
    url: "https://farmaciareig.net/es-es/product/3m-futuro-comfort-fit-tobillera-ajustable-1-unidad",
    use: "Envolvente con correas ajustables. Talla única de 17,8 a 29,2 cm. Ambidiestra y de bajo perfil.",
  },
  {
    name: "Tobillera Cinfa Farmalastic Innova Talla M 22-24 Cm Beige",
    url: "https://farmaciareig.net/es-es/product/tobillera-cinfa-farmalastic-innova-talla-m-22-24-cm-beige",
    use: "Doble sujeción con refuerzo ajustable. Talla M para 22–24 cm. Talón abierto y sin puntera.",
  },
  {
    name: "Tobillera Neoprair En 8 Con Estabilizadores Prim Np114 Talla M",
    url: "https://farmaciareig.net/es-es/product/tobillera-neoprair-en-8-con-estabilizadores-prim-np114-talla-m",
    use: "Neopreno con vendaje funcional en 8 y valvas laterales extraíbles. Talón abierto. Talla M para 22–24 cm.",
  },
  {
    name: "Orliman Tobillera Estabilizadora Fixquick Boa Bcs900 Talla 3",
    url: "https://farmaciareig.net/es-es/product/orl-tobillera-estabilizadora-bcs900-t-3",
    use: "Semirrígida con cierre BOA de microprecisión y pletinas extraíbles. Ambidiestra. Talla 3 para unos 26–29 cm.",
    note: "La ficha indica que debe adaptarla un técnico ortopédico o un facultativo.",
  },
  {
    name: "Orliman Achillosil 9402 Tobillera Tendón De Aquiles Talla 2",
    url: "https://farmaciareig.net/es-es/product/orliman-achillosil-9402-tobillera-tendon-de-aquiles-talla-2",
    use: "Almohadilla de silicona que abraza el tendón de Aquiles. Incluye dos taloneras de silicona. Talla 2 para 19–21 cm.",
  },
  {
    name: "Prim Airfix Estabilizador De Tobillo Talla Unica",
    url: "https://farmaciareig.net/es-es/product/prim-airfix-estabilizador-de-tobillo-talla-unica",
    use: "Ortesis bivalva que limita el movimiento lateral y permite flexionar el pie. Talla única, bilateral y sin látex.",
  },
  {
    name: "Orliman Férula Multiposicional Pie-tobillo Tp-2100 Talla 2",
    url: "https://farmaciareig.net/es-es/product/orliman-ferula-multiposicional-pie-tobillo-tp-2100-talla-2",
    use: "Férula inmovilizadora de pie y tobillo. Ambidiestra. Uso supervisado por un profesional sanitario.",
  },
];

export const fajasLumbaresProducts: Product[] = [
  {
    name: "Cinturón Lumbar Básico Prim Talla L/xl",
    url: "https://farmaciareig.net/es-es/product/cinturon-lumbar-basico-prim-talla-l-xl",
    use: "Soporte y contención de la zona lumbar. Talla L/XL.",
  },
  {
    name: "Prim Move Faja Lumbar Abierta Algodon Prs601 Talla M",
    url: "https://farmaciareig.net/es-es/product/prim-move-faja-lumbar-abierta-algodon-prs601-talla-m",
    use: "Contención ligera en tejido elástico de punto con algodón. Apertura frontal con velcro. Talla M.",
  },
  {
    name: "Faja Sacrolumbar Prim Airtex Atxos600 Talla Unica 1 Unidad",
    url: "https://farmaciareig.net/es-es/product/faja-sacrolumbar-prim-airtex-atxos600-talla-unica-1-unidad",
    use: "Semirrígida con 4 ballenas extraíbles y tejido sin costuras. Talla única para cintura de 75 a 120 cm.",
  },
  {
    name: "Faja De Alta Contención Lumbar Orliman T-421 Talla 4",
    url: "https://farmaciareig.net/es-es/product/faja-de-alta-contencion-lumbar-orliman-t-421-talla-4",
    use: "Alta contención, 4 ballenas de acero preformadas y doble tensor graduable. Talla 4.",
  },
  {
    name: "Primspine Care+ Faja Lumbosacra Semirrigida Prs620 Talla M",
    url: "https://farmaciareig.net/es-es/product/primspine-care-faja-lumbosacra-semirrigida-prs620-talla-m",
    use: "Doble tensor cruzado en la zona lumbar, 4 ballenas y placa lumbar extraíble. Sin látex. Talla M.",
  },
  {
    name: "Primspine Laboral Faja Lumbosacra Semirrigida Prs625n Talla L",
    url: "https://farmaciareig.net/es-es/product/primspine-laboral-faja-lumbosacra-semirrigida-prs625n-talla-l",
    use: "Faja laboral con 4 ballenas lumbares y 2 inguinales. Altura frontal 15 cm y trasera 24 cm. Talla L.",
  },
  {
    name: "Orliman Faja Dorsolumbar Fx-213 Talla 4",
    url: "https://farmaciareig.net/es-es/product/orliman-faja-dorsolumbar-fx-213-talla-4",
    use: "Dorsolumbar semirrígida con tirantes. Altura trasera 51 cm. Talla 4 para 115–125 cm.",
  },
  {
    name: "Ortesis Lumbosacra Orliman Lso-b Talla 4",
    url: "https://farmaciareig.net/es-es/product/ortesis-lumbosacra-orliman-lso-b-talla-4",
    use: "Corsé rígido lumbosacro bivalvo, con cremallera lateral y cinchas. Debe adaptarlo un especialista.",
  },
  {
    name: "Orliman Tlso-b Corsé Rígido Toracolumbar Talla 4",
    url: "https://farmaciareig.net/es-es/product/orliman-tlso-b-corse-rigido-toracolumbar-talla-4",
    use: "Corsé rígido toracolumbar bivalvo de termoplástico moldeable. Desenfundable para lavar. Talla 4.",
  },
  {
    name: "Faja Lumbosacra Embarazada Primspine Mammy Prs615 Talla Unica",
    url: "https://farmaciareig.net/es-es/product/faja-lumbosacra-embarazada-primspine-mammy-prs615-talla-unica",
    use: "Faja de embarazada, talla única. Banda delantera bajo la barriga, 2 ballenas lumbares y 2 tensores laterales.",
    note: "Colócala bajo la barriga, nunca sobre el vientre. Confirma el color disponible antes de comprar.",
  },
];

export const herniaUmbilicalProducts: Product[] = [
  {
    name: "Faja Hernia Umbilical Bort T-3",
    url: "https://farmaciareig.net/es-es/product/faja-hernia-umbilical-bort-t-3",
    use: "Cinturón elástico con almohadilla anatómica y dos pletinas laterales. Altura 13 cm. Talla 3.",
  },
  {
    name: "Braguero Hernia Umbilical Orliman O-105 Talla 1",
    url: "https://farmaciareig.net/es-es/product/braguero-hernia-umbilical-orliman-o-105-talla-1",
    use: "Almohadilla movible de silicona forrada de algodón. Cintura 70–95 cm. Altura aproximada 13 cm.",
  },
  {
    name: "Braguero Umbilical Orliman O-105 Talla 2",
    url: "https://farmaciareig.net/es-es/product/braguero-umbilical-orliman-o-105-talla-2",
    use: "Misma cincha umbilical Orliman O-105, con almohadilla intercambiable. Cintura 95–125 cm.",
  },
  {
    name: "Braguero Ombligo Orliman O-105 Talla 3",
    url: "https://farmaciareig.net/es-es/product/braguero-ombligo-orliman-o-105-talla-3",
    use: "Braguero umbilical Orliman O-105 con almohadilla de plastazote intercambiable. Cintura 125–150 cm.",
  },
  {
    name: "Braguero Inguinal Reforzado Derecho D-111 Orliman Velcro Talla 8",
    url: "https://farmaciareig.net/es-es/product/braguero-inguinal-reforzado-derecho-d-111-orliman-velcro-talla-8",
    use: "Braguero inguinal derecho, con almohadillas anatómicas. Cadera 78–86 cm. No es una faja umbilical.",
  },
  {
    name: "Orliman Braguero Inguinal Reforzado Izquierdo Velcro Talla 10 I-112",
    url: "https://farmaciareig.net/es-es/product/orliman-braguero-inguinal-reforzado-izquierdo-velcro-talla-10-i-112",
    use: "Braguero inguinal izquierdo. Cadera 94–102 cm. Sin cambio ni devolución por motivos de higiene.",
  },
];

export const walkerProducts: Product[] = [
  {
    name: "Prim Walker Protect Corto Fijo W201 Talla S",
    url: "https://farmaciareig.net/es-es/product/prim-walker-protect-corto-fijo-w201-talla-s",
    use: "Bota walker corta y fija. Talla S para calzado 34–38. Bilateral.",
  },
  {
    name: "Walker Fijo Corto Prim W201 Talla L",
    url: "https://farmaciareig.net/es-es/product/walker-fijo-corto-prim-w201-talla-l",
    use: "Corta y fija, con tutores laterales y suela de balancín. Bilateral y sin látex. Talla L.",
  },
  {
    name: "Bota Walker Fija Alta Emo W110 Talla L",
    url: "https://farmaciareig.net/es-es/product/bota-walker-fija-alta-emo-w110-talla-l",
    use: "Alta, con inmovilización a 90º, tutores laterales amplios y botín almohadillado. Talla L.",
  },
  {
    name: "Orliman Walker Fijo Alto Est-087 Talla 3",
    url: "https://farmaciareig.net/es-es/product/orliman-walker-fijo-alto-est-087-talla-3",
    use: "Fija y alta, de unos 42 cm, con pletinas laterales moldeables. Talla 3 para calzado 42–46.",
  },
  {
    name: "Bota Walker Alta Articulada Orliman Est-086 Talla 2",
    url: "https://farmaciareig.net/es-es/product/bota-walker-alta-articulada-orliman-est-086-talla-2",
    use: "Alta y articulada. Permite regular la flexo-extensión de 0 a 40º. Talla 2.",
  },
  {
    name: "Bota Walker Indesmed Universal Prim 37 Al 46",
    url: "https://farmaciareig.net/es-es/product/bota-walker-indesmed-universal-prim-37-al-46",
    use: "Ajustable en largo, ancho y alto. Calzado del 37 al 46. Convertible de corta a larga.",
  },
  {
    name: "Alzas Para Walker Orliman Aw01 Talla M 39-42",
    url: "https://farmaciareig.net/es-es/product/alzas-para-walker-orliman-aw01-talla-m-39-42",
    use: "Tres alzas de 2 cm y una talonera estabilizadora. Talla M para calzado 39–42. El ritmo lo indica el especialista.",
  },
];

export const plantillasPieProducts: Product[] = [
  {
    name: "Plantilla Silicona Emo Blue Talla 40/41",
    url: "https://farmaciareig.net/es-es/product/plantilla-silicona-emo-blue-talla-40-41",
    use: "Silicona viscoelástica con arco interno y descarga metatarsal. Lavable. Talla 40/41.",
  },
  {
    name: "Scholl In-balance Plantillas Fascitis Plantar Talla M",
    url: "https://farmaciareig.net/es-es/product/scholl-in-balance-plantillas-fascitis-plantar-talla-m",
    use: "Plantillas para fascitis plantar, con copa de gel en el talón. Calzado 40–42. Recortables. 1 par.",
  },
  {
    name: "Plantilla Medi Footsupport Heel Pain T 41/42",
    url: "https://farmaciareig.net/es-es/product/plantilla-medi-footsupport-heel-pain-t-41-42",
    use: "Almohadillado en talón y fascia plantar, con soporte del arco. Recortable. Talla 41/42.",
  },
  {
    name: "Plantillas Sport Descarga Talón Y Metatarso Orliman Os6706 Talla 2",
    url: "https://farmaciareig.net/es-es/product/plantillas-sport-descarga-talon-y-metatarso-orliman-os6706-talla-2",
    use: "Descarga de talón y metatarso para deporte. Material transpirable. Talla 2.",
  },
  {
    name: "Emo Silicoplant Talonera Descarga Central Blue Sh300 Talla S (34-36) 1 Par",
    url: "https://farmaciareig.net/es-es/product/emo-silicoplant-talonera-descarga-central-blue-sh300-talla-s-34-36-1-par",
    use: "Talonera de silicona en cazoleta, con almohadilla central más blanda. Ambidiestra. Talla S. 1 par.",
  },
  {
    name: "Prim Pediroller Rodillo Fascitis Plantar 14 Cm",
    url: "https://farmaciareig.net/es-es/product/prim-pediroller-rodillo-fascitis-plantar-14-cm",
    use: "Rodillo estriado de 14 cm para masaje plantar. Se puede enfriar. Sin látex.",
  },
  {
    name: "Emo Protector 2 Dedo En Garra Pod900 S-m Izquierda",
    url: "https://farmaciareig.net/es-es/product/emo-protector-2-dedo-en-garra-pod900-s-m-izquierda",
    use: "Protector de silicona para el segundo dedo en garra. Pie izquierdo, talla S-M.",
  },
  {
    name: "Comforsil Corrector Juanetes Nocturno Par",
    url: "https://farmaciareig.net/es-es/product/comforsil-corrector-juanetes-nocturno-par",
    use: "Corrector nocturno de silicona, par derecho e izquierdo, talla única. No caminar con él puesto.",
  },
  {
    name: "Emo Valgus Control Corrector Nocturno Hallux Valgus Izquierdo Talla M",
    url: "https://farmaciareig.net/es-es/product/emo-valgus-control-corrector-nocturno-hallux-valgus-izquierdo-talla-m",
    use: "Corrector nocturno de juanete con tres puntos de apoyo. Pie izquierdo, talla M.",
  },
  {
    name: "PRIM Protector de Juanetes con Almohadilla de Gel Talla S",
    url: "https://farmaciareig.net/es-es/product/prim-protector-juanetes-con-almohadilla-de-gel-talla-s",
    use: "Protector para el roce del calzado durante el día. Almohadilla de gel con anillo para el dedo gordo.",
    note: "Talla S, color beige. Lavable y reutilizable.",
  },
];

export const cicatricesProducts: Product[] = [
  {
    name: "Dermatix Gel De Silicona 15 G",
    url: "https://farmaciareig.net/es-es/product/dermatix-gel-de-silicona-15-g",
    use: "Gel transparente que forma una lámina invisible. Apto para cara, articulaciones y pliegues. 15 g.",
  },
  {
    name: "Strata-triz Gel Cicatrices Exeltis 10 G",
    url: "https://farmaciareig.net/es-es/product/strata-triz-gel-cicatrices-exeltis-10-g",
    use: "Gel de silicona de secado rápido. Forma una película permeable a gases e impermeable al agua. 10 g.",
  },
  {
    name: "Avène Cicalfate+ Gel De Cicatrices 30 Ml",
    url: "https://farmaciareig.net/es-es/product/avene-cicalfate-gel-de-cicatrices-30-ml",
    use: "Gel con complejo de siliconas al 25 %, sin perfume. Usar sobre piel ya cerrada. 30 ml.",
  },
  {
    name: "Cicatrix Crema Reductora De Cicatrices 30 Ml",
    url: "https://farmaciareig.net/es-es/product/cicatrix-crema-reductora-de-cicatrices-30-ml",
    use: "Crema con extracto de brote de pino, centella asiática, ácido hialurónico y ceramidas. 30 ml.",
  },
  {
    name: "Mepiform Aposito Silicona 5 X 7.5 Cm 5 Unidades",
    url: "https://farmaciareig.net/es-es/product/mepiform-aposito-silicona-5-x-75-cm-5-unidades",
    use: "Lámina de silicona Safetac, reutilizable, impermeable y transpirable. 5 × 7,5 cm. 5 unidades.",
  },
  {
    name: "Hartmann Tiritas Cicatrices Silicona Aposito Adhesivo 4x30 Cm 5 Unidades",
    url: "https://farmaciareig.net/es-es/product/hartmann-tiritas-cicatrices-silicona-aposito-adhesivo-4x30-cm-5-unidades",
    use: "Apósito alargado de gel de silicona, con protección UPF 50+. Reutilizable hasta 7 días. 4 × 30 cm.",
  },
  {
    name: "Askina Scar Repair 15 Apositos 2 X 14 Cm",
    url: "https://farmaciareig.net/es-es/product/askina-scar-repair-15-apositos-2-x-14-cm",
    use: "Apósitos para cicatrices lineales. Formato 2 × 14 cm. 15 unidades.",
  },
  {
    name: "Trofolastin Reductor Cicatrices 5x7.5 5 Parches",
    url: "https://farmaciareig.net/es-es/product/trofolastin-reductor-cicatrices-5x7-5-5-parches",
    use: "Parches de poliuretano, recortables y con protección UPF 50+. 5 × 7,5 cm. 5 parches.",
  },
  {
    name: "Trofolastin Reductor De Cicatrices 10x14 Cm 5 Apósitos",
    url: "https://farmaciareig.net/es-es/product/trofolastin-reductor-de-cicatrices-10x14-cm-5-apositos",
    use: "Mismo tipo de apósito Trofolastin, en formato 10 × 14 cm. Puede permanecer hasta 7 días. 5 apósitos.",
  },
];

export const arturoAlbaLimpieza: Product[] = [
  {
    name: "Arturo Alba Manteca De Primera Limpieza Y Desmaquillante Resina De Pimeton 125 Ml",
    url: "https://farmaciareig.net/es-es/product/arturo-alba-manteca-de-primera-limpieza-y-desmaquillante-resina-de-pimeton-125-ml",
    use: "Primera limpieza de noche: retira maquillaje, exceso de sebo y restos de filtro solar. Sobre piel seca.",
  },
  {
    name: "Arturo Alba Formula Limpiadora Espumosa Recupera 200 Ml",
    url: "https://farmaciareig.net/es-es/product/arturo-alba-formula-limpiadora-espumosa-recupera-200-ml",
    use: "Segundo paso de limpieza al agua, pensado para pieles sensibles. Día y/o noche.",
  },
];

export const arturoAlbaRenovacion: Product[] = [
  {
    name: "Arturo Alba Formula Renovadora Envejecimiento E Imperfecciones 30 Ml",
    url: "https://farmaciareig.net/es-es/product/arturo-alba-formula-renovadora-envejecimiento-e-imperfecciones-30-ml",
    use: "Sérum de noche con AHA y ácido salicílico. 4 gotas. Protección solar SPF 50 de día.",
  },
  {
    name: "Arturo Alba Locion Acida Exfoliante Global 125 Ml",
    url: "https://farmaciareig.net/es-es/product/arturo-alba-locion-acida-exfoliante-global-125-ml",
    use: "Loción para impurezas, poros visibles y puntos negros. Tras la limpieza, si hace falta.",
  },
  {
    name: "Arturo Alba Formula Pate Exfoliante Fisico 50 G",
    url: "https://farmaciareig.net/es-es/product/arturo-alba-formula-pate-exfoliante-fisico-50-g",
    use: "Exfoliante físico semanal. El pack incluye 2 ampollas de solución química. De noche.",
  },
  {
    name: "Arturo Alba Solucion Exfoliante Quimica 20 Ampollas 1.5 Ml",
    url: "https://farmaciareig.net/es-es/product/arturo-alba-solucion-exfoliante-quimica-20-ampollas-15-ml",
    use: "Exfoliación química de 1 a 3 veces por semana, en días de descanso de otros renovadores.",
  },
  {
    name: "Arturo Alba Mascarilla Normo-correctora 50 Ml",
    url: "https://farmaciareig.net/es-es/product/arturo-alba-mascarilla-normo-correctora-50-ml",
    use: "Mascarilla de arcillas para piel mixta, grasa o con tendencia acneica.",
  },
];

export const arturoAlbaManchas: Product[] = [
  {
    name: "Arturo Alba Despigmentante Alta Potencia 30 Ml",
    url: "https://farmaciareig.net/es-es/product/arturo-alba-despigmentante-alta-potencia-30-ml",
    use: "Tratamiento de noche para manchas y tono irregular. Lleva retinol: no usar en embarazo ni lactancia.",
  },
  {
    name: "Arturo Alba Antioxidante Y Luminosidad Sod-ferulico 30 Ml",
    url: "https://farmaciareig.net/es-es/product/arturo-alba-antioxidante-luminosidad-sod-ferulic-30-ml",
    use: "Antioxidante de mañana. 4 gotas antes de la protección solar.",
  },
  {
    name: "Arturo Alba Iride Tono Radiante Y Luminosidad 50 Ml",
    url: "https://farmaciareig.net/es-es/product/arturo-alba-iride-tono-radiante-y-luminosidad-50-ml",
    use: "Cremigel con color para unificar el tono. De día, después de sérums y protector solar.",
  },
];

export const arturoAlbaFirmeza: Product[] = [
  {
    name: "Arturo Alba Firmeza Y Luminosidad Dmae-ursolico Serum 30 Ml",
    url: "https://farmaciareig.net/es-es/product/arturo-alba-firmeza-y-luminosidad-dmae-ursolico-serum-30-ml",
    use: "Sérum de firmeza. Por la noche, en alternancia con retexturizantes, y terminar con crema barrera.",
  },
  {
    name: "Arturo Alba Infusion Absoluta Exo-peptidica 30 Ml",
    url: "https://farmaciareig.net/es-es/product/arturo-alba-infusion-absoluta-exo-peptidica-30-ml",
    use: "Primer paso del tratamiento, mañana y/o noche. Exosomas y péptidos biomiméticos.",
  },
  {
    name: "Arturo Alba Hidratante Regenerante Hidrolipidica Crema 50 Ml",
    url: "https://farmaciareig.net/es-es/product/arturo-alba-hidratante-regenerante-hidrolipidica-crema-50-ml",
    use: "Crema para restaurar la barrera. Sola o después de los sérums, mañana y/o noche.",
  },
  {
    name: "Arturo Alba Rapsodia Alta Recuperacion Factores De Crecimiento 50 Ml",
    url: "https://farmaciareig.net/es-es/product/arturo-alba-rapsodia-alta-recuperacion-factores-de-crecimiento-50-ml",
    use: "Bálsamo nutritivo de noche, después del retinoide, según la ficha.",
  },
];

export const arturoAlbaReactivas: Product[] = [
  {
    name: "Arturo Alba Formula Solucion Reguladora-ar 20 Ampollas 1 Ml",
    url: "https://farmaciareig.net/es-es/product/arturo-alba-formula-solucion-reguladora-ar-20-ampollas-1-ml",
    use: "Ampollas para pieles sensibles, reactivas, con cuperosis y rojeces.",
  },
  {
    name: "Arturo Alba Bruma Fitoactiva Calmante 125 Ml",
    url: "https://farmaciareig.net/es-es/product/arturo-alba-bruma-fitoactiva-calmante-125-ml",
    use: "Bruma de uso sobre piel irritada o con enrojecimiento. Dos pulverizaciones a 15 cm.",
  },
];

export const arturoAlbaZonas: Product[] = [
  {
    name: "Arturo Alba Contorno De Ojos Alta Eficacia 360 15 Ml",
    url: "https://farmaciareig.net/es-es/product/arturo-alba-contorno-de-ojos-alta-eficacia-360-15-ml",
    use: "Contorno de ojos de mañana y noche. Lleva retinol: introducirlo poco a poco si la piel es sensible.",
  },
  {
    name: "Arturo Alba Pomada Fortalecedora De Pestañas Y Cejas 15 Ml",
    url: "https://farmaciareig.net/es-es/product/arturo-alba-pomada-fortalecedora-de-pestanas-y-cejas-15-ml",
    use: "Por la noche, en la raíz de las pestañas y en las cejas.",
  },
  {
    name: "Arturo Alba Formula Cuello Y Escote 50 Ml",
    url: "https://farmaciareig.net/es-es/product/arturo-alba-formula-cuello-y-escote-50-ml",
    use: "Cuidado de cuello y escote, mañana y noche. Lleva retinol: protección solar de día.",
  },
  {
    name: "Arturo Alba Parche De Silicona Escote 40 G",
    url: "https://farmaciareig.net/es-es/product/arturo-alba-parche-de-silicona-escote-40-gr",
    use: "Parche de silicona de noche, después de la Fórmula Cuello y Escote. Reutilizable unos 3 meses.",
  },
];

export const arturoAlbaSolar: Product[] = [
  {
    name: "Arturo Alba Barra Solar Triple Accion Acabado Zero Spf 50+ 14.4 G",
    url: "https://farmaciareig.net/es-es/product/arturo-alba-barra-solar-triple-accion-acabado-zero-spf-50-144-g",
    use: "Stick SPF 50+ PA++++ para el día y para reaplicar, incluso sobre el maquillaje.",
  },
];

export const arturoAlbaProducts: Product[] = [
  ...arturoAlbaLimpieza,
  ...arturoAlbaRenovacion,
  ...arturoAlbaManchas,
  ...arturoAlbaFirmeza,
  ...arturoAlbaReactivas,
  ...arturoAlbaZonas,
  ...arturoAlbaSolar,
];

export const kobhoDescanso: Product[] = [
  {
    name: "Kobho Neuro Sleep 28 Viales + 28 Capsulas",
    url: "https://farmaciareig.net/es-es/product/kobho-neuro-sleep-28-viales-28-capsulas-2",
    use: "Descanso. 1 cápsula + 1 vial con la cena, en ciclos de 28 días. Lleva melatonina.",
  },
  {
    name: "Kobho Trimagnesium 90 Capsulas",
    url: "https://farmaciareig.net/es-es/product/kobho-trimagnesium-90-capsulas-2",
    use: "Magnesio. 3 cápsulas al día, en el desayuno o antes de dormir.",
  },
];

export const kobhoDigestion: Product[] = [
  {
    name: "Kobho Pre Post Probiotico 60 Capsulas",
    url: "https://farmaciareig.net/es-es/product/kobho-pre-post-probiotico-60-capsulas",
    use: "Fórmula 3 en 1: prebiótico, 19 cepas y postbiótico. 2 cápsulas al día. 60 cápsulas.",
  },
  {
    name: "Kobho Pre Post Probiotico 90 Capsulas",
    url: "https://farmaciareig.net/es-es/product/kobho-pre-post-probiotico-90-capsulas-2",
    use: "Misma fórmula 3 en 1, en formato de 90 cápsulas. 2 cápsulas al día.",
  },
];

export const kobhoPiel: Product[] = [
  {
    name: "Kobho Colageno + Acido Hialuronico 20 Viales",
    url: "https://farmaciareig.net/es-es/product/kobho-colageno-acido-hialuronico-20-viales-2",
    use: "Colágeno y ácido hialurónico en viales. 1 vial al día, preferiblemente por la mañana.",
  },
];

export const kobhoAntioxidantes: Product[] = [
  {
    name: "Kobho Astaxanthin + Coq10 60 Capsulas",
    url: "https://farmaciareig.net/es-es/product/kobho-astaxanthin-coq10-60-capsulas-2",
    use: "Astaxantina y coenzima Q10. 1 cápsula al día, con una comida que lleve grasas.",
  },
  {
    name: "Kobho Vitamina C Liposomal + Reishi 60 Capsulas",
    url: "https://farmaciareig.net/es-es/product/kobho-vitamina-c-liposomal-reishi-60-capsulas-2",
    use: "Vitamina C liposomada y reishi. 1 cápsula al día con una comida.",
  },
];

export const kobhoDeporte: Product[] = [
  {
    name: "Kobho Creatine + 240 G",
    url: "https://farmaciareig.net/es-es/product/kobho-creatine-240-g-2",
    use: "Creatina para el entrenamiento. 1 cazo al día en 250 ml de agua. Vegano, sin sabor.",
  },
  {
    name: "Kobho Proteina Whey Aislada Vainilla 525 G",
    url: "https://farmaciareig.net/es-es/product/kobho-proteina-whey-aislada-vainilla-525-g-2",
    use: "Proteína de suero aislada, sabor vainilla. 1 cazo en 250 ml de líquido.",
  },
  {
    name: "Kobho Proteina Whey Aislada Cacao 525 G",
    url: "https://farmaciareig.net/es-es/product/kobho-proteina-whey-aislada-cacao-525-g-2",
    use: "Misma proteína whey aislada, sabor cacao.",
  },
  {
    name: "Kobho Proteina Whey Isolate Neutra 600 G",
    url: "https://farmaciareig.net/es-es/product/kobho-proteina-whey-isolate-nuetra-600-gr",
    use: "Proteína whey isolate sin sabor. Contiene proteína de leche.",
  },
  {
    name: "Kobho Proteina Vegana Aislada Vainilla 525 G",
    url: "https://farmaciareig.net/es-es/product/kobho-proteina-vegana-aislada-vainilla-525-g-2",
    use: "Proteína de guisante, sabor vainilla. Sin lactosa.",
  },
];

export const kobhoApetito: Product[] = [
  {
    name: "Kobho Glp 30 Viales + 90 Capsulas",
    url: "https://farmaciareig.net/es-es/product/kobho-glp-30-viales-90-capsulas-2",
    use: "Complemento que se consulta en relación con el apetito. 3 cápsulas + 1 vial al inicio de una comida.",
  },
];

export const kobhoMenopausia: Product[] = [
  {
    name: "Kobho W-balance 60 Capsulas",
    url: "https://farmaciareig.net/es-es/product/kobho-w-balance-60-capsulas-2",
    use: "Fórmula que se consulta en peri y menopausia. 2 cápsulas al día con una comida.",
  },
];

export const kobhoProducts: Product[] = [
  ...kobhoDescanso,
  ...kobhoDigestion,
  ...kobhoPiel,
  ...kobhoAntioxidantes,
  ...kobhoDeporte,
  ...kobhoApetito,
  ...kobhoMenopausia,
];

export const hivitalDescanso: Product[] = [
  {
    name: "Hivital Melatonina Complex 120 Cápsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-melatonina-complex-120-capsulas-veganas",
    use: "Descanso. 1 mg de melatonina, 5-HTP y extractos vegetales. 1 cápsula 30 minutos antes de dormir.",
  },
  {
    name: "Hivital Magnesio Bisglicinato 350 Mg 240 Capsulas",
    url: "https://farmaciareig.net/es-es/product/hivital-magnesio-bisglicinato-350-mg-240-capsulas",
    use: "350 mg de magnesio de bisglicinato por dosis. 2 cápsulas al día con la cena.",
  },
  {
    name: "Hivital L-glicina 3000 Mg Polvo Vegano 720 G",
    url: "https://farmaciareig.net/es-es/product/hivital-l-glicina-3000-mg-polvo-vegano-720-g",
    use: "L-glicina en polvo, sin edulcorantes. 3 g al día en líquido frío.",
  },
  {
    name: "Hivital Ashwagandha 9000 Mg 180 Cápsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-ashwagandha-9000-mg-180-capsulas-veganas",
    use: "Extracto de raíz 15:1, estandarizado al 10 % de withanólidos. 1 cápsula al día.",
  },
];

export const hivitalEnergia: Product[] = [
  {
    name: "Hivital Remolacha 6000 Mg 180 Cápsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-remolacha-6000-mg-180-capsulas-veganas",
    use: "Extracto de raíz de remolacha 10:1. 1 cápsula al día con una comida.",
  },
  {
    name: "Hivital Vitamina B Complex 210 Cápsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-vitamina-b-complex-210-capsulas-veganas",
    use: "Las 8 vitaminas del grupo B y vitamina C. 1 cápsula al día con el desayuno.",
  },
  {
    name: "Hivital Nad+ Liposomal 500 Mg 120 Cápsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-nad-liposomal-500-mg-120-capsulas-veganas",
    use: "Beta-NAD+ liposomal 500 mg. 1 cápsula al día con una comida.",
  },
  {
    name: "Hivital Melena De León 9750 Mg 120 Cápsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-melena-de-leon-9750-mg-120-capsulas-veganas",
    use: "Extracto de Hericium erinaceus 15:1. 1 cápsula al día con una comida.",
  },
];

export const hivitalMetabolismo: Product[] = [
  {
    name: "Hivital Berberina 1000 Mg 120 Cápsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-berberina-1000-mg-120-capsulas-veganas",
    use: "1000 mg de berberina por dosis, con piperina y cromo. 2 cápsulas al día con una comida.",
  },
];

export const hivitalColesterol: Product[] = [
  {
    name: "Hivital Levadura Roja De Arroz Coenzima Q10 540 Comprimidos",
    url: "https://farmaciareig.net/es-es/product/hivital-levadura-roja-de-arroz-coenzima-q10-540-comprimidos",
    use: "Levadura roja de arroz y coenzima Q10. 1 comprimido al día, preferiblemente antes de la cena.",
    note: "No tomar junto con medicación para el colesterol.",
  },
  {
    name: "Hivital Omega 3 2000 Mg 200 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/hivital-omega-3-2000-mg-200-capsulas",
    use: "2000 mg de omega 3 por dosis, con EPA y DHA. 2 perlas al día con una comida. Contiene pescado.",
  },
];

export const hivitalArticulaciones: Product[] = [
  {
    name: "Hivital Multi Colágeno Hidrolizado 180 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/hivital-multi-colageno-hidrolizado-180-capsulas",
    use: "Colágeno bovino, membrana de cáscara de huevo y colágeno de pollo tipo II. 3 cápsulas al día.",
  },
  {
    name: "Hivital Colágeno Marino + ácido Hialurónico 180 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/hivital-colageno-marino-acido-hialuronico-180-capsulas",
    use: "Colágeno marino tipo 1 con ácido hialurónico, Q10, vitamina C y zinc. 2 cápsulas al día.",
  },
  {
    name: "Hivital Cúrcuma 6000 Mg 120 Cápsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-curcuma-6000-mg-120-capsulas-veganas",
    use: "Cúrcuma al 95 % de curcuminoides, con pimienta negra. 1 cápsula al día, preferiblemente en ayunas.",
  },
];

export const hivitalVitaminas: Product[] = [
  {
    name: "Hivital Vitamina D3 4000 Ui 300 Capsulas Aceite Oliva",
    url: "https://farmaciareig.net/es-es/product/hivital-vitamina-d3-4000-ui-300-capsulas-aceite-oliva",
    use: "4000 UI de vitamina D3 en aceite de oliva. Ajusta la pauta con el médico o el farmacéutico.",
  },
  {
    name: "Hivital Hierro Con Vitaminas C B12 Y ácido Fólico 240 Cápsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-hierro-con-vitaminas-c-b12-y-acido-folico-240-capsulas-veganas",
    use: "14 mg de hierro bisglicinato con vitamina C, B12 y ácido fólico. 1 cápsula al día con una comida.",
  },
];

export const hivitalProducts: Product[] = [
  ...hivitalDescanso,
  ...hivitalEnergia,
  ...hivitalMetabolismo,
  ...hivitalColesterol,
  ...hivitalArticulaciones,
  ...hivitalVitaminas,
];

export const hivitalDescansoOtras: Product[] = [
  {
    name: "Hivital Gaba 1300 Mg 240 Capsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-gaba-1300-mg-240-caps-veganas",
    use: "1300 mg de GABA por dosis, con vitamina B6. 2 cápsulas 30 minutos antes de dormir.",
  },
  {
    name: "Hivital Magnesio Puro 200 Mg 240 Comprimidos Veganos",
    url: "https://farmaciareig.net/es-es/product/hivital-magnesio-puro-200-mg-240-comprimidos-veganos",
    use: "Citrato de magnesio, 200 mg por comprimido. 1 comprimido al día con una comida.",
  },
];

export const hivitalEnergiaOtras: Product[] = [
  {
    name: "Hivital Bacopa Monnieri Nootropico 10000 Mg 180 Capsulas",
    url: "https://farmaciareig.net/es-es/product/hivital-bacopa-monnieri-nootropico-10000-mg-180-capsulas",
    use: "Bacopa, L-tirosina y 50 mg de cafeína por cápsula. 1 cápsula al día con una comida.",
  },
  {
    name: "Hivital Rhodiola Rosea 4000 Mg 180 Capsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-rhodiola-rosea-4000-mg-180-capsulas-veganas",
    use: "Rhodiola, ginseng siberiano, azafrán y vitamina B6. 1 cápsula al día.",
  },
  {
    name: "Hivital Ginkgo Biloba 6000 Mg 210 Capsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-ginkgo-biloba-6000-mg-210-capsulas-veganas",
    use: "Extracto de ginkgo 50:1, 120 mg por cápsula. 1 cápsula al día con una comida.",
  },
  {
    name: "Hivital Vitamina B12 Metilcobalamina 1000mcg 200 Comprimidos",
    url: "https://farmaciareig.net/es-es/product/hivital-vitamina-b12-metilcobalamina-1000mcg-200-comprimidos",
    use: "1000 mcg de metilcobalamina por comprimido. 1 comprimido al día con una comida.",
  },
];

export const hivitalMetabolismoOtras: Product[] = [
  {
    name: "Hivital Vinagre Sidra De Manzana 180 Cápsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-vinagre-sidra-de-manzana-180-capsulas-veganas",
    use: "Vinagre de manzana en polvo con cayena, jengibre y cúrcuma. 3 cápsulas al día con una comida.",
  },
  {
    name: "Hivital Moringa Oleifera 6000 Mg 180 Cápsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-moringa-oleifera-6000-mg-180-capsulas-veganas",
    use: "Extracto de moringa 10:1. 1 cápsula al día con una comida.",
  },
  {
    name: "Hivital L-carnitina 180 Capsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-l-carnitina-180-capsulas-veganas",
    use: "1000 mg de L-carnitina por dosis. 2 cápsulas, entre 30 y 60 minutos antes de hacer ejercicio.",
  },
];

export const hivitalColesterolOtras: Product[] = [
  {
    name: "Hivital Dha 3200 Mg 180 Perlas",
    url: "https://farmaciareig.net/es-es/product/hivital-dha-3200-mg-180-perlas",
    use: "3200 mg de DHA por dosis, con vitamina E. Contiene pescado; la cápsula es de gelatina bovina.",
  },
  {
    name: "Hivital Ajo Negro 9000 Mg 180 Cápsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-ajo-negro-9000-mg-180-capsulas-veganas",
    use: "Extracto de ajo negro 15:1. 1 cápsula al día con una comida.",
  },
  {
    name: "Hivital Coenzima Q10 200 Mg 120 Cápsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-coenzima-q10-200-mg-120-capsulas-veganas",
    use: "200 mg de coenzima Q10 por cápsula. 1 cápsula al día con una comida.",
  },
];

export const hivitalHuesosOtras: Product[] = [
  {
    name: "Hivital Calcio 800 Mg Con Vitamina D3 Y K2 240 Comprimidos",
    url: "https://farmaciareig.net/es-es/product/hivital-calcio-800-mg-con-vitamina-d3-y-k2-240-comprimidos",
    use: "800 mg de calcio con vitamina D3 y K2. 2 comprimidos al día con una comida.",
  },
  {
    name: "Hivital Cola De Caballo 3000 Mg 180 Capsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-cola-de-caballo-3000-mg-180-capsulas-veganas",
    use: "Extracto de cola de caballo 10:1. 1 cápsula al día con una comida.",
  },
];

export const hivitalVitaminasOtras: Product[] = [
  {
    name: "Hivital Vitamina C 1000 Mg 240 Comprimidos Veganos",
    url: "https://farmaciareig.net/es-es/product/hivital-vitamina-c-1000-mg-240-comprimidos-veganos",
    use: "1000 mg de vitamina C por comprimido. 1 comprimido al día con una comida.",
  },
  {
    name: "Hivital Vitamina E Natural 400 Ui 200 Capsulas",
    url: "https://farmaciareig.net/es-es/product/hivital-vitamina-e-natural-400-ui-200-capsulas",
    use: "Vitamina E natural 400 UI. 1 perla al día con una comida. Contiene soja.",
  },
  {
    name: "Hivital Potasio 1000 Mg 240 Capsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-potasio-1000-mg-240-capsulas-veganas",
    use: "Citrato de potasio. 3 cápsulas al día con una comida. Si tomas medicación, consulta antes.",
  },
];

export const hivitalDigestionOtras: Product[] = [
  {
    name: "Hivital Probiótico 20 Cepas 40 Mil Millones Ufc 120 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/hivital-probiotico-20-cepas-40-mil-millones-ufc-120-capsulas",
    use: "20 cepas y 40.000 millones de UFC por dosis, con inulina y zinc. 2 cápsulas al día, preferiblemente en ayunas.",
  },
  {
    name: "Hivital Cardo Mariano 1000 Mg 180 Cápsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-cardo-mariano-1000-mg-180-capsulas-veganas",
    use: "Extracto 25:1 con 80 % de silimarina. 1-2 cápsulas al día con una comida.",
  },
  {
    name: "Hivital L-glutamina 5000 Mg 750 G",
    url: "https://farmaciareig.net/es-es/product/hivital-l-glutamina-5000-mg-750-g",
    use: "L-glutamina en polvo. 5 g al día en líquido frío, preferiblemente con una comida.",
  },
  {
    name: "Hivital Quercetina 1000 Mg 180 Cápsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-quercetina-1000-mg-180-capsulas-veganas",
    use: "1000 mg de quercetina por dosis. 2 cápsulas al día, 15 minutos antes de las comidas.",
  },
  {
    name: "Hivital Spirulina Chlorella 3000 Mg 240 Comprimidos",
    url: "https://farmaciareig.net/es-es/product/hivital-spirulina-chlorella-3000-mg-240-comprimidos",
    use: "Espirulina y chlorella ecológicas. 3 comprimidos al día con una comida.",
  },
];

export const hivitalDeporteOtras: Product[] = [
  {
    name: "Hivital Creatina 3000 Mg 1 Kilogramo",
    url: "https://farmaciareig.net/es-es/product/hivital-creatina-3000-mg-1-kilogramo",
    use: "Monohidrato de creatina micronizado, vegano. 3 g al día disueltos en 250 ml de líquido.",
  },
];

export const hivitalMujerOtras: Product[] = [
  {
    name: "Hivital Menopause Complex 180 Capsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-menopause-complex-180-caps-veganas",
    use: "Salvia, cimicífuga y lúpulo. 1 cápsula al día con una comida. Consultar si sigues algún tratamiento.",
  },
  {
    name: "Hivital Aceite De Onagra 1000 Mg 200 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/hivital-aceite-de-onagra-1000-mg-200-capsulas",
    use: "Aceite de onagra con 10 % de GLA y vitamina E. 1-2 perlas al día con las comidas.",
  },
  {
    name: "Hivital Saw Palmetto 3000 Mg 180 Capsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-saw-palmetto-3000-mg-180-capsulas-veganas",
    use: "Saw palmetto, semillas de calabaza, ortiga, pygeum, licopeno y zinc. 2 cápsulas al día con la comida.",
  },
  {
    name: "Hivital Tribulus Terrestris 2250 Mg 180 Capsulas",
    url: "https://farmaciareig.net/es-es/product/hivital-tribulus-terrestris-2250-mg-180-capsulas",
    use: "Extracto de fruto con 90 % de saponinas. 3 cápsulas al día con una comida.",
  },
];

export const hivitalAntioxidantesOtras: Product[] = [
  {
    name: "Hivital Astaxantina 8 Mg 180 Cápsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-astaxantina-8-mg-180-capsulas-veganas",
    use: "8 mg de astaxantina de Haematococcus pluvialis. 1 cápsula al día con una comida.",
  },
  {
    name: "Hivital Resveratrol 500 Mg 90 Cápsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-resveratrol-500-mg-90-capsulas-veganas",
    use: "500 mg de trans-resveratrol, con nicotinamida y piperina. 1 cápsula al día con una comida.",
  },
  {
    name: "Hivital Opc Semilla De Uva 700 Mg 240 Cápsulas Veganas",
    url: "https://farmaciareig.net/es-es/product/hivital-opc-semilla-de-uva-700-mg-240-capsulas-veganas",
    use: "700 mg de OPC por cápsula. 1 cápsula al día con una comida.",
  },
];

export const hivitalOtras: Product[] = [
  ...hivitalDescansoOtras,
  ...hivitalEnergiaOtras,
  ...hivitalMetabolismoOtras,
  ...hivitalColesterolOtras,
  ...hivitalHuesosOtras,
  ...hivitalVitaminasOtras,
  ...hivitalDigestionOtras,
  ...hivitalDeporteOtras,
  ...hivitalMujerOtras,
  ...hivitalAntioxidantesOtras,
];

export const hivitalAllProducts: Product[] = [...hivitalProducts, ...hivitalOtras];

export const nutralieMagnesio: Product[] = [
  {
    name: "Nutralie Magnesium Complex 120 Capsulas",
    url: "https://farmaciareig.net/es-es/product/nutralie-magnesium-complex-120-capsulas",
    use: "Citrato y bisglicinato de magnesio, con vitaminas C, B5 y B6. De 2 a 3 cápsulas al día, preferiblemente por la noche.",
  },
  {
    name: "Nutralie Ashwagandha Complex 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/nutralie-ashwagandha-complex-60-capsulas",
    use: "Ashwagandha KSM-66 con rhodiola y vitaminas B6 y B12. 1 cápsula al día, por la mañana o por la noche.",
  },
];

export const nutralieEnergia: Product[] = [
  {
    name: "Nutralie Brain Complex 60 Capsulas",
    url: "https://farmaciareig.net/es-es/product/nutralie-brain-complex-60-capsulas",
    use: "Bacopa, ginseng, ginkgo, ashwagandha, fosfatidilserina y Q10. 2 cápsulas al día.",
  },
  {
    name: "Nutralie Black Maca Complex 120 Capsulas",
    url: "https://farmaciareig.net/es-es/product/nutralie-black-maca-complex-120-capsulas",
    use: "Maca negra con L-arginina, zinc y vitaminas B6 y B12. Sigue la dosis indicada en el envase.",
  },
];

export const nutralieArticulaciones: Product[] = [
  {
    name: "Nutralie Glucosamine Complex 120 Comprimidos",
    url: "https://farmaciareig.net/es-es/product/nutralie-glucosamine-complex-120-comprimidos",
    use: "Glucosamina, condroitina, MSM, boswellia, colágeno y ácido hialurónico. 2 comprimidos al día con las comidas.",
  },
  {
    name: "Nutralie Collagen Complex 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/nutralie-collagen-complex-60-capsulas",
    use: "Colágeno hidrolizado con ácido hialurónico, vitaminas, biotina, zinc y Q10. 1 cápsula al día.",
  },
  {
    name: "Nutralie Marine Collagen Complex 60 Capsulas",
    url: "https://farmaciareig.net/es-es/product/nutralie-marine-collagen-complex-60-capsulas",
    use: "Colágeno marino con ácido hialurónico, Q10, licopeno, vitaminas y zinc. De 1 a 2 cápsulas al día.",
  },
];

export const nutralieDefensas: Product[] = [
  {
    name: "Nutralie Biprotics 30 Strains Complex 60 Capsulas",
    url: "https://farmaciareig.net/es-es/product/nutralie-biprotics-30-strains-complex-60-capsulas",
    use: "30 cepas y 132.000 millones de UFC por dosis, con inulina, zinc y vitamina D.",
  },
  {
    name: "Nutralie Zinc 120 Capsulas",
    url: "https://farmaciareig.net/es-es/product/nutralie-zinc-120-capsulas",
    use: "15 mg de zinc y 5 mg de vitamina B6 por cápsula. 1 cápsula al día, después de las comidas.",
  },
];

export const nutralieOmega: Product[] = [
  {
    name: "Nutralie Omega 3 Complex 60 Cápsulas Blandas",
    url: "https://farmaciareig.net/es-es/product/nutralie-omega-3-complex-60-capsulas-blandas",
    use: "Omega 3 de pescado azul, con EPA, DHA, vitamina E y vitamina D3. 2 cápsulas blandas al día.",
  },
  {
    name: "Nutralie Trans-resveratrol Y Nad+ Complex 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/nutralie-trans-resveratrol-y-nad-complex-60-capsulas",
    use: "Trans-resveratrol, NAD+, L-leucina, quercetina, OPC y piperina. 1 cápsula al día por la mañana.",
  },
];

export const nutralieHuesos: Product[] = [
  {
    name: "Nutralie Calcium 800 Mg + Magnesio + Vitamina D 90 Comprimidos",
    url: "https://farmaciareig.net/es-es/product/nutralie-calcium-800-mg-magnesio-vitamina-d-90-comprimidos",
    use: "800 mg de calcio, 112,5 mg de magnesio y 25 µg de vitamina D por dosis. 2 comprimidos al día.",
  },
  {
    name: "Nutralie Vitamina D3 + K2 Complex 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/nutralie-vitamina-d3-k2-complex-60-capsulas",
    use: "Vitamina D3 10.000 UI y vitamina K2 MK-7. 1 cápsula cada 10 días.",
  },
];

export const nutralieMujerVista: Product[] = [
  {
    name: "Nutralie Women Complex 90 Capsulas",
    url: "https://farmaciareig.net/es-es/product/nutralie-women-complex-90-capsulas",
    use: "Sauzgatillo, maca, vitaminas, minerales y coenzima Q10. 3 cápsulas al día.",
  },
  {
    name: "Nutralie Vision Complex 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/nutralie-vision-complex-60-capsulas",
    use: "Luteína, astaxantina, zeaxantina, vitaminas y minerales. 1 cápsula al día.",
  },
];

export const nutralieProducts: Product[] = [
  ...nutralieMagnesio,
  ...nutralieEnergia,
  ...nutralieArticulaciones,
  ...nutralieDefensas,
  ...nutralieOmega,
  ...nutralieHuesos,
  ...nutralieMujerVista,
];

export const fonendoClassicProducts: Product[] = [
  {
    name: "Littmann Classic III Fonendoscopio Lavanda Ref 5832",
    url: "https://farmaciareig.net/es-es/product/fleming-fonendo-classic-iii-lavanda-ref-5832",
    use: "Monitorización, doble cara adulto y pediátrico, diafragmas de doble frecuencia. Tubo lavanda. Garantía 5 años.",
  },
  {
    name: "Littmann Classic III Fonendoscopio Turquesa Humo Ref 5872",
    url: "https://farmaciareig.net/es-es/product/fleming-fonendo-classic-iii-turquesa-hu-ref-5872",
    use: "Classic III con acabado humo y tubo turquesa. Diafragmas afinables. Longitud 69 cm. Garantía 5 años.",
  },
  {
    name: "Littmann Classic III Lima-Limón Ref 5839",
    url: "https://farmaciareig.net/es-es/product/fonendoscopio-littmann-classic-iii-ref-5806-frambuesa",
    use: "Classic III lima-limón, doble campana adulto y pediátrico, diafragmas sintonizables. Garantía 5 años.",
    note: "La ficha pide confirmar por WhatsApp el color disponible antes de comprar.",
  },
];

export const fonendoBasicoProducts: Product[] = [
  {
    name: "Fonendoscopio Medical Waitch Tipo Littmann Azul Marino",
    url: "https://farmaciareig.net/es-es/product/fonendoscopio-medical-waitch-tipo-littmann-azul-marino",
    use: "Doble campana adulto y pediátrica. Tubo de PVC sin látex y campana de aluminio. Opción para empezar prácticas.",
  },
];

export const fonendoOlivaProducts: Product[] = [
  {
    name: "Littmann Olivas Superblandas Negra 2 Pares Ref 40001",
    url: "https://farmaciareig.net/es-es/product/fle-oliva-littmann-sup-blanda-negra-2-pares-4001",
    use: "Repuesto snap-tight: 2 pares, grande y pequeño. Compatibles con la gama 3M Littmann.",
  },
  {
    name: "Littmann Olivas Superblandas Gris 2 Pares Ref 40002",
    url: "https://farmaciareig.net/es-es/product/fle-oliva-littmann-s-blandas-gris-2-pares-4002",
    use: "Silicona superblanda, cierre snap-tight, 2 pares. Color gris a juego con el aro de la campana.",
  },
];

export const fonendoTensionProducts: Product[] = [
  {
    name: "Tensiómetro Aneroide Con Fonendo",
    url: "https://farmaciareig.net/es-es/product/tensiometro-aneroide-con-fonendo",
    use: "Esfigmomanómetro aneroide de brazo con fonendoscopio incluido. Escala 0–300 mmHg. Para técnica manual.",
  },
];

export const fonendoProducts: Product[] = [
  ...fonendoClassicProducts,
  ...fonendoBasicoProducts,
  ...fonendoOlivaProducts,
  ...fonendoTensionProducts,
];

export const nebulizadorMallaProducts: Product[] = [
  {
    name: "Omron MicroAir Go Nebulizador De Malla Portátil U100",
    url: "https://farmaciareig.net/es-es/product/omron-microair-go-nebulizador-de-malla-portatil-u100",
    use: "Malla vibratoria de mano, silencioso, uso en cualquier posición. Pilas AA. Mascarilla adulto y niño.",
  },
  {
    name: "Aldo-Unión Nebulizador Nebualdo Pocket Control Portátil",
    url: "https://farmaciareig.net/es-es/product/aldo-union-nebulizador-nebualdo-pocket-control-portatil",
    use: "Malla portátil recargable por USB. Velocidad regulable. Mascarilla adulto e infantil.",
  },
  {
    name: "Nebulizador De Malla Aposan Air Pro III Portátil",
    url: "https://farmaciareig.net/es-es/product/nebulizador-de-malla-aposan-air-pro-iii-portatil",
    use: "Malla portátil recargable. Tasa regulable. Limpieza con agua destilada o desmineralizada, según ficha.",
  },
];

export const nebulizadorMesaProducts: Product[] = [
  {
    name: "Nebulizador Aposan Aerosolterapia",
    url: "https://farmaciareig.net/es-es/product/nebulizador-aposan-aerosolterapia",
    use: "Compresor doméstico. Mascarilla adulto y pediátrica, boquilla, accesorio nasal y filtros.",
  },
  {
    name: "Aerosol De Ultrasonidos Pic AirProject Plus",
    url: "https://farmaciareig.net/es-es/product/aerosol-de-ultrasonidos-pic-airproject-plus",
    use: "Ultrasonidos, silencioso, sin pistón. Incluye tubo, boquilla, horquilla nasal y mascarilla 2 en 1.",
  },
];

export const nebulizadorAccesorioProducts: Product[] = [
  {
    name: "Aposan Kit Repuestos Nebulizador",
    url: "https://farmaciareig.net/es-es/product/aposan-kit-repuestos-nebulizador",
    use: "Mascarillas adulto e infantil, boquilla, accesorio nasal, tubo y cámara. Compatible con el Aposan de compresor.",
  },
];

export const nebulizadorProducts: Product[] = [
  ...nebulizadorMallaProducts,
  ...nebulizadorMesaProducts,
  ...nebulizadorAccesorioProducts,
];

export const testOrinaProducts: Product[] = [
  {
    name: "Urinal Test 2 Unidades",
    url: "https://farmaciareig.net/es-es/product/urinal-test-2-unidades",
    use: "Tiras de autodiagnóstico con nitritos y leucocitos. Resultado en unos 2 minutos. No diagnostica por sí solo.",
  },
];

export const testDrogaProducts: Product[] = [
  {
    name: "Test Marihuana (THC) Detección Rápida 50 Ng/ml",
    url: "https://farmaciareig.net/es-es/product/test-multidrog-marihuana-thc-deteccion-rapida-50-ng-ml",
    use: "Detección cualitativa de THC en orina. Corte 50 ng/ml. Resultado orientativo en 3–8 minutos.",
  },
  {
    name: "Test Multidrogas En Orina 10 Drogas",
    url: "https://farmaciareig.net/es-es/product/test-multidrogas-en-orina-10-drogas",
    use: "Panel cualitativo de 10 sustancias en orina. Resultado preliminar en 3–8 minutos. Un positivo se confirma.",
  },
];

export const testRespiratorioProducts: Product[] = [
  {
    name: "Test Nasal Combinado Autodiagnóstico Antígenos SARS-CoV-2 Y Gripe A/B Safecare Biotech 1 Unidad",
    url: "https://farmaciareig.net/es-es/product/test-nasal-combinado-autodiagnostico-antigenos-s-2",
    use: "Hisopo nasal. Distingue SARS-CoV-2, gripe A y gripe B. Lectura visual 15–20 minutos. Orientativo.",
  },
  {
    name: "Test Nasal Antígenos Autodiagnóstico SARS-CoV-2 Boson 5 Unidades",
    url: "https://farmaciareig.net/es-es/product/test-nasal-antigenos-autodiagnostico-sars-cov-2-boson-5-unidades",
    use: "Autotest de antígenos en frotis nasal anterior. Resultado en 15–20 minutos. Envase de 5 unidades.",
  },
];

export const testDigestivoProducts: Product[] = [
  {
    name: "Beright Test H. Pylori Heces",
    url: "https://farmaciareig.net/es-es/product/beright-test-h-pylori-heces",
    use: "Antígeno de H. pylori en heces. Resultado en 10 minutos. Un negativo no descarta del todo la infección.",
  },
];

export const testEmbarazoProducts: Product[] = [
  {
    name: "Clearblue Early Prueba Detección Temprana Test",
    url: "https://farmaciareig.net/es-es/product/clearblue-early-prueba-deteccion-temprana-test",
    use: "hCG en orina. Hasta 6 días antes de la falta. Sensibilidad 10 mIU/ml.",
  },
  {
    name: "Test Embarazo Clearblue Digital Con Indicador De Semanas 1 Unidad",
    url: "https://farmaciareig.net/es-es/product/test-embarazo-clearblue-digital-con-indicador-de-semanas-1-unidad",
    use: "Resultado en palabras. Si es positivo, indica 1–2, 2–3 o +3 semanas desde la concepción.",
  },
  {
    name: "Clearblue Test Embarazo Plus 1 Prueba",
    url: "https://farmaciareig.net/es-es/product/clearblue-test-embarazo-plus-1-prueba",
    use: "hCG en orina, 25 mUI/ml. Resultado +/−. Un positivo puede verse en 1 minuto.",
  },
  {
    name: "NG Precision+ Test De Embarazo En Sangre Capilar 1 Unidad",
    url: "https://farmaciareig.net/es-es/product/ng-precision-test-de-embarazo-en-sangre-capilar-1-unidad",
    use: "hCG en sangre capilar de la yema del dedo. Resultado en 5 minutos. Cualquier hora del día.",
  },
  {
    name: "Test De Embarazo Aposan",
    url: "https://farmaciareig.net/es-es/product/test-de-embarazo-aposan",
    use: "Detecta el embarazo desde el primer día de la falta, según la ficha.",
  },
];

export const testProducts: Product[] = [
  ...testOrinaProducts,
  ...testDrogaProducts,
  ...testRespiratorioProducts,
  ...testDigestivoProducts,
  ...testEmbarazoProducts,
];
