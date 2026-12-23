import productImages from "./product-images.json";

export type Product = {
  name: string;
  url: string;
  price: string | null;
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
    price: "65,15 €",
    use: "Compresión de la zona mentoniana. Talla S: contorno de cuello aprox. 27–31 cm.",
    note: "Hay tallas M y L según contorno de cuello. Confirma la talla antes de comprar.",
  },
  {
    name: "VOE Mentonera Reforzada 1002 Talla S",
    url: "https://farmaciareig.net/es-es/product/voe-mentonera-reforzada-1002-talla-s",
    price: "65,15 €",
    use: "Mentón, mandíbula y cuello. Doble tejido para más compresión que la estándar.",
  },
  {
    name: "VOE Mentonera Reforzada Talla M",
    url: "https://farmaciareig.net/es-es/product/voe-mentonera-reforzada-talla-m",
    price: "65,15 €",
    use: "Misma mentonera reforzada, talla M.",
  },
  {
    name: "Mentonera Sin Costuras VOE 1006 Talla M Color Maquillaje",
    url: "https://farmaciareig.net/es-es/product/mentonera-sin-costuras-voe-1006-talla-m-color-maquillaje",
    price: "73,45 €",
    use: "Clean Cut, sin costuras, recortable en la zona auricular. Color maquillaje.",
  },
  {
    name: "VOE Mentonera Sin Costuras Con Maquillaje 1006 Talla S",
    url: "https://farmaciareig.net/es-es/product/voe-mentonera-sin-costuras-con-maquillaje-modelo-1006-talla-s",
    price: "71,65 €",
    use: "Misma línea 1006, talla S, color maquillaje.",
  },
  {
    name: "Banda Facial Postoperatoria VOE Ref. 1004 Blanco Talla única",
    url: "https://farmaciareig.net/es-es/product/banda-facial-postoperatoria-voe-ref-1004-blanco-talla-unica",
    price: "26,65 €",
    use: "Banda facial de apoyo. No sustituye a la mentonera cuando el cirujano pide compresión de mentón y cuello.",
  },
  {
    name: "Sujetador Postoperatorio VOE 2012-VF Visón Copa B Talla 95",
    url: "https://farmaciareig.net/es-es/product/sujetador-postoperatorio-voe-2012-vf-vison-copa-b-talla-95",
    price: "65,05 €",
    use: "Cremallera frontal, copas sin costuras, sin aros. Talla 95 = M. Copa B.",
    note: "La gama del modelo va de la 80 (XXS) a la 105 (XL). Confirma copa, talla y color.",
  },
  {
    name: "Sujetador Postoperatorio VOE 2020C-VF Negro Talla 90 Copa C",
    url: "https://farmaciareig.net/es-es/product/sujetador-postoperatorio-voe-2020c-vf-negro-talla-90-copa-c",
    price: "65,05 €",
    use: "Sujetador postoperatorio y postmastectomía, negro, copa C, talla 90.",
  },
  {
    name: "VOE Sujetador Postquirúrgico Sin Copa 2061N-VF Basic Negro",
    url: "https://farmaciareig.net/es-es/product/voe-sujetador-postquirurgico-sin-copa-2061n-vf-basic-negro",
    price: "41,00 €",
    use: "Sin copa y sin aros, abertura frontal, tejido multi stretch.",
  },
  {
    name: "Sujetador Postoperatorio VOE Mima Negro Copa B Talla 105",
    url: "https://farmaciareig.net/es-es/product/sujetador-postoperatorio-voe-mima-negro-copa-b-talla-105",
    price: "73,30 €",
    use: "Línea Mima, negro, copa B, talla 105.",
  },
  {
    name: "VOE Nuha Ébano Sujetador Postoperatorio Negro Copa B Talla 85",
    url: "https://farmaciareig.net/es-es/product/voe-nuha-ebano-sujetador-postoperatorio-negro-copa-b-talla-85",
    price: "65,00 €",
    use: "Línea Nuha, negro, copa B, talla 85.",
  },
  {
    name: "Faja Postoperatoria VOE 3004E-2 Prolongación Abdominal Por Encima De Rodilla Negra",
    url: "https://farmaciareig.net/es-es/product/faja-postoperatoria-voe-3004e-2-prolongacion-abdominal-por-encima-de-rodilla-negra",
    price: "117,80 €",
    use: "Liposucción de abdomen, flancos, cartucheras y muslos. Corchetes en 3 posiciones.",
  },
  {
    name: "VOE Faja 3004E Prolongación Abdominal Por Encima De Rodilla Talla 90",
    url: "https://farmaciareig.net/es-es/product/voe-faja-3004e-prolongacion-abdominal-por-encima-de-rodilla-talla-90",
    price: "117,80 €",
    use: "Misma familia 3004E, talla 90.",
  },
  {
    name: "Faja Postoperatoria VOE X-Shape 3004X-2 Talla 85",
    url: "https://farmaciareig.net/es-es/product/faja-postoperatoria-voe-x-shape-3004x-2-transferencia-de-grasa-a-gluteos-talla-85",
    price: "135,50 €",
    use: "Transferencia de grasa a glúteos: comprime zonas donantes y deja libre la proyección glútea. Talla 85 = XS.",
    note: "La talla se elige con medidas de pecho, cintura y cadera previas a la cirugía.",
  },
  {
    name: "VOE 3006 Faja Por Debajo De Rodilla Beige Talla S",
    url: "https://farmaciareig.net/es-es/product/voe-3006-faja-por-debajo-de-rodilla-beige-talla-s",
    price: "93,65 €",
    use: "Faja por debajo de la rodilla, beige, talla S.",
  },
  {
    name: "VOE Faja Post Liposucción 3009Z-2 Por Debajo De Rodilla Talla S",
    url: "https://farmaciareig.net/es-es/product/voe-faja-post-liposuccion-3009z-2-con-prolongacion-abdominales-por-debajo-de-rodilla-talla-s",
    price: "123,90 €",
    use: "Prolongación abdominal por debajo de la rodilla, con cremalleras, talla S.",
  },
  {
    name: "Faja Abdominal VOE 3004-2 XL Prolongada Postquirúrgica",
    url: "https://farmaciareig.net/es-es/product/faja-abdominal-voe-3004-2-xl-prolongada-postquirurgica",
    price: "68,50 €",
    use: "Faja abdominal prolongada postquirúrgica, talla XL.",
  },
];

export const diabetesProducts: Product[] = [
  {
    name: "Monitor Glucosa GlucoMen iCan CGM Sensor",
    url: "https://farmaciareig.net/es-es/product/monitor-glucosa-glucomen-ican-cgm-sensor",
    price: "68,75 €",
    use: "Sensor CGM de hasta 15 días. Colocación en abdomen. App iCan.",
  },
  {
    name: "Prim Ytex Brazalete Para Sensor FreeStyle Libre 2 Y 3",
    url: "https://farmaciareig.net/es-es/product/prim-ytex-brazalete-para-sensor-freestyle-libre-2-y-3",
    price: "24,10 €",
    use: "Sujeción de FreeStyle Libre 2 y 3. Brazo 25–45 cm. Talla única.",
  },
  {
    name: "Brazalete Tubular YTEX T-M/L 31-36 cm",
    url: "https://farmaciareig.net/es-es/product/brazalete-tubular-ytex-t-m-l-31-36-cm",
    price: "17,85 €",
    use: "Brazalete textil para sujetar el sensor CGM. Perímetro de brazo 31–36 cm.",
  },
  {
    name: "Lancetas FreeStyle 50 Unidades",
    url: "https://farmaciareig.net/es-es/product/lancetas-freestyle-50-unidades",
    price: "6,50 €",
    use: "Lancetas para control capilar de apoyo cuando el CGM y los síntomas no coinciden.",
  },
  {
    name: "OMRON Complete HEM-7530T-E3 Tensiómetro Brazo Con ECG",
    url: "https://farmaciareig.net/es-es/product/omron-complete-hem-7530t-e3-tensiometro-brazo-con-ecg",
    price: "99,50 €",
    use: "Tensión de brazo + ECG de una derivación. Manguito 22–42 cm. App OMRON connect.",
  },
  {
    name: "Tensiómetro Omron M3 Comfort HEM-7154-E",
    url: "https://farmaciareig.net/es-es/product/tensiometro-omron-m3-comfort-hem-7154-e",
    price: "49,95 €",
    use: "Tensiómetro de brazo automático. Manguito 22–42 cm. Memoria para 2 usuarios.",
  },
  {
    name: "OMRON Evolv Tensiómetro De Brazo Todo En Uno HEM-7600T-E",
    url: "https://farmaciareig.net/es-es/product/omron-evolv-tensiometro-de-brazo-todo-en-uno-hem-7600t-e",
    price: "140,00 €",
    use: "Todo en uno, sin tubos. Manguito Intelli Wrap 22–42 cm. Bluetooth.",
  },
  {
    name: "OMRON Manguito Intelli Wrap HEM-FL31 22-42 cm",
    url: "https://farmaciareig.net/es-es/product/omron-manguito-intelli-wrap-hem-fl31-brazalete-universal-22-42cm",
    price: "32,50 €",
    use: "Manguito de recambio universal 22–42 cm. Mide el brazo antes de comprar.",
  },
];

export const ivbProducts: Product[] = [
  {
    name: "IVB Magnesio Total 180 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-magnesio-total-180-capsulas",
    price: "43,75 €",
    use: "Descanso, músculos y sistema nervioso. 2 cápsulas al día, con comida.",
  },
  {
    name: "IVB Magnesio Total 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-magnesio-total-60-capsulas",
    price: "17,50 €",
    use: "Misma fórmula en formato de 60 cápsulas.",
  },
  {
    name: "IVB Somnilove Sabor Neutro 180 g",
    url: "https://farmaciareig.net/es-es/product/ivb-somnilove-sabor-neutro-180-gramos",
    price: "22,00 €",
    use: "Descanso nocturno. Glicina, pasiflora, melisa y L-teanina. Sin melatonina.",
  },
  {
    name: "IVB Stress OFF 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-stress-off-60-capsulas",
    price: "21,95 €",
    use: "Estrés diario. Adaptógenos: reishi, eleuterococo y schisandra.",
  },
  {
    name: "IVB FemmeBalance 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-femmebalance-60-capsulas",
    price: "28,00 €",
    use: "Equilibrio hormonal femenino. 2 cápsulas al día con el estómago lleno.",
  },
  {
    name: "IVB Myo-Inositol Plus 144 g",
    url: "https://farmaciareig.net/es-es/product/ivb-myo-inositol-plus-144-g",
    price: "25,50 €",
    use: "Myo-inositol, NAC, zinc y cobre. Polvo sabor piña.",
  },
  {
    name: "IVB MenoMaster 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-menomaster-60-capsulas",
    price: "28,50 €",
    use: "Peri y menopausia. Isoflavonas de soja, valeriana, salvia y azafrán.",
  },
  {
    name: "IVB SatiSens 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-satisens-60-capsulas",
    price: "32,75 €",
    use: "Saciedad. 2 cápsulas al día, 6–8 h antes del pico de apetito.",
  },
  {
    name: "IVB Metabolic-Max 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-metabolic-max-60-capsulas",
    price: "31,70 €",
    use: "Metabolismo. Berberina fitosomada, gimnema, cardo mariano y cromo.",
  },
  {
    name: "IVB FerroPlus 90 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-ferroplus-90-capsulas",
    price: "19,10 €",
    use: "Hierro bisglicinato, vitamina C, cobre, B12 y folatos. 1 cápsula al día.",
  },
  {
    name: "IVB TyroEnergy 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-tyroenergy-60-capsulas",
    price: "30,00 €",
    use: "Energía y función tiroidea normal. Rhodiola, yodo, selenio, Q10. Con comida.",
  },
  {
    name: "IVB Energy Up 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-energy-up-60-capsulas",
    price: "23,90 €",
    use: "Energía sin cafeína. Ginseng, rhodiola, cordyceps, Q10 y vitaminas.",
  },
  {
    name: "IVB Memory-On 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-memory-on-60-capsulas",
    price: "29,25 €",
    use: "Memoria y concentración. Citicolina Cognizin, zinc y cobre.",
  },
  {
    name: "IVB Vita C 500 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-vita-c-500-60-capsulas",
    price: "11,50 €",
    use: "500 mg de vitamina C por cápsula. 1 cápsula al día.",
  },
  {
    name: "IVB Zerodol PEA 500 mg 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-zerodol-pea-500-mg-60-capsulas",
    price: "24,00 €",
    use: "PEA 500 mg. 1 cápsula al día, preferiblemente con comida.",
  },
  {
    name: "IVB Zinc Plus 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-zinc-plus-60-capsulas",
    price: "17,50 €",
    use: "Zinc y cobre. Separar de magnesio y de café o té.",
  },
  {
    name: "IVB Vitamina D3+K2 90 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-vitamina-d3-k2-90-capsulas",
    price: "19,95 €",
    use: "D3 1000 UI + K2 MK-7. 1 cápsula al día.",
  },
  {
    name: "IVB Creamag Fresa-Kiwi 300 g",
    url: "https://farmaciareig.net/es-es/product/ivb-creamag-fresa-kiwi-300-g",
    price: "32,50 €",
    use: "Magnesio en polvo sabor fresa-kiwi. Alternativa al formato cápsula.",
  },
  {
    name: "IVB Circudren 60 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/ivb-circudren-60-capsulas",
    price: "20,95 €",
    use: "Piernas cansadas. Extractos vegetales orientados a microcirculación y drenaje.",
  },
];

export const mediasProducts: Product[] = [
  {
    name: "Mediven Sheer & Soft Ad Natural Puntera Abierta Ccl1 Talla 1 (1 Par)",
    url: "https://farmaciareig.net/es-es/product/mediven-sheer-soft-ad-natural-puntera-abierta-ccl1-talla-1-1-par",
    price: "42,50 €",
    use: "Media corta hasta la rodilla, aspecto más fino. Puntera abierta. Talla 1.",
    note: "La talla de cada gama mediven se elige con su propia tabla. Confirma las medidas antes de comprar.",
  },
  {
    name: "Medias Elegance Ad Puntera Abierta Medi Talla Iii",
    url: "https://farmaciareig.net/es-es/product/medias-elegance-ad-puntera-abierta-medi-talla-iii",
    price: "56,95 €",
    use: "mediven Elegance AD, puntera abierta, talla III. Ejemplo de tabla: tobillo 22–24 cm y pantorrilla 33–40 cm.",
  },
  {
    name: "Mediven Comfort Ad Color Cashmere Puntera Abierta Ccl1 Talla Iv",
    url: "https://farmaciareig.net/es-es/product/mediven-comfort-ad-color-cashmere-puntera-abierta-ccl1-talla-iv",
    price: "65,35 €",
    use: "Media corta opaca y suave, color cashmere, puntera abierta. Talla IV.",
  },
  {
    name: "Mediven Plus Ad Beige Ccl1 P/a Talla Iv",
    url: "https://farmaciareig.net/es-es/product/mediven-plus-ad-beige-ccl1-p-a-talla-iv",
    price: "85,67 €",
    use: "mediven Plus AD beige, puntera abierta, talla IV. Longitud hasta la rodilla.",
  },
  {
    name: "Mediven Active Ad Ccl1 Talla Ii Puntera Cerrada Petite Negro 1 Par",
    url: "https://farmaciareig.net/es-es/product/mediven-active-ad-ccl1-talla-ii-puntera-cerrada-petite-negro-1-par",
    price: "42,25 €",
    use: "Media corta negra, puntera cerrada, versión Petite. Talla II: tobillo 20–22 cm y pantorrilla 30–37 cm.",
  },
  {
    name: "Mediven Travel Ad Men Negro Talla M",
    url: "https://farmaciareig.net/es-es/product/mediven-travel-ad-men-negro-talla-m",
    price: "31,75 €",
    use: "Calcetín de viaje para hombre, hasta la rodilla, negro. La talla se elige por la circunferencia del tobillo.",
  },
  {
    name: "Mediven Plus Ag Beige Ccl1 T-iii Puntera Abierta",
    url: "https://farmaciareig.net/es-es/product/mediven-plus-ag-beige-ccl1-t-iii-puntera-abierta",
    price: "98,50 €",
    use: "Media larga hasta el muslo (AG), beige, puntera abierta, talla III. Hace falta medir también el muslo.",
  },
  {
    name: "Mediven Angio Media Corta Ccl1 Caramelo Talla Iv Pie Corto",
    url: "https://farmaciareig.net/es-es/product/mediven-angio-media-corta-ccl1-caramelo-talla-iv-pie-corto",
    price: "56,95 €",
    use: "Media corta caramelo, talla IV, versión de pie corto. Tobillo de referencia: 24–26 cm.",
  },
  {
    name: "Calzador Arion Easy-slide Talla M Puntera Abierta",
    url: "https://farmaciareig.net/es-es/product/calzador-arion-easy-slide-talla-m-puntera-abierta",
    price: "28,75 €",
    use: "Calzador para medias de puntera abierta, talla M. Ayuda a colocar la media sin tirar del tejido.",
  },
];

export const rodillerasProducts: Product[] = [
  {
    name: "Rodillera Elastica Prim Aqtivo Skin Talla M",
    url: "https://farmaciareig.net/es-es/product/rodillera-elastica-prim-aqtivo-skin-talla-m",
    price: "13,25 €",
    use: "Rodillera elástica de sujeción suave para molestias leves y actividad diaria. Talla M.",
  },
  {
    name: "Rodillera Prim Neoprair Np133 Con Rodete Talla M",
    url: "https://farmaciareig.net/es-es/product/rodillera-prim-neoprair-np133-con-rodete-talla-m",
    price: "42,75 €",
    use: "Neopreno con rodete rotuliano, para ayudar a centrar la rótula. Talla M.",
  },
  {
    name: "Rodillera Prim Neoprair Np133 Rodete Y Flejes Talla L 1 Unidad",
    url: "https://farmaciareig.net/es-es/product/rodillera-prim-neoprair-np133-rodete-y-flejes-talla-l-1-unidad",
    price: "42,75 €",
    use: "Rodete rotuliano y flejes laterales. Talla L.",
  },
  {
    name: "Rodillera Estabilizadora 3m Futuro Comfort Fit",
    url: "https://farmaciareig.net/es-es/product/rodillera-estabilizadora-3m-futuro-comfort-fit",
    price: "22,75 €",
    use: "Sujeción firme con correas. Talla única ajustable para un perímetro de rodilla de 27,9 a 55,9 cm.",
  },
  {
    name: "Rodillera Prim Con Flejes Y Cinchas Np136 Talla M",
    url: "https://farmaciareig.net/es-es/product/rodillera-prim-con-flejes-y-cinchas-np136-talla-m",
    price: "51,25 €",
    use: "Flejes y cinchas para estabilizar sin bloquear el movimiento. Talla M.",
  },
  {
    name: "Rodillera Prim Airtex T141 Articulación Policéntrica Talla L",
    url: "https://farmaciareig.net/es-es/product/rodillera-prim-airtex-t141-articulacion-policentrica-talla-l",
    price: "46,00 €",
    use: "Rodillera articulada con articulación policéntrica, para más control lateral. Talla L.",
  },
  {
    name: "Prim Rodillera Rom E-sense Rs-3000 Talla Unica",
    url: "https://farmaciareig.net/es-es/product/prim-rodillera-rom-e-sense-rs-3000-talla-unica",
    price: "247,81 €",
    use: "Rodillera postoperatoria ROM: limita o regula el grado de flexión. Uso según indicación médica. Talla única.",
  },
  {
    name: "Farmalastic Advance Banda Tendinitis Rotuliana Fix Talla Unica",
    url: "https://farmaciareig.net/es-es/product/farmalastic-advance-banda-tendinitis-rotuliana-fix-talla-unica",
    price: "14,90 €",
    use: "Banda rotuliana de presión sobre el tendón rotuliano. Talla única.",
  },
];

export const munequerasProducts: Product[] = [
  {
    name: "Muñequera Elastica Graduable Orliman Sport Os6261 Talla Unica",
    url: "https://farmaciareig.net/es-es/product/munequera-elastica-graduable-orliman-sport-os6261-talla-unica",
    price: "9,00 €",
    use: "Muñequera elástica graduable para sujeción ligera en deporte o molestias leves. Talla única.",
  },
  {
    name: "Prim Aqtivo Skin Muñequera Metacarpiana Elástica P704bg Beige Talla M",
    url: "https://farmaciareig.net/es-es/product/prim-aqtivo-skin-munequera-metacarpiana-elastica-p704bg-beige-talla-m",
    price: "10,95 €",
    use: "Cubre muñeca y parte de la mano. Beige, talla M.",
  },
  {
    name: "Muñequera Orliman Mf-d60 Férula Palmar Mano Derecha Talla 2",
    url: "https://farmaciareig.net/es-es/product/munequera-orliman-mf-d60-ferula-palmar-mano-derecha-talla-2",
    price: "15,05 €",
    use: "Férula palmar que limita la flexión y la extensión de la muñeca. Mano derecha, talla 2.",
  },
  {
    name: "3m Futuro Muñequera Ferula Soporte Nocturno Talla Unica",
    url: "https://farmaciareig.net/es-es/product/3m-futuro-munequera-ferula-soporte-nocturno-talla-unica",
    price: "45,25 €",
    use: "Soporte con férula para uso nocturno: mantiene la muñeca en posición de reposo. Talla única.",
  },
  {
    name: "Muñequera Orliman Mfp-d80 Con Férula Palmar Y Pulgar Derecha Talla 1",
    url: "https://farmaciareig.net/es-es/product/munequera-orliman-mfp-d80-con-ferula-palmar-y-pulgar-derecha-talla-1",
    price: "23,55 €",
    use: "Férula palmar y de pulgar. Mano derecha, talla 1.",
  },
  {
    name: "Munequera Ferula Essencial C800 Pulgar Talla M Izquierda",
    url: "https://farmaciareig.net/es-es/product/munequera-ferula-essencial-c800-pulgar-talla-m-izquierda",
    price: "23,50 €",
    use: "Férula de pulgar: sujeta el pulgar y deja libre el resto de la mano. Talla M, izquierda.",
  },
  {
    name: "Orliman Manutec Fix Rizart Plus Ortesis Estabilizadora Cmc Pulgar M780d-3 T3 Derecha",
    url: "https://farmaciareig.net/es-es/product/orliman-manutec-fix-rizart-plus-ortesis-estabilizadora-cmc-pulgar-m780d-3-t3-derecha",
    price: "45,45 €",
    use: "Órtesis para rizartrosis: estabiliza la base del pulgar. Talla 3, derecha.",
  },
  {
    name: "Munequera Farmalastic Innova Artrosis Pulgar Izquierda Talla P",
    url: "https://farmaciareig.net/es-es/product/munequera-farmalastic-innova-artrosis-pulgar-izquierda-talla-p",
    price: "17,50 €",
    use: "Muñequera para artrosis del pulgar. Mano izquierda, talla P.",
  },
];

export const probioticosProducts: Product[] = [
  {
    name: "Casenbiotic 30 Comprimidos Sabor Fresa",
    url: "https://farmaciareig.net/es-es/product/casenbiotic-30-comprimidos-sabor-fresa",
    price: "25,00 €",
    use: "Comprimidos masticables sabor fresa. Formato práctico para niños y adultos.",
  },
  {
    name: "Reuteri Gotas 10 Ml Probiotico Lactobacillus Reuteri Protectis",
    url: "https://farmaciareig.net/es-es/product/reuteri-gotas-10-ml-probiotico-lactobacillus-reuteri-protectis",
    price: "15,25 €",
    use: "Gotas con Limosilactobacillus reuteri Protectis. Formato pensado para bebés y niños.",
  },
  {
    name: "Bivos Gotas Lactobacillus Rhamnosus Gg 8 Ml",
    url: "https://farmaciareig.net/es-es/product/bivos-gotas-lactobacillus-rhamnosus-gg-8-ml",
    price: "17,85 €",
    use: "Gotas con Lactobacillus rhamnosus GG. Formato de 8 ml.",
  },
  {
    name: "Prodefen Plus 10 Sobres",
    url: "https://farmaciareig.net/es-es/product/prodefen-plus-10-sobres",
    price: "13,80 €",
    use: "Probiótico en sobres. Formato de 10 unidades.",
  },
  {
    name: "Kaleidon Probiotic 120 20 Sobres Sabor Neutro",
    url: "https://farmaciareig.net/es-es/product/kaleidon-probiotic-120-20-sobres-sabor-neutro",
    price: "16,20 €",
    use: "Sobres de sabor neutro con Lactobacillus rhamnosus GG. 20 sobres.",
  },
  {
    name: "Alflorex 30 Cápsulas Probiótico Bifidobacterium Longum 35624",
    url: "https://farmaciareig.net/es-es/product/alflorex-30-capsulas-probiotico-bifidobacterium-longum-35624",
    price: "28,55 €",
    use: "Cápsulas con Bifidobacterium longum 35624, para el cuidado de la microbiota intestinal. 1 cápsula al día.",
  },
  {
    name: "Donacilus Probiótico Vaginal 30 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/donacilus-probiotico-vaginal-30-capsulas",
    price: "20,45 €",
    use: "Probiótico oral para la salud genitourinaria de la mujer. Liofilizado: no necesita nevera.",
  },
  {
    name: "Hivital Probiótico 20 Cepas 40 Mil Millones Ufc 120 Cápsulas",
    url: "https://farmaciareig.net/es-es/product/hivital-probiotico-20-cepas-40-mil-millones-ufc-120-capsulas",
    price: "29,20 €",
    use: "Cápsulas con 20 cepas. Más UFC no significa mejor: importa la cepa y el uso.",
  },
];

export const nutricionProducts: Product[] = [
  {
    name: "Meritene Fuerza Y Vitalidad Batido Vainilla 15 Sobres 30 G",
    url: "https://farmaciareig.net/es-es/product/meritene-fuerza-y-vitalidad-batido-vainilla-15-sobres-30-g",
    price: "15,75 €",
    use: "Batido en sobres sabor vainilla. Se disuelve en leche. 15 sobres de 30 g.",
  },
  {
    name: "Nestlé Meritene Fuerza Y Vitalidad Batido Chocolate 15 Sobres",
    url: "https://farmaciareig.net/es-es/product/nestle-meritene-fuerza-y-vitalidad-batido-chocolate-15-sobres",
    price: "15,75 €",
    use: "Batido en sobres sabor chocolate. Misma línea Fuerza y Vitalidad.",
  },
  {
    name: "Meritene Fresa 15 Sobres Suplemento Nutricional Fuerza Y Vitalidad",
    url: "https://farmaciareig.net/es-es/product/meritene-fresa-15-sobres-suplemento-nutricional-fuerza-y-vitalidad",
    price: "15,75 €",
    use: "Batido en sobres sabor fresa. Alternar sabores ayuda a que no canse.",
  },
  {
    name: "Meritene Fuerza Y Vitalidad Drink 6 Botellas 180",
    url: "https://farmaciareig.net/es-es/product/meritene-fuerza-y-vitalidad-drink-6-botellas-180",
    price: "14,30 €",
    use: "Botellas Drink listas para beber, sabor chocolate. Pack de 6 botellas de 180 ml.",
  },
  {
    name: "Meritene Fuerza Y Vitalidad Crema De Verduras Pack 2 X 200 Ml",
    url: "https://farmaciareig.net/es-es/product/meritene-fuerza-y-vitalidad-crema-2-tarrinas-200-1",
    price: "6,40 €",
    use: "Crema salada en tarrina. Opción para quien prefiere un sabor no dulce. Pack de 2 × 200 ml.",
  },
  {
    name: "Meritene Fuerza Y Vitalidad Natillas Caramelo Pack 4 X 125 G",
    url: "https://farmaciareig.net/es-es/product/meritene-fuerza-y-vitalidad-natillas-4-tarrinas",
    price: "6,90 €",
    use: "Natillas sabor caramelo. Textura de postre. Pack de 4 × 125 g.",
  },
  {
    name: "Nutricia Souvenaid Fresa 4x125ml",
    url: "https://farmaciareig.net/es-es/product/nutricia-souvenaid-fresa-4x125ml",
    price: "12,80 €",
    use: "Alimento para usos médicos especiales. Una botella de 125 ml al día, bajo supervisión médica.",
  },
  {
    name: "Souvenaid Cappuccino 125 Ml 4 Botellas",
    url: "https://farmaciareig.net/es-es/product/souvenaid-cappuccino-125-ml-4-botellas",
    price: "12,80 €",
    use: "Misma línea Souvenaid, sabor cappuccino. También bajo supervisión médica.",
  },
  {
    name: "Ensure Nutrivigor Vainilla 850 G",
    url: "https://farmaciareig.net/es-es/product/ensure-nutrivigor-vainilla-850-g",
    price: "41,35 €",
    use: "Complemento en polvo con proteínas, calcio, vitamina D y HMB. Orientado a adultos a partir de los 50.",
  },
  {
    name: "Fontactiv Forte Vainilla 30 G 14 Sobres",
    url: "https://farmaciareig.net/es-es/product/fontactiv-forte-vainilla-30-g-14-sobres",
    price: "17,30 €",
    use: "Suplemento nutricional completo en polvo con fibra, fórmula Nutrisenior. 14 sobres de 30 g.",
  },
];

export const frioCalorProducts: Product[] = [
  {
    name: "Compresa Emo Thermo Cryo Frio-calor 20x30 Cm",
    url: "https://farmaciareig.net/es-es/product/compresa-emo-thermo-cryo-frio-calor-20x30-cm",
    price: "4,35 €",
    use: "Compresa reutilizable de frío y calor, 20 × 30 cm. Aplicar siempre con funda o paño.",
  },
  {
    name: "Nexcare Coldhot Comfort Bolsa Frio Calor 11x26cm Rf 1571",
    url: "https://farmaciareig.net/es-es/product/nexcare-coldhot-comfort-bolsa-frio-calor-11x26cm-rf-1571",
    price: "10,75 €",
    use: "Bolsa de gel frío-calor, 11 × 26 cm. Sirve para ambos usos según las instrucciones.",
  },
  {
    name: "3m Nexcare Coldhot Maxi Bolsa Frio Calor 30x20 Cm",
    url: "https://farmaciareig.net/es-es/product/3m-nexcare-coldhot-maxi-bolsa-frio-calor-30x20-cm",
    price: "21,25 €",
    use: "Bolsa maxi 30 × 20 cm para zonas amplias. Incluye funda protectora.",
  },
  {
    name: "Thermacare Parche Térmico Lumbar Y Cadera 4 Parches",
    url: "https://farmaciareig.net/es-es/product/thermacare-parche-termico-lumbar-y-cadera-4-parches",
    price: "18,25 €",
    use: "Parches térmicos sin medicamentos. Unos 40 °C durante hasta 8 horas. Zona lumbar y cadera.",
  },
  {
    name: "Thermacare Parches Térmicos Cuello Y Hombro 2 Unidades",
    url: "https://farmaciareig.net/es-es/product/thermacare-parches-termicos-cuello-y-hombro-2-unidades",
    price: "7,85 €",
    use: "Parches térmicos para cuello y hombro. 2 unidades.",
  },
  {
    name: "Almohadilla Térmica Ufesa Flexy Heat E4 Xxxl 75x40 Cm",
    url: "https://farmaciareig.net/es-es/product/almohadilla-termica-ufesa-flexy-heat-e4-xxxl-75x40-cm",
    price: "47,00 €",
    use: "Almohadilla eléctrica de calor seco, 75 × 40 cm. No dormir con ella puesta.",
  },
  {
    name: "Daga Flexyheat Colors 2 Almohadilla Eléctrica 45x35 Cm",
    url: "https://farmaciareig.net/es-es/product/daga-flexyheat-colors-2-almohadilla-electrica-45x35-cm",
    price: "37,60 €",
    use: "Almohadilla eléctrica 45 × 35 cm. Calor regulable; seguir el apagado automático del fabricante.",
  },
  {
    name: "Deep Heat Roll-on Masaje Muscular 50 Ml",
    url: "https://farmaciareig.net/es-es/product/deep-heat-roll-on-masaje-muscular-50-ml",
    price: "12,00 €",
    use: "Roll-on de efecto calor para masaje muscular. Aplicador de bola, 50 ml.",
  },
  {
    name: "Fisiocrem Spray Active Ice 150 Ml",
    url: "https://farmaciareig.net/es-es/product/fisiocrem-spray-active-ice-150-ml",
    price: "12,05 €",
    use: "Spray de efecto frío. Formato 150 ml para aplicación localizada.",
  },
  {
    name: "Fisiocrem Crema 60 Ml",
    url: "https://farmaciareig.net/es-es/product/fisiocrem-crema-60-ml",
    price: "10,15 €",
    use: "Crema de masaje Fisiocrem, 60 ml. Complemento de formato tópico.",
  },
];
