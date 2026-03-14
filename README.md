# Suplenet — Calculadora de Suplementos

Extensión para Chrome que calcula la dosis exacta de suplementos deportivos según tu peso, género y objetivo. Basada en evidencia científica.

Desarrollada por [Suplenet](https://suplenet.com) — la tienda especializada en suplementos importados de EE.UU. en Colombia.

---

## Características

- **8 suplementos** con cálculos personalizados: Creatina, Proteína Whey, Magnesio, Vitamina D3, Zinc, Omega-3, Cafeína y BCAA
- **Personalización real** — las dosis varían según tu peso, género y objetivo (músculo, definición, salud, resistencia)
- **Evidencia científica** — cada suplemento incluye referencia a PubMed o NIH
- **Horario de toma** — cuándo y cómo tomar cada suplemento
- **Sin recopilación de datos** — todo corre localmente en tu navegador

---

## Capturas

![Calculadora de Suplementos — Suplenet](https://suplenet.com/wp-content/uploads/extension-preview.png)

---

## Instalación

### Desde Chrome Web Store
Busca **"Suplenet Calculadora de Suplementos"** en la [Chrome Web Store](https://chromewebstore.google.com).

### Instalación manual (modo desarrollador)
1. Descarga o clona este repositorio
2. Abre Chrome y ve a `chrome://extensions/`
3. Activa el **Modo desarrollador** (esquina superior derecha)
4. Haz clic en **"Cargar descomprimida"**
5. Selecciona la carpeta del repositorio

---

## Suplementos y metodología

| Suplemento | Referencia científica |
|---|---|
| Creatina Monohidratada | [Kreider et al. 2017 — ISSN Position Stand](https://pubmed.ncbi.nlm.nih.gov/28615996/) |
| Proteína Whey | [Morton et al. 2018 — Protein meta-analysis](https://pubmed.ncbi.nlm.nih.gov/27511985/) |
| Magnesio | [NIH — Magnesium Fact Sheet](https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/) |
| Vitamina D3 | [Holick et al. 2011 — Endocrine Society](https://pubmed.ncbi.nlm.nih.gov/21646368/) |
| Zinc | [NIH — Zinc Fact Sheet](https://ods.od.nih.gov/factsheets/Zinc-HealthProfessional/) |
| Omega-3 (EPA+DHA) | [Calder 2020 — Inflammatory Processes](https://pubmed.ncbi.nlm.nih.gov/31717408/) |
| Cafeína | [Grgic et al. 2020 — IOC Consensus](https://pubmed.ncbi.nlm.nih.gov/31982728/) |
| BCAA | [Wolfe 2017 — BCAA and muscle protein](https://pubmed.ncbi.nlm.nih.gov/28852372/) |

---

## Estructura del proyecto

```
suplenet-chrome-extension/
├── manifest.json       # Configuración de la extensión (Manifest V3)
├── popup.html          # Interfaz principal
├── popup.css           # Estilos
├── popup.js            # Lógica de la interfaz
├── supplements.js      # Datos y cálculos de dosis
└── icons/
    ├── icon16.png
    ├── icon48.png
    ├── icon128.png
    └── logo.svg
```

---

## Privacidad

Esta extensión no recopila, transmite ni comparte ningún dato personal. El único permiso requerido es `chrome.storage.local`, utilizado exclusivamente para recordar la última selección del usuario entre sesiones.

---

## Licencia

Todos los derechos reservados © [Suplenet](https://suplenet.com)

---

## Sobre Suplenet

[Suplenet](https://suplenet.com) es la tienda especializada en suplementos deportivos importados de Estados Unidos en Colombia. Trabajamos con marcas como Thorne, Nordic Naturals, NOW Foods, California Gold Nutrition y Sports Research.

- 🌐 [suplenet.com](https://suplenet.com)
- 📦 [Suplementos deportivos](https://suplenet.com/suplementos-deportivos/)
- 💊 [Vitaminas y minerales](https://suplenet.com/vitaminas-y-minerales/)
- 🐟 [Omega y grasas saludables](https://suplenet.com/suplementos-de-salud-y-bienestar/omega-y-grasas-saludables/)
