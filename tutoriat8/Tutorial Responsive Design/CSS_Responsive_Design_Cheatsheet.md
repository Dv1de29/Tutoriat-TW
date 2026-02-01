# 🚀 CSS Responsive Design Cheatsheet
## Ghid Rapid pentru Construirea Layout-urilor Adaptive

---

## 1️⃣ Fundamente: Media Queries (MQ)

### Tabel Rapid de Referință:

| Scop | Sintaxă / Proprietate | Valoare Cheie | Observații |
|---|---|---|---|
| **Meta Tag Esențial** | `<meta name="viewport" ...>` | `width=device-width, initial-scale=1.0` | ✅ **OBLIGATORIU** în `<head>` pentru Mobile First. |
| **Breakpoint Mobile** | `@media (max-width: 768px)` | Dimensiune în pixeli | 📱 Mobile First: Aplică stiluri sub această lățime. |
| **Breakpoint Tabletă** | `@media (min-width: 769px) and (max-width: 1024px)` | Dimensiune în pixeli | 📖 Aplică stiluri pentru intervale medii. |
| **Breakpoint Desktop** | `@media (min-width: 1025px)` | Dimensiune în pixeli | 🖥️ Aplică stiluri peste această lățime. |
| **Interval (Range)** | `@media (600px <= width <= 900px)` | Sintaxă modernă | ✨ Sintaxă modernă și mai ușor de citit. |
| **Accesibilitate** | `@media (prefers-reduced-motion: reduce)` | `animation: none !important;` | ♿ Dezactivează animațiile complexe pentru utilizatori sensibili. |
| **Dark Mode** | `@media (prefers-color-scheme: dark)` | `background-color: #1a1a1a;` | 🌙 Stiluri bazate pe preferința sistemului de operare. |
| **Orientare** | `@media (orientation: portrait)` | `flex-direction: column;` | 📐 Ajustări pentru vertical / orizontal. |

### Cod Rapid - Mobile First Pattern:

```css
/* ✅ START: Stiluri pentru MOBIL (toate dispozitivele) */
body {
    font-size: 14px;
    padding: 1rem;
}

.container {
    display: flex;
    flex-direction: column;
}

/* 📱 Tabletă și mai mare */
@media (min-width: 769px) {
    body {
        font-size: 16px;
        padding: 2rem;
    }
    
    .container {
        flex-direction: row;
    }
}

/* 🖥️ Desktop și mai mare */
@media (min-width: 1025px) {
    body {
        font-size: 18px;
        padding: 3rem;
    }
}

/* ♿ Accesibilitate */
@media (prefers-reduced-motion: reduce) {
    * {
        animation-duration: 0.01ms !important;
        transition-duration: 0.01ms !important;
    }
}
```

---

## 2️⃣ Container Queries (CQ)

**Scop**: Stilează componentele în funcție de containerul lor **părent**, nu de viewport.

### Tabel Referință:

| Proprietate | Sintaxă / Valoare | Exemplu | Descriere |
|---|---|---|---|
| **Definiție Părintelui** | `container-type: inline-size;` | `main { container-type: inline-size; }` | Activează interogarea containerului pe axa X (lățime). |
| **Interogare Copilului** | `@container (caracteristică)` | `@container (max-width: 450px) { }` | Aplică stiluri când containerul atinge breakpoint-ul. |
| **Unitate Fluidă** | `cqw` (Container Query Inline) | `width: 75cqw;` | 75% din lățimea containerului părinte. |
| **Unitate Înălțime** | `cqh` (Container Query Height) | `height: 50cqh;` | 50% din înălțimea containerului părinte. |

### Cod Rapid - Container Query:

```css
/* Definiți containerul */
main, aside {
    container-type: inline-size;
}

/* Stiluri pentru copil - se adaptează la containerul lui main/aside */

/* Pe ecrane mici (container < 450px) */
@container (max-width: 450px) {
    .card {
        flex-direction: column;
        padding: 1rem;
    }
}

/* Pe ecrane mari (container > 450px) */
@container (min-width: 451px) {
    .card {
        flex-direction: row;
        padding: 2rem;
    }
}
```

---

## 3️⃣ CSS Fluidity: Funcții Matematice

**Utilizați aceste funcții pentru dimensiuni fluide, eliminând nevoia de Media Queries frecvente.**

### Tabel Rapid:

| Funcție | Structură | Scop | Exemplu Comun |
|---|---|---|---|
| **`clamp()`** | `clamp(min, preferred, max)` | 🔤 Tipografie Fluidă: Scalează dimensiunea între limite. | `font-size: clamp(1rem, 2vw, 3rem);` |
| **`min()`** | `min(val1, val2)` | ⬇️ Lățime Maximă: Alege cea mai mică valoare (limitează). | `width: min(90%, 1200px);` → Max 1200px |
| **`max()`** | `max(val1, val2)` | ⬆️ Lățime Minimă: Alege cea mai mare valoare (garantează). | `width: max(300px, 50%);` → Min 300px |

### Cod Rapid - Funcții Fluide:

```css
/* 🔤 TIPOGRAFIE FLUIDĂ - Cel mai comun caz de utilizare */
h1 {
    /* Fontul scalează de la 1.5rem la 3rem, urmând 4% din viewport */
    font-size: clamp(1.5rem, 4vw, 3rem);
}

h2 {
    font-size: clamp(1.2rem, 3vw, 2rem);
}

p {
    font-size: clamp(1rem, 1.5vw, 1.25rem);
}

/* ⬇️ LĂȚIME MAXIMĂ - Previne depășirea unei anumite lățimi */
.container {
    width: min(90%, 1200px);
    margin: 0 auto;
}

/* ⬆️ LĂȚIME MINIMĂ - Garantează o lățime minim */
.button {
    width: max(100px, 20%);
    padding: 1rem;
}

/* 📐 PADDING / MARGIN FLUIDĂ */
main {
    padding: clamp(1rem, 5vw, 3rem);
    gap: clamp(1rem, 3vw, 2.5rem);
}
```

---

## 4️⃣ CSS Grid Avansat (Fără Media Queries)

**Creați layout-uri de coloane complet responsive cu o singură linie de CSS.**

### Tabel Referință:

| Proprietate | Sintaxă / Funcție | Scop | Observații |
|---|---|---|---|
| **Coloane Fluide** | `grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));` | Coloanele se rearanjează automat, garantând o lățime minimă (250px) și umplând spațiul (1fr). | 🎯 **RECOMANDAT** - Cea mai versatilă opțiune. |
| **`minmax()`** | `minmax(min, max)` | Definește limitele de dimensiune ale coloanei. | `minmax(250px, 1fr)` = Min 250px, Max elastic. |
| **`auto-fit`** | `repeat(auto-fit, ...)` | Ajustează lățimea coloanelor existente pentru a umple spațiul. | Elimină spațiile goale. Recomandat pentru galerii. |
| **`auto-fill`** | `repeat(auto-fill, ...)` | Creează coloane goale pentru a menține modelul. | Util când nu vrei ca elementele să se întindă excesiv. |
| **`grid-auto-rows`** | `grid-auto-rows: 250px;` | Definește înălțimea automată pentru rânduri. | Util pentru galerii cu înălțime fixă. |

### Cod Rapid - Grid Responsive:

```css
/* ✨ GALERIE RESPONSIVE - AUTO-FIT (Cea mai comună) */
.gallery {
    display: grid;
    gap: 1.5rem;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    grid-auto-rows: 250px;
}

/* Comportament:
   - Ecrane mici (< 500px): 1 coloană
   - Ecrane medii (500px - 1000px): 2-3 coloane
   - Ecrane mari (> 1000px): 4+ coloane
   Totul fără Media Queries! ✨
*/

/* 📱 CARD LAYOUT - AUTO-FILL (Pentru componente reutilizabile) */
.cards {
    display: grid;
    gap: 2rem;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
}

/* 📚 LAYOUT ASIMETRIC - MULTIPLE BREAKPOINTS */
.dashboard {
    display: grid;
    gap: 2rem;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
}

.dashboard .large-widget {
    grid-column: span 2; /* Ocupă 2 coloane */
}
```

---

## 5️⃣ Unități Viewport Dinamice

**Rezolvă problemele de înălțime pe mobil (bare de adrese care apar/dispar).**

### Tabel Referință:

| Unitate | Bază de Calcul | Când se Folosește | Exemplu |
|---|---|---|---|
| **`dvh`** | Dynamic Viewport Height | ✅ **RECOMANDAT**: Se adaptează dinamic la înălțimea vizibilă reală (cea mai flexibilă). | `height: 100dvh;` |
| **`lvh`** | Large Viewport Height (max) | Când barele de sistem sunt ascunse (spațiu maxim). | `height: 100lvh;` |
| **`svh`** | Small Viewport Height (min) | Când barele de sistem sunt vizibile (spațiu minim). | `height: 100svh;` |

### Cod Rapid - Viewport Dinamice:

```css
/* ✨ HERO SECTION - FULLSCREEN CU DVH */
.hero {
    height: 100dvh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* 📱 MOBILE SAFE - Funcționează chiar cu bare de sistem */
.mobile-safe-section {
    height: 100dvh;
}

/* 📖 SIDEBAR - ÎNĂLȚIME MAXIMĂ */
.sidebar {
    height: 100lvh;
    overflow-y: auto;
}

/* 🔒 GUARDIAN - ÎNĂLȚIME MINIMĂ SIGURĂ */
.safe-footer {
    height: 100svh;
    /* Garantat că se vede chiar și cu bare de sistem */
}
```

---

## 📋 EXEMPLE COMPLETE - GATA DE FOLOSIT

### Exemplu 1: Tipografie Fluidă Completă

```css
html {
    /* Base font size */
    font-size: 16px;
}

h1 {
    font-size: clamp(1.5rem, 4vw, 3rem);
    line-height: clamp(1.5, 1.2em, 1.5);
    margin-bottom: clamp(1rem, 2vw, 2rem);
}

h2 {
    font-size: clamp(1.2rem, 3vw, 2rem);
    margin-bottom: clamp(0.8rem, 1.5vw, 1.5rem);
}

h3 {
    font-size: clamp(1rem, 2vw, 1.5rem);
    margin-bottom: clamp(0.5rem, 1vw, 1rem);
}

p {
    font-size: clamp(0.9rem, 1.2vw, 1.1rem);
    line-height: 1.6;
    margin-bottom: clamp(1rem, 2vw, 1.5rem);
}
```

### Exemplu 2: Grid Galerie Responsivă

```css
.gallery {
    display: grid;
    gap: clamp(1rem, 2vw, 2rem);
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    grid-auto-rows: auto;
    padding: clamp(1rem, 3vw, 2rem);
}

.gallery-item {
    aspect-ratio: 1;
    overflow: hidden;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease;
}

.gallery-item:hover {
    transform: scale(1.05);
}

.gallery-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
```

### Exemplu 3: Container Query Card

```css
/* HTML: <main><article class="card">...</article></main> */

main {
    container-type: inline-size;
    padding: 2rem;
}

.card {
    display: flex;
    gap: 1.5rem;
    padding: 1.5rem;
    background: white;
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

/* Pe containerul mic (< 450px) */
@container (max-width: 450px) {
    .card {
        flex-direction: column;
    }
    
    .card-image {
        width: 100%;
        height: 200px;
    }
}

/* Pe containerul mediu/mare (> 450px) */
@container (min-width: 451px) {
    .card {
        flex-direction: row;
    }
    
    .card-image {
        width: 200px;
        height: 200px;
        flex-shrink: 0;
    }
}
```

### Exemplu 4: Layout Complet Responsive

```html
<!DOCTYPE html>
<html lang="ro">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Layout Responsive</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            font-size: clamp(1rem, 1.2vw, 1.1rem);
            line-height: 1.6;
            color: #333;
        }

        /* Navbar */
        nav {
            padding: clamp(1rem, 2vw, 1.5rem);
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
        }

        /* Container Principal */
        .container {
            width: min(90%, 1200px);
            margin: 0 auto;
            padding: clamp(1rem, 3vw, 2rem);
        }

        /* Hero Section */
        .hero {
            height: 100dvh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            text-align: center;
            margin-bottom: clamp(2rem, 5vw, 4rem);
        }

        .hero h1 {
            font-size: clamp(2rem, 5vw, 3.5rem);
            margin-bottom: clamp(1rem, 2vw, 1.5rem);
        }

        /* Grid Galerie */
        .gallery {
            display: grid;
            gap: clamp(1rem, 2vw, 2rem);
            grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
            margin-top: clamp(2rem, 5vw, 4rem);
        }

        .gallery-item {
            aspect-ratio: 1;
            background: #f0f0f0;
            border-radius: 8px;
            overflow: hidden;
        }

        /* Footer */
        footer {
            background: #333;
            color: white;
            padding: clamp(1.5rem, 3vw, 2.5rem);
            text-align: center;
            margin-top: clamp(2rem, 5vw, 4rem);
        }

        /* Accesibilitate */
        @media (prefers-reduced-motion: reduce) {
            * {
                animation-duration: 0.01ms !important;
                transition-duration: 0.01ms !important;
            }
        }
    </style>
</head>
<body>
    <nav>
        <div class="container">
            <h2>Logo</h2>
        </div>
    </nav>

    <section class="hero">
        <div>
            <h1>Bine ai venit!</h1>
            <p>Layout complet responsive și fluid</p>
        </div>
    </section>

    <main class="container">
        <h2>Galerie</h2>
        <div class="gallery">
            <div class="gallery-item"></div>
            <div class="gallery-item"></div>
            <div class="gallery-item"></div>
            <div class="gallery-item"></div>
        </div>
    </main>

    <footer>
        <p>&copy; 2025 | CSS Responsive Design</p>
    </footer>
</body>
</html>
```

---

## ⚡ QUICK TRICKS & TIPS

### 🎯 Cea mai des utilizată linie de CSS:
```css
grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
```
**De ce?** Rezolvă 80% din cazurile de layout responsive fără Media Queries!

---

### 🔤 Cea mai des utilizată funcție CSS:
```css
font-size: clamp(1rem, 1.5vw, 1.25rem);
```
**De ce?** Tipografia se adaptează perfect la orice ecran!

---

### 📱 Cea mai importantă etichetă HTML:
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```
**De ce?** Fără ea, Mobile First nu va funcționa!

---

## 📋 CHECKLIST - Înainte de a Livra Proiectul

- [ ] Viewport meta tag? ✅
- [ ] Mobile First CSS? ✅
- [ ] Grid cu `auto-fit`? ✅
- [ ] `clamp()` pentru tipografie? ✅
- [ ] Teste pe mobil, tabletă, desktop? ✅
- [ ] Accesibilitate: `prefers-reduced-motion`? ✅
- [ ] Dark Mode: `prefers-color-scheme`? ✅
- [ ] Container Queries pentru componente? ✅

---

## 🔗 CHEAT SHEET - BREAKPOINTS STANDARD

```css
/* MOBIL */
@media (max-width: 640px) { }

/* TABLETĂ */
@media (min-width: 641px) and (max-width: 1024px) { }

/* DESKTOP */
@media (min-width: 1025px) { }

/* DESKTOP MARE */
@media (min-width: 1400px) { }
```

---

**🎓 Felicitări! Ai toate instrumentele pentru a construi layout-uri responsive profesionale!** 🚀

