# PROMPT DESIGN - Habitat Confort Service

## 📋 INFORMATIONS GÉNÉRALES DU SITE

**Nom du site :** Habitat Confort Service  
**Slogan :** "Ingénierie & Réalisation de Travaux Tous Corps d'État"  
**Tagline :** "L'exigence technique au service de la rénovation globale. Nous pilotons vos projets de la conception à la livraison clé en main."

**Template de base :** TheProperty (BootstrapMade)  
**Framework :** Bootstrap 5.3.7  
**Version :** Aug 05 2025

---

## 🎨 SYSTÈME DE COULEURS

### Couleurs Globales (Variables CSS)

```css
--background-color: #ffffff
--default-color: #323b3b
--heading-color: #163535
--accent-color: #2c7a7b
--surface-color: #ffffff
--contrast-color: #ffffff
```

### Couleurs Navigation

```css
--nav-color: #323b3b
--nav-hover-color: #2c7a7b
--nav-mobile-background-color: #ffffff
--nav-dropdown-background-color: #ffffff
--nav-dropdown-color: #323b3b
--nav-dropdown-hover-color: #2c7a7b
```

### Presets de Couleurs

**Light Background :**
- Background: `#eaf9f9`
- Surface: `#ffffff`

**Dark Background :**
- Background: `#081b12`
- Default: `#ffffff`
- Heading: `#ffffff`
- Surface: `#1f3028`

**Accent Background :**
- Background: `#077f46`
- Default: `#ffffff`
- Heading: `#ffffff`
- Accent: `#ffffff`
- Surface: `#2a8f5f`

### Utilisation des Couleurs

- **Accent (#2c7a7b)** : Boutons, liens, éléments interactifs, icônes, bordures actives
- **Heading (#163535)** : Titres H1-H6, éléments importants
- **Default (#323b3b)** : Texte principal, contenu
- **Surface (#ffffff)** : Cartes, boîtes, éléments en relief
- **Background (#ffffff)** : Fond général du site

---

## 🔤 TYPOGRAPHIE

### Polices

**Police par défaut (Corps de texte) :**
- `Roboto` (Google Fonts)
- Fallback: system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", "Liberation Sans", sans-serif
- Poids disponibles: 100, 300, 400, 500, 700, 900 (normal & italic)

**Police des titres :**
- `Raleway` (Google Fonts)
- Poids disponibles: 100-900 (normal & italic)

**Police de navigation :**
- `Montserrat` (Google Fonts)
- Poids disponibles: 100-900 (normal & italic)

### Hiérarchie Typographique

**H1 :**
- Taille: `3.5rem` (desktop) / `2.5rem` (mobile)
- Poids: `700`
- Police: Raleway
- Couleur: `--heading-color` (#163535)
- Line-height: `1.2`

**H2 :**
- Taille: `32px`
- Poids: `700`
- Police: Raleway
- Couleur: `--heading-color`
- Margin-bottom: `20px`
- Padding-bottom: `20px`

**H3 :**
- Taille: `22px` (cartes) / `20px` (sections)
- Poids: `700`
- Police: Raleway
- Couleur: `--heading-color`

**H4-H6 :**
- Poids: `700`
- Police: Raleway
- Couleur: `--heading-color`

**Paragraphe :**
- Taille: `15px` / `1.1rem`
- Poids: `400`
- Police: Roboto
- Couleur: `--default-color` ou `color-mix(in srgb, var(--default-color), transparent 20-25%)`
- Line-height: `1.6-1.7`

---

## 📐 ESPACEMENTS & DIMENSIONS

### Espacements Standards

- **Sections :** `padding: 60px 0` (desktop) / `80px 0` (sections importantes)
- **Containers :** Bootstrap grid system (max-width: 1320px)
- **Gaps (grilles) :** `g-4` (16px) / `g-5` (20px)
- **Marges cartes :** `margin-bottom: 20-30px`

### Border Radius

- **Cartes :** `20px` / `border-radius: 20px`
- **Boutons :** `50px` (pill) / `8px` (standard) / `15px` (sections)
- **Images :** `24px` / `15px`
- **Icônes circulaires :** `50%` (cercle parfait)

### Ombres (Box Shadow)

- **Cartes légères :** `0 5px 20px color-mix(in srgb, var(--default-color), transparent 95%)`
- **Cartes hover :** `0 10px 30px color-mix(in srgb, var(--accent-color), transparent 85%)`
- **Hero search form :** `0 20px 40px color-mix(in srgb, var(--default-color), transparent 90%)`
- **Images :** `0 30px 60px rgba(0, 0, 0, 0.15)`

---

## 🧩 COMPOSANTS PRINCIPAUX

### Header / Navigation

**Structure :**
- Position: `fixed-top`
- Background: `var(--surface-color)` (#ffffff)
- Padding: Variable selon breakpoint
- Z-index: Élevé pour rester au-dessus

**Logo :**
- Police: Raleway
- Taille: `28px`
- Poids: `700`
- Couleur: `--heading-color`

**Menu Navigation :**
- Police: Montserrat
- Taille: `14-16px`
- Couleur par défaut: `--nav-color` (#323b3b)
- Couleur hover/active: `--nav-hover-color` (#2c7a7b)
- Dropdown: Fond blanc, bordure subtile

**Bouton CTA Header :**
- Classe: `.btn-getstarted`
- Style: Bouton accent avec border-radius 50px
- Background: `var(--accent-color)`
- Couleur texte: `var(--contrast-color)`

### Hero Section

**Structure :**
- Background: Gradient `linear-gradient(135deg, color-mix(in srgb, var(--accent-color), transparent 95%) 0%, color-mix(in srgb, var(--background-color), transparent 5%) 100%)`
- Padding: `140px 0 60px` (desktop) / `100px 0 60px` (tablet)
- Min-height: `100vh`
- Display: `flex`, `align-items: center`

**Hero Badge :**
- Background: `var(--accent-color)` (#2c7a7b)
- Couleur texte: `var(--contrast-color)` (#ffffff)
- Padding: `8px 16px`
- Border-radius: `25px`
- Taille police: `14px`
- Poids: `600`

**Hero Stats (Chiffres clés) :**
- 4 colonnes (desktop) / 2x2 (tablet) / 1 colonne (mobile)
- Background: Transparent ou léger
- Border-radius: `15px`
- Padding: Variable

### Cartes de Services (Service Cards)

**Classe principale :** `.service-card`

**Structure :**
- Background: `var(--surface-color)` (#ffffff)
- Border-radius: `20px`
- Padding: `40px 24px 32px`
- Border: `1px solid color-mix(in srgb, var(--default-color), transparent 92%)`
- Box-shadow: Légère
- Transition: `all 0.4s ease`
- Height: `100%` (pour égaliser les hauteurs)

**Hover Effect :**
- Transform: `translateY(-10px)`
- Box-shadow: Renforcée
- Border-color: `var(--accent-color)`

**Service Icon :**
- Taille: `70px x 70px`
- Background: `color-mix(in srgb, var(--accent-color), transparent 88%)`
- Border-radius: `50%`
- Icône: `32px`, couleur `var(--accent-color)`
- Transition: `all 0.5s ease`

**Service Content :**
- H3: `20px`, `700`, margin-bottom `16px`
- Paragraphe: `15px`, couleur atténuée, line-height `1.6`

### Cartes Manifeste Zéro Stress

**Classe :** `.manifeste-card`

**Caractéristiques :**
- Background: `var(--surface-color)`
- Border-radius: `20px`
- Padding: `40px 30px`
- Border: `1px solid color-mix(in srgb, var(--default-color), transparent 92%)`
- Box-shadow: `0 5px 20px color-mix(in srgb, var(--default-color), transparent 95%)`
- Transition: `all 0.3s ease`

**Hover :**
- Transform: `translateY(-5px)`
- Box-shadow: `0 10px 30px color-mix(in srgb, var(--accent-color), transparent 85%)`
- Border-color: `var(--accent-color)`

**Icon :**
- Taille: `80px x 80px`
- Background: `color-mix(in srgb, var(--accent-color), transparent 88%)`
- Border-radius: `50%`
- Icône: `36px`
- Hover: Background devient `var(--accent-color)`, icône devient `var(--contrast-color)`

### Cartes Projets (Portfolio Cards)

**Classe :** `.stack-card`

**Structure :**
- Background: `var(--surface-color)`
- Border-radius: `20px`
- Overflow: `hidden`
- Box-shadow: Légère
- Transition: `all 0.3s ease`

**Media (Images) :**
- Position: `relative`
- Overflow: `hidden`
- Border-radius: `20px 20px 0 0`

**Body :**
- Padding: `24px`
- H5: `18px`, `700`, couleur `--heading-color`
- Location: Icône + texte, couleur atténuée
- Specs: Liste avec icônes check, `12px`
- Price: `20px`, `800`, couleur `--heading-color`

### Before/After Slider

**Container :** `.before-after-container`
**Wrapper :** `.before-after-wrapper`

**Caractéristiques :**
- Position: `relative`
- Overflow: `hidden`
- Border-radius: `20px`
- Height: `300px` (mobile) / `400px` (desktop)

**Images :**
- Position: `absolute`, `inset: 0`
- Object-fit: `cover`
- After image: `clip-path: inset(0 50% 0 0)`

**Slider Handle :**
- Position: `absolute`, `top: 0`, `left: 50%`
- Width: `4px`
- Background: `var(--contrast-color)` (#ffffff)
- Cursor: `grab`
- Z-index: `10`

**Labels :**
- Position: `absolute`
- Background: Semi-transparent
- Padding: `8px 12px`
- Border-radius: `4px`
- Font-size: `14px`, `700`

### Boutons

**Bouton Primaire :**
- Background: `var(--accent-color)` (#2c7a7b)
- Couleur: `var(--contrast-color)` (#ffffff)
- Padding: `12px 30px` / `14px 28px`
- Border-radius: `50px` (pill) / `8px` (standard)
- Font-weight: `600`
- Transition: `all 0.3s ease`
- Hover: Background assombri, transform `scale(1.05)`

**Bouton Secondaire :**
- Background: Transparent ou `color-mix(in srgb, var(--accent-color), transparent 92%)`
- Couleur: `var(--accent-color)`
- Border: `2px solid color-mix(in srgb, var(--accent-color), transparent 40%)`
- Hover: Border devient solide, background léger

**Bouton CTA Section :**
- Background: `var(--contrast-color)` (#ffffff)
- Couleur: `var(--accent-color)` (#2c7a7b)
- Padding: `12px 30px`
- Border-radius: `8px`
- Hover: Background légèrement assombri

### Sections

**Classe standard :** `.section`

**Caractéristiques :**
- Padding: `60px 0` (standard) / `80px 0` (importantes)
- Background: `var(--background-color)`
- Scroll-margin-top: `90px` (desktop) / `66px` (mobile)

**Section Title :**
- Text-align: `center`
- Padding-bottom: `60px`
- H2: `32px`, `700`, margin-bottom `20px`
- Ligne décorative: `160px x 1px`, couleur atténuée, position `absolute bottom`
- Ligne accent: `60px x 3px`, couleur `var(--accent-color)`, position `absolute bottom`

### Encadré DOE

**Classe :** `.doe-encadre .alert`

**Caractéristiques :**
- Background: `color-mix(in srgb, var(--accent-color), transparent 95%)`
- Border-radius: `15px`
- Padding: `30px`
- Border: `none`
- Alert-heading: `24px`, `700`, couleur `--heading-color`

### Cartes Aides

**Classe :** `.aide-card`

**Caractéristiques :**
- Background: `var(--surface-color)`
- Border-radius: `20px`
- Border: `1px solid color-mix(in srgb, var(--default-color), transparent 92%)`
- Box-shadow: Légère
- Height: `100%`
- Hover: Transform `translateY(-5px)`, shadow renforcée

### Témoignages

**Classe :** `.testimonial-card`

**Caractéristiques :**
- Background: `var(--surface-color)`
- Border-radius: `20px`
- Border: `1px solid color-mix(in srgb, var(--default-color), transparent 92%)`
- Box-shadow: Légère
- Height: `100%`
- Hover: Transform `translateY(-5px)`

**Rating :**
- Couleur: `#ffc107` (jaune)
- Font-size: `18px`

**Texte :**
- Font-style: `italic`
- Line-height: `1.7`
- Couleur: Atténuée

### Tableaux

**Classe :** `.tableau-aides .table`

**Caractéristiques :**
- Background: `var(--surface-color)`
- Border-radius: `15px`
- Overflow: `hidden`

**Header :**
- Background: `color-mix(in srgb, var(--accent-color), transparent 95%)`
- Th: `700`, couleur `--heading-color`, padding `20px`

**Body :**
- Td: Padding `20px`
- Border-color: Atténuée
- Hover row: Background léger accent

---

## 📱 RESPONSIVE DESIGN

### Breakpoints Bootstrap

- **XS :** < 576px
- **SM :** ≥ 576px
- **MD :** ≥ 768px
- **LG :** ≥ 992px
- **XL :** ≥ 1200px
- **XXL :** ≥ 1400px

### Adaptations Principales

**Mobile (< 768px) :**
- Hero H1: `2.5rem` (au lieu de 3.5rem)
- Sections padding: `60px 0`
- Cartes: Padding réduit `30px 20px`
- Icônes: `60px x 60px` (au lieu de 80px)
- Navigation: Menu hamburger
- Stats: 2 colonnes ou 1 colonne

**Tablet (768px - 992px) :**
- Hero padding: `100px 0 60px`
- Grilles: 2 colonnes
- Cartes: Padding standard

**Desktop (≥ 992px) :**
- Hero padding: `140px 0 60px`
- Grilles: 3-4 colonnes
- Navigation: Menu horizontal complet

---

## ✨ ANIMATIONS & INTERACTIONS

### AOS (Animate On Scroll)

**Animations utilisées :**
- `fade-up` : Apparition depuis le bas
- `fade-down` : Apparition depuis le haut
- `fade-left` : Apparition depuis la droite
- `fade-right` : Apparition depuis la gauche
- `zoom-in` : Zoom d'entrée
- `flip-left` : Rotation depuis la gauche
- `flip-right` : Rotation depuis la droite

**Délais :**
- `data-aos-delay="100"` : 100ms
- `data-aos-delay="200"` : 200ms
- `data-aos-delay="300"` : 300ms
- `data-aos-delay="400"` : 400ms

**Désactivation mobile :**
- Sur écrans < 768px, délais désactivés (`transition-delay: 0 !important`)

### Transitions CSS

**Durées standards :**
- Rapide: `0.3s`
- Standard: `0.4s`
- Longue: `0.5s`

**Propriétés animées :**
- `all` : Toutes les propriétés
- `transform` : Transformations
- `color` : Couleurs
- `background-color` : Arrière-plans
- `box-shadow` : Ombres

### Effets Hover

**Cartes :**
- Transform: `translateY(-5px)` ou `translateY(-10px)`
- Box-shadow: Renforcée
- Border-color: Devient accent

**Boutons :**
- Transform: `scale(1.05)`
- Background: Assombri ou accent
- Icônes: `translateX(3px)`

**Icônes :**
- Transform: `scale(1.1)` ou rotation
- Background: Devient accent
- Couleur: Devient contrast

---

## 🎯 ICÔNES

### Bibliothèque

**Bootstrap Icons** (bi)

**Icônes principales utilisées :**
- `bi-star-fill` : Étoile pleine
- `bi-calendar-check` : Calendrier
- `bi-person-check` : Personne avec check
- `bi-currency-euro` : Euro
- `bi-shield-check` : Bouclier avec check
- `bi-check-circle` : Cercle avec check
- `bi-geo-alt` : Localisation
- `bi-chevron-down` : Flèche bas (dropdown)
- `bi-list` : Menu hamburger
- `bi-arrows-expand` : Flèches expansion (slider)
- `bi-phone` : Téléphone
- `bi-envelope` : Email
- `bi-clock` : Horloge
- `bi-building` : Bâtiment
- `bi-tools` : Outils
- `bi-lightning` : Électricité
- `bi-droplet` : Eau/Plomberie
- `bi-thermometer` : Température/CVC

---

## 📄 STRUCTURE DES PAGES

### Navigation Principale

1. **Accueil** (`index.html`)
2. **Bureau d'Études intégré** (`bureau-etudes.html`)
3. **Nos Métiers** (Menu déroulant)
   - Structure & Enveloppe (`nos-metiers.html#structure-enveloppe`)
   - Fluides, Énergie & Connectivité (`nos-metiers.html#fluides-energie`)
   - Second Œuvre & Finitions (`nos-metiers.html#second-oeuvre`)
4. **Professionnels** (`professionnels.html`)
5. **Particuliers** (`particuliers.html`)
6. **Accompagnement & Aides** (`accompagnement-aides.html`)
7. **Réalisations** (`index.html#portfolio`)
8. **Contact / Devis** (`contact.html`)

### Structure Standard d'une Page

```html
<!DOCTYPE html>
<html lang="fr">
<head>
  <!-- Meta tags, fonts, vendor CSS, main CSS -->
</head>
<body class="page-class">
  <header id="header" class="header fixed-top">
    <!-- Logo, Navigation, CTA -->
  </header>
  
  <main class="main">
    <!-- Page Title (breadcrumbs) -->
    <div class="page-title">
      <div class="heading">
        <h1>...</h1>
      </div>
      <nav class="breadcrumbs">...</nav>
    </div>
    
    <!-- Sections de contenu -->
    <section id="section-id" class="section">
      <div class="container">
        <!-- Contenu -->
      </div>
    </section>
  </main>
  
  <footer id="footer" class="footer">
    <!-- Footer content -->
  </footer>
  
  <!-- Scripts -->
</body>
</html>
```

---

## 🎨 SECTIONS SPÉCIFIQUES

### Hero Section (Accueil)

**Éléments :**
- Hero badge (badge avec icône)
- H1 principal
- Paragraphe descriptif
- CTA bouton principal
- Stats (4 chiffres clés)
- Images hero (stack d'images)

### Manifeste Zéro Stress

**Structure :**
- Section title (H2 + description)
- 3 colonnes avec cartes manifeste
- Chaque carte: Icône circulaire, H3, paragraphe

### Chiffres Clés (Stats)

**4 Blocs :**
1. "5+ années d'expérience"
2. "300+ projets TCE livrés"
3. "100% garantie décennale"
4. "RGE partenaire énergétique"

**Style :**
- Compteurs animés (PureCounter)
- Texte descriptif en dessous
- Grille responsive

### Portfolio / Réalisations

**Structure :**
- Grille de cartes projets (3 colonnes desktop)
- Chaque carte: Image avant/après (slider), titre, localisation, specs, statut
- Chip "Nouveau" si applicable

### Bureau d'Études

**4 Blocs principaux :**
1. Diagnostic & Audit Énergétique
2. Études Structurelles & Gros Œuvre
3. Études de Fluides & CVC
4. Ingénierie Administrative & Financière

**Encadré DOE :**
- Background accent léger
- Titre + description
- Style alert Bootstrap

### Nos Métiers

**3 Pôles (Accordions) :**
1. PÔLE 1 — STRUCTURE & ENVELOPPE
2. PÔLE 2 — FLUIDES, ÉNERGIE & CONNECTIVITÉ
3. PÔLE 3 — SECOND ŒUVRE & FINITIONS

**Chaque pôle :**
- Accordion Bootstrap
- Liste de services avec icônes
- Mentions DTU

### Particuliers

**Sections :**
- Rénovation globale & extensions
- Performance énergétique
- Design intérieur & bien-être

**Éléments :**
- Slider avant/après
- Témoignages clients
- CTA "Je souhaite une étude gratuite"

### Accompagnement & Aides

**Aides présentées :**
- MaPrimeRénov'
- CEE (Certificats d'Économies d'Énergie)
- Éco-PTZ
- TVA réduite
- Audit énergétique obligatoire

**Éléments UX :**
- Infographie parcours des aides (étapes numérotées)
- Tableau récapitulatif des aides
- CTA "Simuler mes aides avec un conseiller expert"

---

## 🔧 TECHNOLOGIES & BIBLIOTHÈQUES

### Frameworks & Libraries

- **Bootstrap 5.3.7** : Grid system, composants, utilities
- **Bootstrap Icons** : Bibliothèque d'icônes
- **AOS (Animate On Scroll)** : Animations au scroll
- **PureCounter** : Compteurs animés
- **Swiper** : Sliders/carousels
- **GLightbox** : Lightbox pour images
- **Drift Zoom** : Zoom sur images

### JavaScript Custom

- **main.js** : Navigation mobile, preloader, scroll-top, initialisations
- **chatbot.js** : Chatbot interactif
- **simple-drive-loader.js** : Chargement images Google Drive

---

## 📐 GRID SYSTEM

### Bootstrap Grid

**Classes principales :**
- `.container` : Container avec max-width
- `.container-fluid` : Container pleine largeur
- `.row` : Ligne
- `.col-*` : Colonnes

**Breakpoints colonnes :**
- `col-12` : Mobile (toujours)
- `col-md-6` : Tablet (≥ 768px)
- `col-lg-4` : Desktop (≥ 992px)
- `col-xl-3` : Large desktop (≥ 1200px)

**Gaps :**
- `g-4` : 16px (standard)
- `g-5` : 20px (plus d'espace)

---

## 🎯 PRINCIPES DE DESIGN

### Philosophie

1. **Professionnel & sobre** : Design crédible pour secteur BTP
2. **Clarté** : Hiérarchie visuelle claire, contraste suffisant
3. **Cohérence** : Utilisation systématique des variables CSS
4. **Accessibilité** : Contrastes respectés, navigation clavier
5. **Performance** : Images optimisées (.webp), CSS minifié
6. **Responsive** : Mobile-first, adaptation fluide

### Règles de Style

- **Espacements** : Utiliser les classes Bootstrap (g-4, g-5, mb-4, etc.)
- **Couleurs** : Toujours utiliser les variables CSS, jamais de couleurs hardcodées
- **Typographie** : Respecter la hiérarchie H1-H6, utiliser les polices définies
- **Boutons** : Style cohérent, toujours avec transition
- **Cartes** : Toujours avec hover effect, border-radius 20px
- **Icônes** : Bootstrap Icons uniquement, taille cohérente

---

## 📝 NOTES IMPORTANTES

### Images

- Format: `.webp` (optimisé)
- Structure: `assets/img/`
- Dossiers: `real-estate/`, `person/`, `blog/`, `bg/`
- Lazy loading: Recommandé pour performance

### SEO

- Meta descriptions sur toutes les pages
- Keywords pertinents
- Structure H1-H6 respectée
- Alt text sur toutes les images
- Langue: `lang="fr"`

### Accessibilité

- Contrastes WCAG AA minimum
- Navigation clavier
- Labels formulaires
- ARIA labels si nécessaire

---

## 🚀 UTILISATION DE CE PROMPT

Ce document peut être utilisé pour :
1. **Refonte design** : Guide complet des styles existants
2. **Nouvelles pages** : Respecter la cohérence visuelle
3. **Modifications** : Comprendre l'impact des changements
4. **Onboarding** : Formation nouveaux développeurs
5. **Documentation client** : Présentation du système de design

---

**Dernière mise à jour :** 2025  
**Version du template :** TheProperty v1.0  
**Framework :** Bootstrap 5.3.7
