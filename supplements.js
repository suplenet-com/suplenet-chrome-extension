const SUPPLEMENTS = {
  creatina: {
    name: "Creatina Monohidratada",
    icon: "⚡",
    category: "Fuerza & Potencia",
    url: "https://suplenet.com/suplementos-deportivos/creatina/",
    color: "#00E87A",
    description: "El suplemento más estudiado en el deporte. Aumenta fuerza, potencia y masa muscular.",
    calculate(weight, gender, goal) {
      const baseDose = goal === "muscle" || goal === "endurance" ? 5 : 3;
      const loading = Math.round(weight * 0.3 / 10) * 10; // ~0.3g/kg, rounded
      return {
        primary: { value: baseDose, unit: "g/día", label: "Dosis de mantenimiento" },
        secondary: goal === "muscle" ? { value: `${Math.min(20, Math.round(weight * 0.3))}`, unit: "g/día × 5–7 días", label: "Fase de carga opcional" } : null,
        timing: "Post-entrenamiento (o con comida cualquier hora)",
        notes: [
          "La monohidratada es la forma más estudiada y eficaz",
          "La fase de carga acelera la saturación pero no es obligatoria",
          "Tomar con agua, jugo o batido de proteína",
          goal === "muscle" ? "Combinar con carbohidratos mejora absorción" : "Eficaz para cualquier deporte de alta intensidad"
        ],
        refs: [
          { text: "Kreider et al. (2017) — ISSN Position Stand", url: "https://pubmed.ncbi.nlm.nih.gov/28615996/" }
        ]
      };
    }
  },
  proteina: {
    name: "Proteína Whey",
    icon: "🥛",
    category: "Masa Muscular",
    url: "https://suplenet.com/suplementos-deportivos/proteinas/",
    color: "#60A5FA",
    description: "Proteína de suero de alta biodisponibilidad. Esencial para recuperación y síntesis muscular.",
    calculate(weight, gender, goal) {
      const targets = {
        muscle: { total: 2.0, shake: 30 },
        loss: { total: 1.8, shake: 25 },
        health: { total: 1.2, shake: 20 },
        endurance: { total: 1.6, shake: 25 }
      };
      const t = targets[goal] || targets.health;
      const totalProtein = Math.round(weight * t.total);
      const fromFood = Math.round(weight * 0.8); // estimado de comida
      const fromWhey = Math.max(0, Math.min(60, totalProtein - fromFood));
      return {
        primary: { value: t.shake, unit: "g por toma", label: "Por batido" },
        secondary: { value: `${totalProtein}`, unit: "g/día total", label: "Objetivo proteína diaria" },
        timing: "Post-entrenamiento (30–60 min) o entre comidas",
        notes: [
          `Meta total de proteína para tu peso: ${totalProtein}g/día`,
          "1–2 batidos diarios según dieta habitual",
          "Whey isolate si eres intolerante a la lactosa",
          "Combinar con leucina si el objetivo es masa muscular"
        ],
        refs: [
          { text: "Morton et al. (2018) — Protein supplementation meta-analysis", url: "https://pubmed.ncbi.nlm.nih.gov/27511985/" }
        ]
      };
    }
  },
  magnesio: {
    name: "Magnesio",
    icon: "🔬",
    category: "Salud General",
    url: "https://suplenet.com/vitaminas-y-minerales/minerales/magnesio/",
    color: "#A78BFA",
    description: "Interviene en más de 300 reacciones enzimáticas. Clave para sueño, músculos y sistema nervioso.",
    calculate(weight, gender, goal) {
      const base = gender === "female" ? 310 : 400;
      const extra = (goal === "muscle" || goal === "endurance") ? 50 : 0;
      const dose = base + extra;
      const forms = {
        muscle: "Glicinato o malato (mejor absorción)",
        loss: "Citrato (además ayuda al tránsito intestinal)",
        health: "Glicinato o citrato",
        endurance: "Malato (apoya producción de energía)"
      };
      return {
        primary: { value: dose, unit: "mg/día", label: "Dosis recomendada" },
        secondary: null,
        timing: "Noche (favorece sueño reparador)",
        notes: [
          forms[goal] || forms.health,
          "Evitar óxido de magnesio (muy baja absorción)",
          "Tomar con comida para reducir molestias gástricas",
          "El déficit de magnesio es muy común en deportistas"
        ],
        refs: [
          { text: "NIH — Magnesium Fact Sheet for Health Professionals", url: "https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/" }
        ]
      };
    }
  },
  vitamina_d3: {
    name: "Vitamina D3",
    icon: "☀️",
    category: "Sistema Inmune",
    url: "https://suplenet.com/vitaminas-y-minerales/vitaminas/vitamina-d/",
    color: "#FBBF24",
    description: "Esencial para huesos, sistema inmune y estado de ánimo. La mayoría de personas tienen déficit.",
    calculate(weight, gender, goal) {
      const doses = {
        health: 2000,
        muscle: 3000,
        loss: 2000,
        endurance: 2500
      };
      const dose = doses[goal] || 2000;
      return {
        primary: { value: dose, unit: "UI/día", label: "Dosis de mantenimiento" },
        secondary: { value: "4000–5000", unit: "UI/día", label: "Si hay déficit diagnosticado" },
        timing: "Con la comida más grande del día (con grasa para absorción)",
        notes: [
          "Siempre tomar D3, no D2 (mejor absorción y retención)",
          "Combinar con K2 (MK-7) para dirigir calcio a huesos",
          "En Colombia con buena exposición solar la dosis puede ser menor",
          "El análisis de 25(OH)D en sangre es el mejor indicador"
        ],
        refs: [
          { text: "Holick et al. (2011) — Endocrine Society Clinical Guidelines", url: "https://pubmed.ncbi.nlm.nih.gov/21646368/" }
        ]
      };
    }
  },
  zinc: {
    name: "Zinc",
    icon: "🛡️",
    category: "Sistema Inmune",
    url: "https://suplenet.com/vitaminas-y-minerales/minerales/zinc/",
    color: "#34D399",
    description: "Mineral esencial para inmunidad, testosterona, cicatrización y función cognitiva.",
    calculate(weight, gender, goal) {
      const base = gender === "female" ? 8 : 11;
      const extra = goal === "muscle" ? 4 : goal === "endurance" ? 3 : 0;
      const dose = Math.min(25, base + extra);
      return {
        primary: { value: dose, unit: "mg/día", label: "Dosis diaria" },
        secondary: null,
        timing: "Con comida (reduce náuseas al tomarlos en ayunas)",
        notes: [
          "Gluconato o picolinato de zinc tienen mejor absorción",
          "No superar 40mg/día a largo plazo (puede interferir con cobre)",
          "Los deportistas y personas que sudan mucho necesitan más zinc",
          goal === "muscle" ? "El zinc apoya niveles de testosterona endógena" : "Tomar separado del hierro (interfieren en absorción)"
        ],
        refs: [
          { text: "NIH — Zinc Fact Sheet for Health Professionals", url: "https://ods.od.nih.gov/factsheets/Zinc-HealthProfessional/" }
        ]
      };
    }
  },
  omega3: {
    name: "Omega-3 (EPA+DHA)",
    icon: "🐟",
    category: "Salud Cardiovascular",
    url: "https://suplenet.com/suplementos-de-salud-y-bienestar/omega-y-grasas-saludables/omega-3/",
    color: "#38BDF8",
    description: "Ácidos grasos esenciales con potentes efectos antiinflamatorios y cardiovasculares.",
    calculate(weight, gender, goal) {
      const doses = {
        health: { epadha: 1000, label: "Salud general" },
        muscle: { epadha: 2000, label: "Recuperación muscular" },
        loss: { epadha: 1500, label: "Soporte metabólico" },
        endurance: { epadha: 2000, label: "Antiinflamatorio deportivo" }
      };
      const d = doses[goal] || doses.health;
      return {
        primary: { value: d.epadha, unit: "mg EPA+DHA/día", label: d.label },
        secondary: { value: `${Math.round(d.epadha / 300 * 10) / 10}–${Math.round(d.epadha / 200 * 10) / 10}`, unit: "cápsulas/día", label: "Estimado (var. según marca)" },
        timing: "Con comidas que contengan grasa (mejor absorción)",
        notes: [
          "Verificar el contenido de EPA+DHA, no solo 'aceite de pescado' total",
          "Conservar en refrigerador para evitar oxidación",
          "Forma TG (triglicéridos) se absorbe mejor que EE (etil éster)",
          "El olor a pescado indica oxidación — descartar el producto"
        ],
        refs: [
          { text: "Calder (2020) — Omega-3 Fatty Acids and Inflammatory Processes", url: "https://pubmed.ncbi.nlm.nih.gov/31717408/" }
        ]
      };
    }
  },
  cafeina: {
    name: "Cafeína",
    icon: "☕",
    category: "Rendimiento",
    url: "https://suplenet.com/suplementos-deportivos/pre-entrenos-y-energizantes/",
    color: "#F97316",
    description: "El ergogénico más estudiado en el deporte. Mejora resistencia, fuerza y concentración.",
    calculate(weight, gender, goal) {
      const low = Math.round(weight * 3);
      const high = Math.round(weight * 6);
      const safe = Math.min(400, high);
      return {
        primary: { value: `${low}–${Math.min(400, high)}`, unit: "mg por toma", label: "Rango efectivo (3–6 mg/kg)" },
        secondary: { value: 400, unit: "mg/día", label: "Límite seguro absoluto" },
        timing: "30–60 min antes del entrenamiento",
        notes: [
          `Para tu peso (${weight}kg): dosis mínima efectiva ${low}mg`,
          "Comenzar con dosis baja y evaluar tolerancia",
          "Evitar después de las 14–15h (afecta sueño profundo)",
          "El ciclo de cafeína (2 semanas sí / 1 semana no) mantiene la sensibilidad"
        ],
        refs: [
          { text: "Grgic et al. (2020) — IOC consensus: caffeine and exercise performance", url: "https://pubmed.ncbi.nlm.nih.gov/31982728/" }
        ]
      };
    }
  },
  bcaa: {
    name: "BCAA",
    icon: "💪",
    category: "Recuperación",
    url: "https://suplenet.com/suplementos-deportivos/aminoacidos-y-bcaa/",
    color: "#EC4899",
    description: "Aminoácidos de cadena ramificada: leucina, isoleucina y valina. Reducen fatiga y catabolismo.",
    calculate(weight, gender, goal) {
      const dose = goal === "muscle" ? 10 : goal === "endurance" ? 8 : 6;
      return {
        primary: { value: dose, unit: "g por toma", label: "Dosis por ingesta" },
        secondary: { value: "2:1:1", unit: "(Leu:Iso:Val)", label: "Ratio recomendado" },
        timing: "Durante o después del entrenamiento",
        notes: [
          "La leucina es el aminoácido clave para síntesis proteica",
          "Con dieta alta en proteína completa, los BCAA tienen menor impacto",
          "Más útiles en entrenamientos en ayunas o dietas hipocalóricas",
          "Pueden reducir el dolor muscular tardío (DOMS)"
        ],
        refs: [
          { text: "Wolfe (2017) — Branched-chain amino acids and muscle protein synthesis", url: "https://pubmed.ncbi.nlm.nih.gov/28852372/" }
        ]
      };
    }
  }
};
