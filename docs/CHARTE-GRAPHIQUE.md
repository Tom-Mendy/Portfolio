# Charte Graphique — Portfolio Tom Mendy

> **Version** : `1.0` · **Date** : 2 décembre 2026  
> **Portée** : `tom-mendy.com` (accueil FR/EN, études de cas, retours d'expérience, page 404, composants techniques et schémas d'architecture)  
> **Objectif** : Verrouiller une direction artistique distinctive, rigoureuse et reproductible afin que chaque nouvelle page ou section reste parfaitement cohérente au fil du temps.

---

## 1. Direction artistique — « Architecture Suisse & Télémétrie Plateforme »

L'identité visuelle repose sur la synthèse de trois exigences complémentaires :

1. **Précision éditoriale suisse** *(inspiration : `vshslv.com`)* — typographie monumentale à approche serrée, index structurés numérotés (`01 /`, `02 /`, `03 /`, `04 /`), filets structurels `1px`, contrastes francs et discipline spatiale sans surcharge décorative.
2. **Profondeur atmosphérique & matière code** *(inspiration : `axion.com.sa`)* — horizons lumineux à dégradés de profondeur (« Aube Porcelaine » en clair par défaut, « Nuit Obsidienne » en sombre), repères architecturaux discrets (`+`, coordonnées de Bordeaux, horloge locale en temps réel) et textures télémétriques/ASCII très légères dans les zones ouvertes.
3. **Artisanat Design-Engineer** *(inspiration : `robinlopez.fr`)* — en-tête vitré avec barre de progression de lecture, micro-interactions tactiles (balayage de filet d'accent, élévation subtile des boutons, transitions fluides de flèches) et continuité totale entre narration et preuves techniques interactives.

### Principes non négociables
- **Le thème clair est le thème par défaut** (`Clair` / `Sombre` / `Auto`, persisté localement sous CSP stricte `script-src 'self'`).
- **Zéro gimmick coûteux** : aucun canvas WebGL lourd qui dégrade le LCP ou l'accessibilité ; l'effet « waouh » vient de la lumière, de l'échelle typographique, de la grille architecturale, des schémas vivants et de la précision des micro-interactions.
- **Zéro donnée privée ou inventée** : jamais d'IP LAN, de nom d'hôte interne ou de métrique non vérifiée.

---

## 2. Palette chromatique & Tokens CSS

Tous les tokens sont définis dans [`src/styles/global.css`](../src/styles/global.css) avec `light-dark()` et des fallbacks explicites pour les navigateurs plus anciens.

### 2.1 Mode Clair — « Aube Porcelaine » *(défaut)*

| Token CSS | Valeur | Rôle | Contraste vérifié (WCAG 2.2) |
| --- | --- | --- | --- |
| `--paper` | `#f7f7fc` | Fond principal (porcelaine froide) | — |
| `--paper-strong` | `#ececf7` | Surface secondaire / fonds de tableaux | — |
| `--paper-elevated` | `#ffffff` | Cartes et contrôles surélevés | — |
| `--ink` | `#101226` | Texte principal (obsidienne profonde) | **17.4:1** sur `--paper` (AAA) |
| `--ink-soft` | `#464a66` | Texte secondaire, métadonnées, légendes | **8.1:1** sur `--paper` (AAA) |
| `--line` | `#d4d6e8` | Filets architecturaux `1px` | — |
| `--line-strong` | `#9fa4c4` | Bordures de boutons et contrôles | — |
| `--accent` | `#2d32db` | Cobalt électrique (liens, accents, titres d'étude) | **8.3:1** sur `--paper` (AAA) |
| `--accent-fill` | `#2d32db` | Fond des CTA primaires et bande contact | **8.9:1** avec `#ffffff` (AAA) |
| `--accent-hover` | `#2125b3` | État survol CTA primaire | **11.1:1** avec `#ffffff` (AAA) |
| `--accent-light` | `#e4e6ff` | Teinte cobalt douce (cartes phares, encadrés) | **6.8:1** avec `--accent` (AA+) |
| `--status-dot` | `#147a4f` | Point de statut actif (disponibilité) | — |
| `--status-ring` | `#cbeedd` | Halo du point de statut | — |

### 2.2 Mode Sombre — « Nuit Obsidienne »

| Token CSS | Valeur | Rôle | Contraste vérifié (WCAG 2.2) |
| --- | --- | --- | --- |
| `--paper` | `#0b0d1b` | Fond principal (ciel nocturne profond) | — |
| `--paper-strong` | `#13162b` | Surface secondaire | — |
| `--paper-elevated` | `#171b33` | Cartes et contrôles surélevés | — |
| `--ink` | `#f2f3fb` | Texte principal | **17.6:1** sur `--paper` (AAA) |
| `--ink-soft` | `#b7bcd8` | Texte secondaire | **10.3:1** sur `--paper` (AAA) |
| `--line` | `#282d4d` | Filets architecturaux `1px` | — |
| `--line-strong` | `#4a527d` | Bordures de boutons et contrôles | — |
| `--accent` | `#9fa8ff` | Cobalt lumineux (liens, accents, repères) | **8.8:1** sur `--paper` (AAA) |
| `--accent-fill` | `#4148e5` | Fond des CTA primaires et bande contact | **6.6:1** avec `#ffffff` (AA+) |
| `--accent-hover` | `#5158f2` | État survol CTA primaire | **5.4:1** avec `#ffffff` (AA) |
| `--accent-light` | `#1b2042` | Teinte nuit cobalt (cartes phares, encadrés) | **6.5:1** avec `--accent` (AA+) |
| `--status-dot` | `#68e2aa` | Point de statut actif | — |
| `--status-ring` | `#173c2e` | Halo du point de statut | — |

### 2.3 Surfaces toujours sombres — « Console Nocturne »
Utilisées pour l'explorateur d'architecture, les schémas de topologie (`ClusterDiagram`, `WhanosCaseStudy`), la section Expérience, la chronologie Talos et les blocs de commandes :
- **Fond principal** : `#0a0c19` (`--dark-panel` : `#0d0f20` clair / `#070812` sombre)
- **Panneaux & tuiles** : `#12152a` / `#181c36`, bordures `#2c3257`
- **Signal télémétrique (`--mint`)** : `#8ff5c6` (**14.7:1** sur `#0a0c19`, **14.4:1** avec `#101226`)
- **Tuile active** : fond `#132922`, bordure `#499473`, halo subtil `#8ff5c62b`

---

## 3. Typographie & Échelle fluide

Deux polices auto-hébergées via Astro Fonts (zéro requête Google Fonts externe) :

| Famille | Variable CSS | Usage |
| --- | --- | --- |
| **Manrope** | `--sans` | Titres monumentaux (`800`), sous-titres (`750`), corps de texte (`400`, `1rem/1.65`) |
| **JetBrains Mono** | `--mono` | Coordonnées, horloge locale, indices (`01 /`), badges, commandes CLI, schémas techniques |

### Échelle typographique
- **Display Hero (`h1` accueil)** : `clamp(3.8rem, 7.2vw, 7.2rem)` · `font-weight: 800` · `line-height: 0.92` · `letter-spacing: -0.065em`
- **Display Étude de cas (`h1` pages internes)** : `clamp(2.8rem, 9.5vw, 8.2rem)` · `font-weight: 800` · `line-height: 0.94` · `letter-spacing: -0.055em`
- **Titres de section (`h2`)** : `clamp(2.35rem, 4.8vw, 4.7rem)` · `font-weight: 800` · `line-height: 1.0` · `letter-spacing: -0.055em` · `text-wrap: balance`
- **Déclaration de valeur (`.hero-statement`)** : `clamp(1.38rem, 2.2vw, 2.15rem)` · `font-weight: 750` · `line-height: 1.15` · `letter-spacing: -0.042em`
- **Eyebrows & Indices techniques** : `0.76rem–0.84rem` en `--mono`, majuscules espacées (`letter-spacing: 0.06em`) ou préfixe `01 /`
- **Corps de texte** : `1rem / 1.65`, largeur de colonne plafonnée à `55ch–68ch` pour la lisibilité

---

## 4. Grille, Horizons lumineux & Matière architecturale

- **Conteneur principal (`.shell`)** : `min(1320px, calc(100% - clamp(36px, 8.5vw, 140px)))`
- **Rythme vertical (`.section-space`)** : `clamp(72px, 9.2vw, 136px)`
- **Système de filets (`1px solid var(--line)`)** : chaque bande structurante (métriques, projets, compétences, preuves, études de cas) s'ancre sur des filets nets pour évoquer un plan d'ingénierie.
- **Horizon atmosphérique du Hero (`.hero-stage`)** :
  - Superposition contrôlée de deux halos radiaux doux (cobalt en zénith + touche menthe à l'horizon opposé), d'une trame verticale architecturale discrète (`48px`) qui s'efface vers `--paper`, et d'un bandeau de télémétrie en tête (`BORDEAUX · 44.84°N 0.58°W · HH:MM CET` + état du cluster `TALOS v1.14 · 3/3 ETCD`).
  - **Règle d'opacité** : toute trame ou texture ASCII décorative (`aria-hidden="true"`) reste sous `0.18` d'opacité et ne chevauche jamais du texte sans contraste AAA garanti.

---

## 5. Hiérarchie des rayons & Composants

| Niveau | Rayon | Exemples |
| --- | --- | --- |
| Micro-badges & marqueurs | `4px` | Badges `GPU`, `HA`, étapes de schéma |
| Boutons & contrôles | `9px` | `.button`, `ThemePicker`, lignes de commande |
| Panneaux techniques | `14px–18px` | `ClusterDiagram`, `HomelabExplorer`, `.code-panel`, `.talos-snapshot` |
| Cadres éditoriaux phares | `22px–24px` | `.featured-project`, `.credential.certification`, `.error-card` |
| Pilules / tags | `999px` | `.tag-list li`, `.project-status`, `.caption-badge` |

### 5.1 Signatures interactives & 3D (`v1.1`)
- **Univers Cluster 3D (`Cluster3DExplorer`)** : nuage de particules 3D temps réel (`src/scripts/cluster3d.ts`), orbite libre 360° à la souris/au tactile, zoom, mode **Plein écran**, plongée caméra animée **à l’intérieur des nœuds** (`node1`, `node2`, `node3`) puis **inspection interactive de chaque pod** avec HUD synchronisé (et repli HTML structuré sans JS).
- **Champ ASCII réactif au curseur (`src/scripts/fx.ts`)** : trame télémétrique légère dans l’horizon du Hero réagissant au pointeur sans nuire à la lisibilité.
- **Navigation pilule vitrée** : `.main-nav` encapsulée dans une pilule translucide centrée sur desktop, accompagnée de la barre de progression pure CSS.
- **Spotlight spéculaire & tilt 3D subtil** : `[data-spotlight]` et `[data-tilt]` sur les cartes phares et métriques (désactivés automatiquement sur tactile et sous `prefers-reduced-motion: reduce`).
- **Bandeau cinétique de compétences** : défilement continu pause-au-survol, figé sous `prefers-reduced-motion: reduce`.

### Règles d'interaction
- **Cibles tactiles** : `min-height: 44px` sur tous les liens, boutons, radios, sélecteurs et accordéons.
- **Focus visible** : `outline: 3px solid var(--accent); outline-offset: 4px;` (et `--mint` sur surfaces sombres).
- **Balayage de lignes (`.project-entry`, `.field-note`, `.evidence-list a`)** : au survol, translation directionnelle douce des flèches (`↗` de `+3px, -3px`), coloration du filet d'accent et léger contraste de surface — jamais de saut de mise en page (`CLS = 0`).

---

## 6. Mouvement & Modern Web Guidance

Toutes les animations respectent strictement `@media (prefers-reduced-motion: no-preference)` et se neutralisent sous `prefers-reduced-motion: reduce` :

- **Barre de progression de lecture** : pure CSS dans `.site-header` via `animation-timeline: scroll()` (zéro JS).
- **Révélations au défilement (`.reveal`)** : pure CSS via `animation-timeline: view()` et `animation-range: entry 0% entry 20%`.
- **Transitions inter-pages** : `@view-transition { navigation: auto; }` avec en-tête persistant (`view-transition-name: site-header`).
- **Sélecteur de thème** : `appearance: base-select` progressif + `light-dark()`.
- **Accordéons natifs** : animation fluide via `interpolate-size: allow-keywords` et `::details-content`.
- **Pulsation de télémétrie** : respiration lente (`3.2s`) sur le témoin d'état du cluster, désactivée automatiquement si `prefers-reduced-motion: reduce`.

---

## 7. Garde-fous Qualité, Accessibilité & Performance

Avant toute mise en ligne, toute modification doit valider :
1. `bun run check` et `bun run build` sans erreur ni avertissement bloquant.
2. **0 violation `axe-core`** (WCAG 2.0 / 2.1 / 2.2 AA) en modes clair et sombre, sur mobile (`390px`) et desktop (`1440px`), sur les 8 routes HTML.
3. **0 débordement horizontal** de `320px` à `1440px`.
4. **CSP stricte** (`script-src 'self'`, aucun script inline exécutable hors JSON-LD) et fonctionnement propre sans JavaScript.
5. **Budget JS client minimal** : un unique script [`public/theme.js`](../public/theme.js) (< 4 Ko non compressé) gérant le thème, la copie d'e-mail et l'horloge locale de Bordeaux.
6. **Synchronisation documentaire** : toute évolution du cluster ou des projets met à jour conjointement les pages FR/EN, les miroirs `.md`, [`public/llms.txt`](../public/llms.txt) et [`public/llms-full.txt`](../public/llms-full.txt).
