
/* global Intl */

document.addEventListener("DOMContentLoaded", () => {
    const htmlEl = document.documentElement;

    // --- Controls & Sections ---
    const themeToggle = document.getElementById("themeToggle");
    const langToggle = document.getElementById("langToggle");
    const navTabs = document.querySelectorAll(".nav-tab");
    const tabContents = document.querySelectorAll(".tab-content");
    const normSelect = document.getElementById("normSelect");
    const comparisonToggle = document.getElementById("comparisonToggle");
    const comparisonResults = document.getElementById("comparisonResults");

    // Dalles
    const dallePorteeInput = document.getElementById("dallePortee");
    const dalleTypeSelect = document.getElementById("dalleType");
    const dalleResultValue = document.querySelector("#dalleResult .value");
    const dalleResultUnit = document.querySelector("#dalleResult .unit");
    const dalleFormulaDisplay = document.getElementById("dalleFormula");

    // Poutres
    const poutrePorteeInput = document.getElementById("poutrePortee");
    const poutreMomentInput = document.getElementById("poutreMoment");
    const poutreLargeurInput = document.getElementById("poutreLargeur");
    const poutreTypeSelect = document.getElementById("poutreType");
    const poutreHauteurValue = document.querySelector("#poutreHauteur .value");
    const poutreLargeurValue = document.querySelector("#poutreLargeurResult .value");
    const poutreArmaturesValue = document.querySelector("#poutreArmatures .value");
    const poutreFormulaDisplay = document.getElementById("poutreFormula");

    // Poteaux
    const poteauEtagesInput = document.getElementById("poteauEtages");
    const poteauChargeInput = document.getElementById("poteauCharge");
    const poteauSurfaceInput = document.getElementById("poteauSurface");
    const poteauHauteurInput = document.getElementById("poteauHauteur");
    const poteauChargeTotalValue = document.querySelector("#poteauChargeTotal .value");
    const poteauSectionValue = document.querySelector("#poteauSection .value");
    const poteauDimensionsValue = document.querySelector("#poteauDimensions .value");
    const poteauFormulaDisplay = document.getElementById("poteauFormula");

    // Semelles
    const semelleChargeInput = document.getElementById("semelleCharge");
    const semelleContrainteInput = document.getElementById("semelleContrainte");
    const semellePoteauLargeurInput = document.getElementById("semellePoteauLargeur");
    const semelleLargeurValue = document.querySelector("#semelleLargeur .value");
    const semelleHauteurValue = document.querySelector("#semelleHauteur .value");
    const semelleFormulaDisplay = document.getElementById("semelleFormula");

    // --- Translations ---
    const translations = {
        fr: {
            "document.title": "Pr&eacute;dimensionnement B&eacute;ton Arm&eacute; - Normes Internationales",
            "meta.description": "Outil moderne de pr&eacute;dimensionnement du b&eacute;ton arm&eacute; selon les principales normes internationales.",
            "actions.langToggleLabel": "Changer la langue",
            "actions.themeToggleLabel": "Basculer le th&egrave;me",
            "brand.name": "Beton Pro",
            "brand.tagline": "Calculs rapides &amp; fiables",
            "hero.title": "Pr&eacute;dimensionnement b&eacute;ton arm&eacute; en toute confiance",
            "hero.subtitle": "Anticipez vos sections et armatures selon les normes internationales, avec des recommandations imm&eacute;diates optimis&eacute;es pour les chantiers modernes.",
            "hero.primaryCta": "D&eacute;marrer les calculs",
            "hero.secondaryCta": "Comparer les normes",
            "hero.highlight1": "Normes mondiales actualis&eacute;es",
            "hero.highlight2": "Interface adapt&eacute;e mobile",
            "hero.highlight3": "Rapports clairs et pr&ecirc;ts &agrave; partager",
            "hero.credit": "D&eacute;velopp&eacute; par Issoufou, ing&eacute;nieur en g&eacute;nie civil.",
            "hero.card.badge": "Instantan&eacute;",
            "hero.card.title": "Vos sections en quelques clics",
            "hero.card.text": "S&eacute;lectionnez la norme, renseignez les donn&eacute;es et obtenez des dimensions fiables pour lancer vos dimensionnements d&eacute;taill&eacute;s.",
            "hero.card.metric1Label": "Param&egrave;tres pris en compte",
            "hero.card.metric2Label": "Temps de calcul moyen",
            "tabs.dalles": "Dalles",
            "tabs.poutres": "Poutres",
            "tabs.poteaux": "Poteaux",
            "tabs.semelles": "Semelles",
            "tabs.aria": "Sections de calcul",
            "norm.label": "Norme de calcul",
            "norm.options.bael": "BAEL 91 - France",
            "norm.options.eurocode": "Eurocode 2 - Europe",
            "norm.options.aci": "ACI 318-19 - &Eacute;tats-Unis",
            "norm.options.is": "IS 456:2000 - Inde",
            "norm.options.bs": "BS 8110-1 - Royaume-Uni",
            "norm.options.nbr": "NBR 6118 - Br&eacute;sil",
            "norm.options.csa": "CSA A23.3 - Canada",
            "norm.options.nzs": "NZS 3101 - Nouvelle-Z&eacute;lande",
            "norm.options.gb": "GB 50010 - Chine",
            "norm.options.sia": "SIA 262 - Suisse",
            "dalles.title": "<i class=\"fas fa-layer-group\"></i> Pr&eacute;dimensionnement des Dalles",
            "dalles.description": "Calcul de l&apos;&eacute;paisseur minimale pour limiter les fl&egrave;ches.",
            "dalles.inputs.portee": "Port&eacute;e L (m)",
            "dalles.inputs.type": "Type d&apos;appui",
            "dalles.inputs.typeOptions.continue": "Continue",
            "dalles.inputs.typeOptions.simple": "Simplement appuy&eacute;e",
            "dalles.inputs.typeOptions.encastrement": "Encastrement",
            "dalles.results.main": "R&eacute;sultat",
            "poutres.title": "<i class=\"fas fa-minus\"></i> Pr&eacute;dimensionnement des Poutres",
            "poutres.description": "Estimation de la hauteur et largeur pour r&eacute;sister aux moments.",
            "poutres.inputs.portee": "Port&eacute;e L (m)",
            "poutres.inputs.moment": "Moment max (kNm)",
            "poutres.inputs.largeur": "Largeur initiale (cm)",
            "poutres.inputs.type": "Type de poutre",
            "poutres.inputs.typeOptions.principale": "Principale",
            "poutres.inputs.typeOptions.secondaire": "Secondaire",
            "poutres.inputs.typeOptions.exterieure": "Fa&ccedil;ade / Ext&eacute;rieure",
            "poutres.results.height": "Hauteur requise",
            "poutres.results.width": "Largeur requise",
            "poutres.results.reinf": "Taux d&apos;armatures",
            "poteaux.title": "<i class=\"fas fa-columns\"></i> Pr&eacute;dimensionnement des Poteaux",
            "poteaux.description": "D&eacute;termination de la section minimum selon la charge.",
            "poteaux.inputs.etages": "Nombre d&apos;&eacute;tages repris",
            "poteaux.inputs.charge": "Charge moyenne (kN)",
            "poteaux.inputs.surface": "Surface reprise (m&sup2;)",
            "poteaux.inputs.hauteur": "Hauteur libre (m)",
            "poteaux.results.totalLoad": "Charge totale",
            "poteaux.results.section": "Section requise",
            "poteaux.results.dimensions": "Dimensions",
            "semelles.title": "<i class=\"fas fa-cube\"></i> Pr&eacute;dimensionnement des Semelles",
            "semelles.description": "Dimensionnement selon la contrainte admissible du sol.",
            "semelles.inputs.charge": "Charge de service (kN)",
            "semelles.inputs.contrainte": "Contrainte sol (MPa)",
            "semelles.inputs.largeurPoteau": "Largeur poteau (cm)",
            "semelles.results.width": "Largeur semelle",
            "semelles.results.height": "Hauteur",
            "comparison.button": "Comparer les normes",
            "comparison.headers.norm": "Norme",
            "comparison.headers.result": "R&eacute;sultat",
            "comparison.empty": "Renseignez des donn&eacute;es pour comparer les normes.",
            "footer.copy": "&copy; 2025 Beton Pro - Pr&eacute;dimensionnement selon normes internationales",
            "footer.credit": "<small>&#9888;&#65039; D&eacute;velopp&eacute; par Issoufou, ing&eacute;nieur en g&eacute;nie civil. Le pr&eacute;dimensionnement ne remplace pas le calcul r&eacute;glementaire d&eacute;taill&eacute;.</small>",
            "formulas.dalle": "h = L / {ratio}",
            "formulas.poutre": "h = L / {ratio} + 10 cm, b = 0,4h",
            "formulas.poteau": "Ag = N / ({factor}) &mdash; &Eacute;lancement &asymp; {slenderness}",
            "formulas.semelle": "B = &radic;(N/&sigma;<sub>sol</sub>), h &asymp; (B - b)/2 + 5 cm",
            "general.notApplicable": "N/D"
        },
        en: {
            "document.title": "Reinforced Concrete Sizing - International Codes",
            "meta.description": "Modern preliminary reinforced concrete sizing toolkit aligned with leading international standards.",
            "actions.langToggleLabel": "Switch language",
            "actions.themeToggleLabel": "Toggle theme",
            "brand.name": "Beton Pro",
            "brand.tagline": "Fast &amp; reliable sizing",
            "hero.title": "Concrete preliminary design with confidence",
            "hero.subtitle": "Preview member sizes and reinforcement per international standards with instant, site-ready recommendations.",
            "hero.primaryCta": "Start calculating",
            "hero.secondaryCta": "Compare codes",
            "hero.highlight1": "Global codes kept current",
            "hero.highlight2": "Mobile-first interface",
            "hero.highlight3": "Clear, share-ready outputs",
            "hero.credit": "Developed by Issoufou, civil engineer.",
            "hero.card.badge": "Instant",
            "hero.card.title": "Your sections in a few clicks",
            "hero.card.text": "Pick the code, fill in key data and get reliable dimensions to launch detailed design.",
            "hero.card.metric1Label": "Parameters considered",
            "hero.card.metric2Label": "Average calculation time",
            "tabs.dalles": "Slabs",
            "tabs.poutres": "Beams",
            "tabs.poteaux": "Columns",
            "tabs.semelles": "Footings",
            "tabs.aria": "Design sections",
            "norm.label": "Design code",
            "norm.options.bael": "BAEL 91 - France",
            "norm.options.eurocode": "Eurocode 2 - Europe",
            "norm.options.aci": "ACI 318-19 - USA",
            "norm.options.is": "IS 456:2000 - India",
            "norm.options.bs": "BS 8110-1 - United Kingdom",
            "norm.options.nbr": "NBR 6118 - Brazil",
            "norm.options.csa": "CSA A23.3 - Canada",
            "norm.options.nzs": "NZS 3101 - New Zealand",
            "norm.options.gb": "GB 50010 - China",
            "norm.options.sia": "SIA 262 - Switzerland",
            "dalles.title": "<i class=\"fas fa-layer-group\"></i> Slab Pre-sizing",
            "dalles.description": "Minimum thickness estimate to control deflection.",
            "dalles.inputs.portee": "Span L (m)",
            "dalles.inputs.type": "Support condition",
            "dalles.inputs.typeOptions.continue": "Continuous",
            "dalles.inputs.typeOptions.simple": "Simply supported",
            "dalles.inputs.typeOptions.encastrement": "Fixed ends",
            "dalles.results.main": "Result",
            "poutres.title": "<i class=\"fas fa-minus\"></i> Beam Pre-sizing",
            "poutres.description": "Estimate depth and width to resist bending.",
            "poutres.inputs.portee": "Span L (m)",
            "poutres.inputs.moment": "Design moment (kNm)",
            "poutres.inputs.largeur": "Initial width (cm)",
            "poutres.inputs.type": "Beam type",
            "poutres.inputs.typeOptions.principale": "Primary",
            "poutres.inputs.typeOptions.secondaire": "Secondary",
            "poutres.inputs.typeOptions.exterieure": "Fa&ccedil;ade / Edge",
            "poutres.results.height": "Required depth",
            "poutres.results.width": "Required width",
            "poutres.results.reinf": "Steel ratio",
            "poteaux.title": "<i class=\"fas fa-columns\"></i> Column Pre-sizing",
            "poteaux.description": "Determine minimum section under axial load.",
            "poteaux.inputs.etages": "Supported storeys",
            "poteaux.inputs.charge": "Average load (kN)",
            "poteaux.inputs.surface": "Tributary area (m&sup2;)",
            "poteaux.inputs.hauteur": "Clear height (m)",
            "poteaux.results.totalLoad": "Total load",
            "poteaux.results.section": "Required area",
            "poteaux.results.dimensions": "Recommended size",
            "semelles.title": "<i class=\"fas fa-cube\"></i> Footing Pre-sizing",
            "semelles.description": "Sizing based on allowable soil pressure.",
            "semelles.inputs.charge": "Service load (kN)",
            "semelles.inputs.contrainte": "Soil pressure (MPa)",
            "semelles.inputs.largeurPoteau": "Column width (cm)",
            "semelles.results.width": "Footing width",
            "semelles.results.height": "Depth",
            "comparison.button": "Compare codes",
            "comparison.headers.norm": "Code",
            "comparison.headers.result": "Estimated sizing",
            "comparison.empty": "Enter data to generate a code comparison.",
            "footer.copy": "&copy; 2025 Beton Pro - Pre-sizing across international standards",
            "footer.credit": "<small>&#9888;&#65039; Developed by Issoufou, civil engineer. Preliminary sizing never replaces full code checks.</small>",
            "formulas.dalle": "h = L / {ratio}",
            "formulas.poutre": "h = L / {ratio} + 100 mm, b = 0.4h",
            "formulas.poteau": "Ag = N / ({factor}) &mdash; Slenderness &asymp; {slenderness}",
            "formulas.semelle": "B = &radic;(N/&sigma;<sub>soil</sub>), h &asymp; (B - b)/2 + 5 cm",
            "general.notApplicable": "N/A"
        }
    };

    const dalleRatios = {
        bael: { simple: 25, continue: 30, encastrement: 35 },
        eurocode: { simple: 28, continue: 32, encastrement: 36 },
        aci: { simple: 24, continue: 28, encastrement: 32 },
        is: { simple: 26, continue: 30, encastrement: 34 },
        bs: { simple: 25, continue: 30, encastrement: 30 },
        nbr: { simple: 25, continue: 30, encastrement: 32 },
        csa: { simple: 22, continue: 26, encastrement: 30 },
        nzs: { simple: 24, continue: 30, encastrement: 30 },
        gb: { simple: 25, continue: 30, encastrement: 30 },
        sia: { simple: 25, continue: 30, encastrement: 32 }
    };

    const beamRules = {
        bael: {
            principale: { depthDivider: 12.5, widthDivider: 3, minWidthMm: 200, minDepthMm: 500, reinfMin: 0.8, reinfMax: 2.2 },
            secondaire: { depthDivider: 14, widthDivider: 3, minWidthMm: 200, minDepthMm: 450, reinfMin: 0.7, reinfMax: 2 },
            exterieure: { depthDivider: 12.5, widthDivider: 3.2, minWidthMm: 200, minDepthMm: 500, reinfMin: 0.9, reinfMax: 2.4 }
        },
        eurocode: {
            principale: { depthDivider: 14, widthDivider: 2.5, minWidthMm: 180, minDepthMm: 480, reinfMin: 0.8, reinfMax: 2.0 },
            secondaire: { depthDivider: 16, widthDivider: 2.7, minWidthMm: 180, minDepthMm: 450, reinfMin: 0.7, reinfMax: 2.1 },
            exterieure: { depthDivider: 14, widthDivider: 2.7, minWidthMm: 180, minDepthMm: 480, reinfMin: 0.8, reinfMax: 2.1 }
        },
        aci: {
            principale: { depthDivider: 15, widthDivider: 2.8, minWidthMm: 250, minDepthMm: 520, reinfMin: 1.0, reinfMax: 2.5 },
            secondaire: { depthDivider: 17, widthDivider: 3.0, minWidthMm: 250, minDepthMm: 480, reinfMin: 0.9, reinfMax: 2.3 },
            exterieure: { depthDivider: 13, widthDivider: 3.2, minWidthMm: 250, minDepthMm: 520, reinfMin: 1.1, reinfMax: 2.5 }
        },
        is: {
            principale: { depthDivider: 13, widthDivider: 3, minWidthMm: 200, minDepthMm: 480, reinfMin: 0.8, reinfMax: 2.2 },
            secondaire: { depthDivider: 15, widthDivider: 3.2, minWidthMm: 200, minDepthMm: 450, reinfMin: 0.7, reinfMax: 2.1 },
            exterieure: { depthDivider: 13, widthDivider: 3.2, minWidthMm: 200, minDepthMm: 480, reinfMin: 0.9, reinfMax: 2.3 }
        },
        bs: {
            principale: { depthDivider: 12.5, widthDivider: 3, minWidthMm: 200, minDepthMm: 500, reinfMin: 0.8, reinfMax: 2.1 },
            secondaire: { depthDivider: 14, widthDivider: 3.1, minWidthMm: 200, minDepthMm: 460, reinfMin: 0.8, reinfMax: 2.1 },
            exterieure: { depthDivider: 12.5, widthDivider: 3.2, minWidthMm: 200, minDepthMm: 480, reinfMin: 0.9, reinfMax: 2.2 }
        },
        nbr: {
            principale: { depthDivider: 13, widthDivider: 2.6, minWidthMm: 200, minDepthMm: 480, reinfMin: 0.8, reinfMax: 2.1 },
            secondaire: { depthDivider: 15, widthDivider: 2.8, minWidthMm: 200, minDepthMm: 450, reinfMin: 0.7, reinfMax: 2.0 },
            exterieure: { depthDivider: 13, widthDivider: 2.8, minWidthMm: 200, minDepthMm: 480, reinfMin: 0.9, reinfMax: 2.2 }
        },
        csa: {
            principale: { depthDivider: 15, widthDivider: 2.6, minWidthMm: 250, minDepthMm: 520, reinfMin: 0.9, reinfMax: 2.4 },
            secondaire: { depthDivider: 17, widthDivider: 2.8, minWidthMm: 250, minDepthMm: 480, reinfMin: 0.8, reinfMax: 2.2 },
            exterieure: { depthDivider: 15, widthDivider: 3.0, minWidthMm: 250, minDepthMm: 520, reinfMin: 1.0, reinfMax: 2.4 }
        },
        nzs: {
            principale: { depthDivider: 14, widthDivider: 2.8, minWidthMm: 230, minDepthMm: 500, reinfMin: 0.9, reinfMax: 2.3 },
            secondaire: { depthDivider: 16, widthDivider: 3.0, minWidthMm: 230, minDepthMm: 460, reinfMin: 0.8, reinfMax: 2.1 },
            exterieure: { depthDivider: 14, widthDivider: 3.0, minWidthMm: 230, minDepthMm: 500, reinfMin: 0.9, reinfMax: 2.3 }
        },
        gb: {
            principale: { depthDivider: 13, widthDivider: 3, minWidthMm: 210, minDepthMm: 500, reinfMin: 0.8, reinfMax: 2.2 },
            secondaire: { depthDivider: 15, widthDivider: 3.2, minWidthMm: 210, minDepthMm: 460, reinfMin: 0.8, reinfMax: 2.1 },
            exterieure: { depthDivider: 13, widthDivider: 3.2, minWidthMm: 210, minDepthMm: 500, reinfMin: 0.9, reinfMax: 2.3 }
        },
        sia: {
            principale: { depthDivider: 14, widthDivider: 3, minWidthMm: 220, minDepthMm: 500, reinfMin: 0.8, reinfMax: 2.2 },
            secondaire: { depthDivider: 15, widthDivider: 3.2, minWidthMm: 220, minDepthMm: 460, reinfMin: 0.7, reinfMax: 2.1 },
            exterieure: { depthDivider: 14, widthDivider: 3.1, minWidthMm: 220, minDepthMm: 500, reinfMin: 0.9, reinfMax: 2.3 }
        }
    };

    const columnFactors = {
        bael: { factor: 0.10 },
        eurocode: { factor: 0.09 },
        aci: { factor: 0.075 },
        is: { factor: 0.085 },
        bs: { factor: 0.095 },
        nbr: { factor: 0.09 },
        csa: { factor: 0.082 },
        nzs: { factor: 0.088 },
        gb: { factor: 0.09 },
        sia: { factor: 0.087 },
        default: { factor: 0.09 }
    };

    const allNorms = Object.keys(dalleRatios);

    let currentLanguage = localStorage.getItem("bp-lang") || "fr";
    if (!translations[currentLanguage]) {
        currentLanguage = "fr";
    }

    let currentTheme = localStorage.getItem("bp-theme");
    if (!currentTheme) {
        currentTheme = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }

    setTheme(currentTheme);

    function setTheme(theme) {
        currentTheme = theme === "dark" ? "dark" : "light";
        htmlEl.setAttribute("data-theme", currentTheme);
        localStorage.setItem("bp-theme", currentTheme);
        updateThemeIcon();
    }

    function updateThemeIcon() {
        if (!themeToggle) return;
        themeToggle.innerHTML = currentTheme === "dark" ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    }

    function updateLangToggleUI() {
        if (!langToggle) return;
        langToggle.textContent = currentLanguage.toUpperCase();
        langToggle.classList.add("active");
    }

    function applyTranslations() {
        const lang = currentLanguage;
        htmlEl.setAttribute("lang", lang === "fr" ? "fr" : "en");

        document.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.getAttribute("data-i18n");
            const value = translations[lang][key];
            if (typeof value !== "undefined") {
                el.innerHTML = value;
            }
        });

        document.querySelectorAll("[data-i18n-aria-label]").forEach(el => {
            const key = el.getAttribute("data-i18n-aria-label");
            const value = translations[lang][key];
            if (typeof value !== "undefined") {
                el.setAttribute("aria-label", value.replace(/<[^>]+>/g, ""));
            }
        });

        document.querySelectorAll("[data-i18n-meta]").forEach(el => {
            const key = el.getAttribute("data-i18n-meta");
            const value = translations[lang][key];
            if (typeof value !== "undefined") {
                el.setAttribute("content", value.replace(/<[^>]+>/g, ""));
            }
        });

        const titleEl = document.querySelector("title[data-i18n]");
        if (titleEl) {
            const key = titleEl.getAttribute("data-i18n");
            const value = translations[lang][key];
            if (typeof value !== "undefined") {
                titleEl.innerHTML = value;
            }
        }

        updateLangToggleUI();
    }

    function formatNumber(value, decimals = 0) {
        if (!Number.isFinite(value)) {
            return translations[currentLanguage]["general.notApplicable"] || "--";
        }
        const locale = currentLanguage === "fr" ? "fr-FR" : "en-US";
        return new Intl.NumberFormat(locale, {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        }).format(value);
    }
    function calculateDalle() {
        if (!dallePorteeInput || !dalleTypeSelect || !normSelect) return;
        const span = parseFloat(dallePorteeInput.value);
        const support = dalleTypeSelect.value;
        const norm = normSelect.value;
        const ratios = dalleRatios[norm] || dalleRatios.bael;
        const divisor = ratios[support] || ratios.continue;

        if (Number.isFinite(span) && span > 0) {
            const thicknessMm = Math.max(80, Math.round((span * 1000) / divisor));
            dalleResultValue.textContent = formatNumber(thicknessMm, 0);
            dalleResultUnit.textContent = "mm";
            dalleFormulaDisplay.innerHTML = translations[currentLanguage]["formulas.dalle"].replace("{ratio}", divisor);
        } else {
            dalleResultValue.textContent = translations[currentLanguage]["general.notApplicable"] || "--";
            dalleFormulaDisplay.innerHTML = translations[currentLanguage]["formulas.dalle"].replace("{ratio}", "-");
        }
    }

    function calculatePoutre() {
        if (!poutrePorteeInput || !poutreMomentInput || !poutreLargeurInput || !poutreTypeSelect) return;
        const span = parseFloat(poutrePorteeInput.value);
        const moment = parseFloat(poutreMomentInput.value);
        const largeurInit = parseFloat(poutreLargeurInput.value) * 10;
        const type = poutreTypeSelect.value;
        const norm = normSelect.value;
        const rulesByNorm = beamRules[norm] || beamRules.bael;
        const rule = rulesByNorm[type] || rulesByNorm.principale;

        if (Number.isFinite(span) && span > 0) {
            const baseDepthMm = (span * 1000) / rule.depthDivider;
            const depthMm = Math.max(Math.round(baseDepthMm / 10) * 10, rule.minDepthMm || 450);
            let widthMm = Math.round((depthMm / rule.widthDivider) / 10) * 10;
            const minWidth = rule.minWidthMm || 200;
            widthMm = Math.max(widthMm, minWidth, largeurInit || minWidth);

            const widthCm = widthMm / 10;
            const depthCm = depthMm / 10;
            const effectiveDepthCm = Math.max(depthCm - 5, depthCm * 0.85);
            let steelRatio = moment && effectiveDepthCm > 0 && widthCm > 0
                ? (moment / (widthCm * effectiveDepthCm * effectiveDepthCm * 0.9)) * 100
                : rule.reinfMin;
            steelRatio = Math.min(rule.reinfMax, Math.max(rule.reinfMin, steelRatio));

            poutreHauteurValue.textContent = formatNumber(depthCm, 0);
            poutreLargeurValue.textContent = formatNumber(widthCm, 0);
            poutreArmaturesValue.textContent = formatNumber(steelRatio, 1);
            poutreFormulaDisplay.innerHTML = translations[currentLanguage]["formulas.poutre"].replace("{ratio}", rule.depthDivider);
        } else {
            const na = translations[currentLanguage]["general.notApplicable"] || "--";
            poutreHauteurValue.textContent = na;
            poutreLargeurValue.textContent = na;
            poutreArmaturesValue.textContent = na;
            poutreFormulaDisplay.innerHTML = translations[currentLanguage]["formulas.poutre"].replace("{ratio}", "-");
        }
    }

    function calculatePoteau() {
        if (!poteauEtagesInput || !poteauChargeInput || !poteauSurfaceInput) return;
        const floors = parseFloat(poteauEtagesInput.value);
        const averageLoad = parseFloat(poteauChargeInput.value);
        const tributary = parseFloat(poteauSurfaceInput.value);
        const clearHeight = parseFloat(poteauHauteurInput.value);
        const norm = normSelect.value;
        const settings = columnFactors[norm] || columnFactors.default;
        const factor = settings.factor;

        if (Number.isFinite(floors) && Number.isFinite(averageLoad) && Number.isFinite(tributary)) {
            const totalLoad = floors * averageLoad * Math.max(tributary, 1);
            const ag = totalLoad / factor;
            const sideCm = Math.max(30, Math.round(Math.sqrt(ag) / 5) * 5);
            const slenderness = Number.isFinite(clearHeight) && clearHeight > 0
                ? (clearHeight * 100) / sideCm
                : NaN;

            poteauChargeTotalValue.textContent = formatNumber(totalLoad, 0);
            poteauSectionValue.textContent = formatNumber(Math.round(ag), 0);
            poteauDimensionsValue.innerHTML = `${formatNumber(sideCm, 0)} &times; ${formatNumber(sideCm, 0)}`;

            const lambdaText = Number.isFinite(slenderness)
                ? formatNumber(slenderness, 1)
                : translations[currentLanguage]["general.notApplicable"] || "--";

            poteauFormulaDisplay.innerHTML = translations[currentLanguage]["formulas.poteau"].replace("{factor}", factor.toFixed(3)).replace("{slenderness}", lambdaText);
        } else {
            const na = translations[currentLanguage]["general.notApplicable"] || "--";
            poteauChargeTotalValue.textContent = na;
            poteauSectionValue.textContent = na;
            poteauDimensionsValue.innerHTML = na;
            poteauFormulaDisplay.innerHTML = translations[currentLanguage]["formulas.poteau"].replace("{factor}", "-").replace("{slenderness}", na);
        }
    }

    function calculateSemelle() {
        if (!semelleChargeInput || !semelleContrainteInput || !semellePoteauLargeurInput) return;
        const load = parseFloat(semelleChargeInput.value);
        const soilStress = parseFloat(semelleContrainteInput.value);
        const columnWidthCm = parseFloat(semellePoteauLargeurInput.value);

        if (Number.isFinite(load) && load > 0 && Number.isFinite(soilStress) && soilStress > 0) {
            const areaM2 = load / (soilStress * 1000);
            const widthM = Math.sqrt(areaM2);
            const footingWidthMeters = Math.max(1.0, widthM);
            const footingDepthCm = Math.max(30, Math.round(((footingWidthMeters * 100 - (columnWidthCm || 40)) / 2 + 5) / 5) * 5);

            semelleLargeurValue.textContent = formatNumber(footingWidthMeters, 2);
            semelleHauteurValue.textContent = formatNumber(footingDepthCm, 0);
            semelleFormulaDisplay.innerHTML = translations[currentLanguage]["formulas.semelle"];
        } else {
            const na = translations[currentLanguage]["general.notApplicable"] || "--";
            semelleLargeurValue.textContent = na;
            semelleHauteurValue.textContent = na;
            semelleFormulaDisplay.innerHTML = translations[currentLanguage]["formulas.semelle"];
        }
    }

    function calculateAll() {
        calculateDalle();
        calculatePoutre();
        calculatePoteau();
        calculateSemelle();
    }

    function getActiveTab() {
        const activeButton = document.querySelector(".nav-tab.active");
        return activeButton ? activeButton.getAttribute("data-tab") : "dalles";
    }

    function generateComparisonTable() {
        const activeTab = getActiveTab();
        const headerNorm = translations[currentLanguage]["comparison.headers.norm"];
        const headerResult = translations[currentLanguage]["comparison.headers.result"];
        let tableHTML = `<table class="comparison-table"><thead><tr><th>${headerNorm}</th><th>${headerResult}</th></tr></thead><tbody>`;
        let hasData = false;

        const span = parseFloat(dallePorteeInput.value);
        const support = dalleTypeSelect.value;
        const spanBeam = parseFloat(poutrePorteeInput.value);
        const beamType = poutreTypeSelect.value;
        const beamMoment = parseFloat(poutreMomentInput.value);
        const beamWidthInit = parseFloat(poutreLargeurInput.value) * 10;
        const floors = parseFloat(poteauEtagesInput.value);
        const averageLoad = parseFloat(poteauChargeInput.value);
        const tributary = parseFloat(poteauSurfaceInput.value);
        const clearHeight = parseFloat(poteauHauteurInput.value);
        const load = parseFloat(semelleChargeInput.value);
        const soilStress = parseFloat(semelleContrainteInput.value);
        const columnWidthCm = parseFloat(semellePoteauLargeurInput.value);

        switch (activeTab) {
            case "dalles":
                if (Number.isFinite(span) && span > 0) {
                    allNorms.forEach(code => {
                        const ratios = dalleRatios[code];
                        const divisor = ratios[support] || ratios.continue;
                        const thickness = Math.round((span * 1000) / divisor);
                        tableHTML += `<tr><td>${code.toUpperCase()}</td><td>h = L/${divisor} &rarr; ${formatNumber(thickness, 0)} mm</td></tr>`;
                    });
                    hasData = true;
                }
                break;
            case "poutres":
                if (Number.isFinite(spanBeam) && spanBeam > 0) {
                    allNorms.forEach(code => {
                        const rules = beamRules[code] || beamRules.bael;
                        const rule = rules[beamType] || rules.principale;
                        const baseDepthMm = (spanBeam * 1000) / rule.depthDivider;
                        const depthMm = Math.max(Math.round(baseDepthMm / 10) * 10, rule.minDepthMm || 450);
                        let widthMm = Math.round((depthMm / rule.widthDivider) / 10) * 10;
                        widthMm = Math.max(widthMm, rule.minWidthMm || 200, beamWidthInit || 0);
                        const widthCm = widthMm / 10;
                        const depthCm = depthMm / 10;
                        let steelRatio = beamMoment && depthCm > 0 && widthCm > 0
                            ? (beamMoment / (widthCm * depthCm * depthCm * 0.9)) * 100
                            : rule.reinfMin;
                        steelRatio = Math.min(rule.reinfMax, Math.max(rule.reinfMin, steelRatio));
                        tableHTML += `<tr><td>${code.toUpperCase()}</td><td>${formatNumber(depthCm, 0)} cm &times; ${formatNumber(widthCm, 0)} cm &mdash; &rho; ${formatNumber(steelRatio, 1)}%</td></tr>`;
                    });
                    hasData = true;
                }
                break;
            case "poteaux":
                if (Number.isFinite(floors) && Number.isFinite(averageLoad) && Number.isFinite(tributary)) {
                    allNorms.forEach(code => {
                        const cfg = columnFactors[code] || columnFactors.default;
                        const total = floors * averageLoad * Math.max(tributary, 1);
                        const ag = total / cfg.factor;
                        const sideCm = Math.max(30, Math.round(Math.sqrt(ag) / 5) * 5);
                        const slenderness = Number.isFinite(clearHeight) && clearHeight > 0
                            ? formatNumber((clearHeight * 100) / sideCm, 1)
                            : translations[currentLanguage]["general.notApplicable"] || "--";
                        tableHTML += `<tr><td>${code.toUpperCase()}</td><td>${formatNumber(Math.round(ag), 0)} cm&sup2; &rarr; ${formatNumber(sideCm, 0)} cm &times; ${formatNumber(sideCm, 0)} cm (&#955; ${slenderness})</td></tr>`;
                    });
                    hasData = true;
                }
                break;
            case "semelles":
                if (Number.isFinite(load) && load > 0 && Number.isFinite(soilStress) && soilStress > 0) {
                    allNorms.forEach(code => {
                        const areaM2 = load / (soilStress * 1000);
                        const widthM = Math.sqrt(areaM2);
                        const widthDisplay = Math.max(widthM, 1.0);
                        const depthCm = Math.max(30, Math.round(((widthDisplay * 100 - (columnWidthCm || 40)) / 2 + 5) / 5) * 5);
                        tableHTML += `<tr><td>${code.toUpperCase()}</td><td>B ${formatNumber(widthDisplay, 2)} m &mdash; h ${formatNumber(depthCm, 0)} cm</td></tr>`;
                    });
                    hasData = true;
                }
                break;
            default:
                break;
        }

        if (!hasData) {
            tableHTML += `<tr><td colspan="2">${translations[currentLanguage]["comparison.empty"]}</td></tr>`;
        }

        tableHTML += "</tbody></table>";
        comparisonResults.innerHTML = tableHTML;
    }

    function setLanguage(lang) {
        if (!translations[lang]) return;
        currentLanguage = lang;
        localStorage.setItem("bp-lang", lang);
        applyTranslations();
        calculateAll();
        if (comparisonResults.classList.contains("show")) {
            generateComparisonTable();
        }
    }
    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            setTheme(currentTheme === "dark" ? "light" : "dark");
        });
    }

    if (langToggle) {
        langToggle.addEventListener("click", () => {
            setLanguage(currentLanguage === "fr" ? "en" : "fr");
        });
    }

    navTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            navTabs.forEach(btn => btn.classList.remove("active"));
            tab.classList.add("active");

            const targetTab = tab.getAttribute("data-tab");
            tabContents.forEach(section => {
                if (section.id === targetTab) {
                    section.classList.add("active");
                } else {
                    section.classList.remove("active");
                }
            });

            comparisonResults.classList.remove("show");
            comparisonResults.innerHTML = "";
        });
    });

    if (comparisonToggle && comparisonResults) {
        comparisonToggle.addEventListener("click", () => {
            if (comparisonResults.classList.contains("show")) {
                comparisonResults.classList.remove("show");
                comparisonResults.innerHTML = "";
            } else {
                generateComparisonTable();
                comparisonResults.classList.add("show");
            }
        });
    }

    document.querySelectorAll("input, select").forEach(el => {
        const handler = () => {
            calculateAll();
            if (comparisonResults.classList.contains("show")) {
                generateComparisonTable();
            }
        };
        el.addEventListener("input", handler);
        el.addEventListener("change", handler);
    });

    applyTranslations();
    calculateAll();
    updateThemeIcon();
});
