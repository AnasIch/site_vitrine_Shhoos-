# Design.md — Heenzy | Sneaker E-Commerce Website

> Document de référence design pour coder le site. À utiliser comme base pour générer les composants (Next.js + Tailwind CSS recommandé).

---

## 1. Concept & Ambiance

- **Nom du projet / marque** : Heenzy
- **Univers** : Sneaker culture, streetwear, urbain, énergique
- **Ton** : Bold, moderne, contrasté (noir / blanc / jaune fluo)
- **Tagline principale** : "Reimagined Comfort"
- **Slogan secondaire** : "Not Just Shoes. A Lifestyle."

---

## 2. Palette de couleurs

| Rôle | Couleur | Hex |
|---|---|---|
| Fond clair (sections produit) | Blanc cassé | `#FFFFFF` / `#F7F7F5` |
| Fond sombre (hero) | Noir profond | `#0D0D0D` |
| Accent principal (CTA, highlights) | Jaune fluo | `#E8FF3D` / `#F2FF00` |
| Texte principal | Noir | `#111111` |
| Texte secondaire / description | Gris | `#8A8A8A` |
| Bordures / séparateurs | Gris clair | `#E5E5E5` |

**Règle d'usage** : le jaune est utilisé **uniquement** comme accent (CTA "Add to Cart", badges promo, boutons "Shop the Drop", tags "Live the Style"). Jamais en fond principal sauf sections bannières spécifiques.

---

## 3. Typographie

- **Titres (Headlines)** : Police sans-serif condensée, très bold, majuscules (ex: `Anton`, `Archivo Black`, `Bebas Neue`)
  - Taille desktop : 48–96px
  - Letter-spacing serré, line-height ~0.9
- **Corps de texte / descriptions** : Sans-serif standard, léger (ex: `Inter`, `Helvetica Neue`)
  - Taille : 13–15px, gris `#8A8A8A`
- **Texte vertical (rotate -90deg)** : utilisé pour labels de section ("Not Just Shoes A Lifestyle", "Every Pair Tells A Story") — effet éditorial/magazine

```css
--font-display: "Anton", "Archivo Black", sans-serif;
--font-body: "Inter", sans-serif;
```

---

## 4. Structure générale des sections (ordre du scroll)

1. **Navbar**
2. **Hero Section** — grande sneaker + modèle, fond sombre
3. **Lifestyle Section** — mosaïque de photos lifestyle + texte vertical
4. **Product Grid** — grille de sneakers avec prix + filtres latéraux (catégories)
5. **Product Detail / Featured Product** — vue produit avec couleurs, tailles, galerie
6. **Collection Banner** — grand visuel type poster ("ELEVATE — Omni 9")
7. **Brand Story Banner** — bloc jaune/noir avec logo typographique géant ("Heenzy")
8. **Testimonials** — avis clients en cartes
9. **Footer / CTA final**

---

## 5. Détail des composants par section

### 5.1 Navbar
- Logo à gauche
- Menu horizontal : `Homepage / Sneakers / Images / About`
- Bouton CTA à droite (contour noir, texte "3 Items")
- Fond blanc/transparent sur hero sombre

### 5.2 Hero Section
- Fond noir `#0D0D0D`
- Titre géant en 2 lignes : `REIMAGINED` (blanc) / `COMFORT` (jaune)
- Sous-texte descriptif à droite (petit, gris clair)
- Badge promo : `Flash Drop 25%` en haut à droite
- Image produit géante (sneaker en gros plan) + modèle en arrière-plan
- Icônes réseaux sociaux en bas à gauche
- Bouton "play/info" flottant en bas à droite de l'image

### 5.3 Lifestyle Mosaic Section
- Fond blanc
- Grille asymétrique de 4-5 photos (portrait/paysage mixés)
- Colonne de texte vertical à droite : titre + description + bouton pill jaune ("Live the Style")
- Répété une seconde fois avec variante ("Your Everyday Style Upgrade")

### 5.4 Product Grid
- Layout 2 colonnes de cards (grille 2x3)
- Chaque card :
  - Image produit (fond blanc, vue de profil)
  - Nom du modèle (petit, en bas)
  - Prix (bold, à droite)
  - Bouton "Add To Cart" (bande verticale, fond blanc/jaune si en promo)
  - Badge point rouge = nouveauté
- Colonne latérale : titre de catégorie en vertical ("Nike Air") + image bannière

### 5.5 Product Detail
- Colonne gauche : prix stock + galerie miniatures verticales + sélecteurs (Color / Size / Size Chart)
- Centre : titre vertical éditorial ("Every Pair Tells A Story Here's Theirs") + note (4.5/5) + avatars clients
- Droite : bloc témoignages textuels empilés

### 5.6 Collection Banner (poster style)
- Fond couleur unie (ex: bleu `#7FA6A3` ou teinte de saison)
- Titre vertical géant en blanc ("ELEVATE")
- Nom du modèle en haut ("Omni 9")
- Photo plein cadre du produit/modèle en action (angle dynamique)
- Paragraphe descriptif discret sous le titre

### 5.7 Brand Story Banner
- Split screen : fond noir à gauche / fond jaune à droite
- Typographie géante du logo en diagonale ("Heenzy")
- Labels latéraux verticaux : `Brand` / `The Vibe`
- Texte descriptif court sur fond jaune
- CTA pill ("Step Into Your Best Style")
- Miniature photo produit incrustée

### 5.8 Footer
- CTA final + liens + réseaux sociaux + newsletter (à définir selon standard e-commerce)

---

## 6. Composants réutilisables (UI kit)

| Composant | Style |
|---|---|
| Bouton pill CTA | Fond jaune, texte noir bold, coins arrondis full, petite flèche |
| Badge "Nouveauté" | Point rouge plein, 8px |
| Bouton "Add To Cart" | Bande verticale texte tourné, fond blanc / jaune si promo |
| Tag catégorie (sidebar) | Pill contour noir fin, texte petit, actif = fond jaune |
| Card produit | Fond blanc, ombre légère, padding généreux |
| Texte vertical éditorial | `writing-mode: vertical-rl`, bold, uppercase |

---

## 7. Grille & Espacements

- Container max-width : `1280px`
- Grid produit : `grid-cols-2` (mobile) → `grid-cols-3` (desktop)
- Spacing rythmique en multiples de 8px (8/16/24/32/48/64/96)
- Sections full-bleed pour les bannières (pas de container)

---

## 8. Stack technique recommandée

- **Framework** : Next.js (App Router) + TypeScript
- **Style** : Tailwind CSS
- **Icônes** : lucide-react
- **Images** : `next/image`
- **Animations légères** : Framer Motion (hover cards, apparition au scroll)

```ts
// tailwind.config.ts (extrait)
theme: {
  extend: {
    colors: {
      accent: "#E8FF3D",
      dark: "#0D0D0D",
      muted: "#8A8A8A",
    },
    fontFamily: {
      display: ["Anton", "sans-serif"],
      body: ["Inter", "sans-serif"],
    },
  },
}
```

---

## 9. Prochaines étapes de dev (roadmap)

1. Mettre en place le layout global + navbar + fonts (Anton + Inter)
2. Construire le Hero Section (statique d'abord, image + typo)
3. Construire la grille produits avec données mockées (JSON)
4. Construire les sections mosaïque + bannières (texte vertical)
5. Ajouter interactivité (filtres catégories, add to cart en state local)
6. Responsive mobile (empiler les colonnes, réduire les typos géantes)

---

*Ce fichier sert de brief design pour l'IA de code (Blackbox / Claude Code) — chaque section peut être demandée composant par composant en la référençant (ex: "code moi la Hero Section selon Design.md").*