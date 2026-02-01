# 📚 Material de Curs Complet: CSS Responsive Design

## Cuprins

1. [Fundamente: CSS Media Queries](#-fundamente-css-media-queries)
2. [Container Queries](#-container-queries)
3. [Bune Practici și Tehnici de Design Fluid](#-bune-practici-și-tehnici-de-design-fluid)

---

## 🖥️ Fundamente: CSS Media Queries

Media Queries sunt mecanismul prin care specificăm cum ar trebui să se schimbe layout-ul și stilurile pentru a se potrivi diferitelor dimensiuni de ecran, de obicei pornind de la abordarea **Mobile First**.

### 1.1. Sintaxa și Structura Media Query

O interogare media începe cu regula `@media` și este compusă dintr-un **Tip de Media** și una sau mai multe **Caracteristici Media**.

#### Sintaxa de bază:

```css
@media <tip de media> and (<caracteristica media>) {
  /* Stiluri aplicate DOAR dacă condițiile sunt îndeplinite */
}
```

#### Caracteristici Media Principale:

| Caracteristică | Descriere Detaliată | Opțiuni Alternative / Suplimentare |
|---|---|---|
| `max-width` | Se aplică stilurile când lățimea ferestrei este mai mică sau egală cu valoarea specificată. Excelent pentru Mobile First. | `max-height`: Verifică înălțimea maximă a viewport-ului. |
| `min-width` | Se aplică stilurile când lățimea ferestrei este mai mare sau egală cu valoarea specificată. | `min-height`: Verifică înălțimea minimă a viewport-ului. |

#### Exemple Practice:

```css
/* Mobil - pentru ecrane mici */
@media (max-width: 600px) {
  body {
    font-size: 14px;
  }
}

/* Tabletă - pentru ecrane medii */
@media (min-width: 601px) and (max-width: 1024px) {
  body {
    font-size: 16px;
  }
}

/* Desktop - pentru ecrane mari */
@media (min-width: 1025px) {
  body {
    font-size: 18px;
  }
}
```

---

### 1.2. Logică: Combinarea Interogărilor

Puteți folosi operatori logici pentru a crea condiții complexe:

| Operator | Simbol | Funcție | Exemplu cu Explicație |
|---|---|---|---|
| **AND** | `and` | Necesită ca toate condițiile să fie adevărate simultan. | `@media screen and (min-width: 768px) and (max-width: 1024px)`: Stiluri aplicate doar pentru tablete. |
| **OR** | `,` (virgulă) | Aplică stilurile dacă oricare condiție este adevărată. | `@media (min-width: 1200px), (print)`: Stiluri pentru ecrane foarte mari sau la printare. |

#### Sintaxa Modernă de Range (Intervale):

O alternativă mai ușor de citit la combinarea condițiilor:

```css
/* Echivalent cu: min-width: 100px AND max-width: 300px */
@media (100px <= width <= 300px) {
  .container {
    padding: 20px;
  }
}
```

---

### 1.3. Proprietăți Avansate în Media Queries

| Caracteristică | Valori | Scop Detaliat |
|---|---|---|
| `orientation` | `landscape` / `portrait` | Ajustări de layout bazate pe modul în care utilizatorul ține dispozitivul (orizontal vs. vertical). |
| `prefers-reduced-motion` | `reduce` | **Accesibilitate**: Dezactivează animațiile complexe sau tranzițiile lungi pentru utilizatorii sensibili la mișcare. |
| `prefers-color-scheme` | `light` / `dark` | Permite implementarea modului întunecat (Dark Mode) bazat pe preferința sistemului de operare a utilizatorului. |

#### Exemple Practice:

```css
/* Ascunde animațiile pentru utilizatorii sensibili la mișcare */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}

/* Implementează Dark Mode dacă utilizatorul îl preferă */
@media (prefers-color-scheme: dark) {
  body {
    background-color: #1a1a1a;
    color: #ffffff;
  }
}

/* Ajustări de layout pentru portret */
@media (orientation: portrait) {
  .container {
    flex-direction: column;
  }
}
```

---

## 📦 Container Queries

Container Queries permit stilarea unui element pe baza dimensiunii containerului său părinte, rezolvând o problemă majoră a Media Queries: componentele nu mai sunt legate de dimensiunea viewport-ului, ci de dimensiunea containerului lor.

### 2.1. Definirea Containerului (`container-type`)

Părintele componentelor trebuie declarat ca un container pentru a putea fi interogat.

```css
/* Declarăm main și aside (sidebar) ca fiind containere */
main, aside {
    container-type: inline-size; 
}
```

#### Valori `container-type`:

| Valoare | Explicație | Când este Utilizată |
|---|---|---|
| `inline-size` | Containerul urmărește și își trimite dimensiunea doar pe axa orizontală (lățimea). | **Recomandat în majoritatea cazurilor**, deoarece layout-ul este controlat de lățime. |
| `size` | Containerul urmărește și trimite dimensiunea pe ambele axe (lățime și înălțime). | Util doar dacă înălțimea containerului este fixă și trebuie interogată. |

---

### 2.2. Interogarea Containerului (`@container`)

Elementele copil folosesc regula `@container` în loc de `@media` pentru a se adapta la dimensiunea containerului.

```css
/* Stiluri aplicate DOAR dacă containerul părinte are lățimea <= 450px */
@container (max-width: 450px) {
    .card {
        flex-direction: column; 
    }
}
```

#### Exemplu Complet:

```css
/* HTML: <main><article class="card">...</article></main> */

/* Definiți main ca container */
main {
    container-type: inline-size;
}

/* Componentul .card se adaptează la dimensiunea lui main */
@container (max-width: 450px) {
    .card {
        flex-direction: column;
        padding: 1rem;
    }
}

@container (min-width: 451px) {
    .card {
        flex-direction: row;
        padding: 2rem;
    }
}
```

---

### 2.3. Unități de Măsură Relative la Container

Aceste unități folosesc dimensiunea containerului ca referință, oferind o scalare proporțională:

| Unitate | Bază de Calcul | Exemplu și Utilitate |
|---|---|---|
| `cqw` | 1% din lățimea containerului (`inline-size`). | `width: 75cqw;` → Lățimea cardului va fi 75% din lățimea containerului său. |
| `cqh` | 1% din înălțimea containerului. | `height: 100cqh;` → Înălțimea va fi egală cu înălțimea containerului părinte. |
| `cqw` | 1% din dimensiunea containerului (proprietate `size`). | Folosit atunci când containerul urmărește ambele axe. |

#### Exemplu Practic:

```css
main {
    container-type: inline-size;
}

.card {
    width: 100cqi;  /* Ocupă 100% din lățimea containerului */
    padding: 2cqi;   /* Padding proporțional cu containerul */
    font-size: clamp(1rem, 3cqi, 2rem); /* Font responsive */
}
```

---

## ✨ Bune Practici și Tehnici de Design Fluid

Aceste tehnici utilizează proprietăți CSS native pentru a obține responsivitate fără Media Queries, creând un design cu adevărat fluid.

### 3.1. Configurarea Viewport-ului (HTML Esențial)

Această etichetă meta este **obligatorie** în secțiunea `<head>` pentru a preveni scalarea necontrolată a paginii pe dispozitivele mobile:

```html
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pagina Responsive</title>
</head>
```

**Explicație:**
- `width=device-width`: Lățimea viewport-ului este setată la lățimea dispozitivului.
- `initial-scale=1.0`: Factorul de zoom inițial este 1 (fără zoom).

---

### 3.2. CSS Fluidity: `min()`, `max()`, și `clamp()`

Aceste funcții CSS creează dimensiuni dinamice cu limite clare, fără a fi nevoie de Media Queries.

#### 📌 Funcția `min()`

```css
width: min(90%, 1200px);
```

**Funcție**: Alege cea mai **mică** valoare.

**Utilitate**: Asigură o lățime maximă absolută (1200px) chiar dacă 90% din ecran ar fi mai mult.

**Exemplu Practic:**
```css
.container {
    width: min(90%, 1200px);
    margin: 0 auto;
}
/* Pe ecrane mici: 90% din lățime */
/* Pe ecrane mari: maxim 1200px */
```

---

#### 📌 Funcția `max()`

```css
width: max(300px, 50%);
```

**Funcție**: Alege cea mai **mare** valoare.

**Utilitate**: Asigură o lățime minimă garantată (300px), chiar dacă 50% din ecran ar fi mai puțin.

**Exemplu Practic:**
```css
.button {
    width: max(100px, 20%);
    padding: 1rem;
}
/* Pe ecrane mici: minim 100px */
/* Pe ecrane mari: 20% din lățime */
```

---

#### 📌 Funcția `clamp()`

```css
font-size: clamp(1rem, 2vw, 3rem);
```

**Funcție**: Creează **tipografie fluidă** cu limite min și max.

**Structură**: `clamp(minimum, preferred, maximum)`
- **minimum**: Valoarea cea mai mică (de ex., 1rem)
- **preferred**: Valoarea care scalează (de ex., 2vw = 2% din viewport width)
- **maximum**: Valoarea cea mai mare (de ex., 3rem)

**Utilitate**: Fontul scalează proporțional cu ecranul, dar rămâne întotdeauna între limitele specificate.

**Exemplu Practic:**
```css
h1 {
    font-size: clamp(1.5rem, 4vw, 3rem);
}

h2 {
    font-size: clamp(1.2rem, 3vw, 2rem);
}

body {
    font-size: clamp(1rem, 1.5vw, 1.25rem);
}
```

---

### 3.3. CSS Grid Avansat pentru Layout Fluid

Creați layout-uri de coloane complet responsive, care ajustează automat numărul de coloane și dimensiunea, **fără Media Queries**.

#### Sintaxa Fundamentală:

```css
.grid-container {
    display: grid;
    /* Linia cheie pentru responsivitate: */
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 1rem;
}
```

#### Explicație Detaliată:

| Funcție/Cuvânt Cheie | Exemplu | Scopul în Responsivitate | Opțiune Alternativă |
|---|---|---|---|
| `minmax()` | `minmax(250px, 1fr)` | Definește o dimensiune flexibilă: minim 250px, maxim 1fr (o fracție egală din spațiul rămas). | N/A (Este o funcție de bază). |
| `auto-fit` | `repeat(auto-fit, ...)` | Calculează câte coloane pot încăpea și ajustează **lățimea coloanelor existente** pentru a umple spațiul rămas, eliminând spațiile goale. | `auto-fill`: Umple rândul cu coloane goale pentru a menține modelul, util când nu vrei ca elementele să se întindă excesiv. |
| `grid-auto-rows` | `grid-auto-rows: 100px;` | Definește o înălțime automată pentru rândurile generate implicit, util când nu știi câte rânduri vei avea. | N/A |

#### Exemplu Practic Complet:

```css
/* Layout de galerie responsive */
.gallery {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 2rem;
    grid-auto-rows: 250px;
}

.gallery-item {
    overflow: hidden;
    border-radius: 8px;
}
```

```html
<div class="gallery">
    <img class="gallery-item" src="image1.jpg" alt="Imagine 1">
    <img class="gallery-item" src="image2.jpg" alt="Imagine 2">
    <img class="gallery-item" src="image3.jpg" alt="Imagine 3">
    <!-- Numărul de coloane se adaptează automat la dimensiunea ecranului -->
</div>
```

**Comportament:**
- Ecrane mici (< 500px): 1 coloană
- Ecrane medii (500px - 1000px): 2-3 coloane
- Ecrane mari (> 1000px): 4+ coloane

---

#### `auto-fit` vs `auto-fill`:

```css
/* auto-fit: Coloanele se întind pentru a umple spațiul */
.container-fit {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
}

/* auto-fill: Lasă spații goale pentru a menține lățimea elementelor */
.container-fill {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
}
```

---

### 3.4. Unități Viewport Dinamice (`dvh`, `lvh`, `svh`)

Aceste unități rezolvă problemele de înălțime pe mobil, unde barele de adrese (URL bar) apar și dispar, modificând înălțimea vizibilă.

#### Comparație Detaliată:

| Unitate | Descriere | Recomandare | Caz de Utilizare |
|---|---|---|---|
| `dvh` | **Dynamic Viewport Height**. Se adaptează dinamic la înălțimea vizibilă, urmărind dacă barele de sistem sunt afișate sau ascunse. | **Cea mai bună opțiune în majoritatea cazurilor** | Secțiuni care trebuie să umple exact ecranul (ex: `height: 100dvh;`). |
| `lvh` | **Large Viewport Height**. Înălțimea maximă disponibilă (când barele de sistem sunt ascunse). | Util dacă vrei ca înălțimea să fie fixă și bazată pe spațiul maxim. | Componente care se încarcă cu spațiu maxim vizibil. |
| `svh` | **Small Viewport Height**. Înălțimea minimă disponibilă (când barele de sistem sunt vizibile). | Util dacă vrei ca înălțimea să fie fixă și bazată pe spațiul minim. | Componente care trebuie să funcționeze și cu bare de sistem vizibile. |

#### Exemplu Practic:

```css
/* Hero section care ocupă întregul ecran */
.hero {
    height: 100dvh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* Sidebar cu înălțime fixă la maxim */
.sidebar {
    height: 100lvh;
    overflow-y: auto;
}

/* Componentă care trebuie să fie sigură pe mobil */
.mobile-safe {
    height: 100svh;
}
```

---

## 📋 Checklist Implementare - Responsive Design

- [ ] Adaugă `<meta name="viewport" content="width=device-width, initial-scale=1.0">` în `<head>`
- [ ] Utilizează `min()`, `max()`, `clamp()` pentru dimensiuni fluide
- [ ] Implementează CSS Grid cu `repeat(auto-fit, minmax(...))`
- [ ] Defineștе containere cu `container-type: inline-size` pentru componente reutilizabile
- [ ] Adaugă Media Queries pentru cazuri de utilizare specifice
- [ ] Testează accesibilitate cu `prefers-reduced-motion` și `prefers-color-scheme`
- [ ] Utilizează `dvh` pentru secțiuni fullscreen pe mobil
- [ ] Testează pe mai multe dimensiuni de ecran (mobil, tabletă, desktop)

---

## 🔗 Referință Rapidă - Breakpoints Comuni

```css
/* Mobil (Small) */
@media (max-width: 600px) { }

/* Tabletă (Medium) */
@media (min-width: 601px) and (max-width: 1024px) { }

/* Desktop (Large) */
@media (min-width: 1025px) { }

/* Desktop Foarte Mare (Extra Large) */
@media (min-width: 1400px) { }
```
