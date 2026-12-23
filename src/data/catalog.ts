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
