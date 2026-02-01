# 📘 JavaScript Cheatsheet - DOM, Events și Fetch API

## 📑 Cuprins

1. [DOM Traversal](#1--dom-traversal)
2. [DOM Manipulation](#2--dom-manipulation)
3. [Event Listeners](#3--event-listeners)
4. [Fetch API](#4--fetch-api)

---

## 1. 🔍 DOM Traversal (Navigarea în DOM)

### 1.1. Selectarea Elementelor din Document

Aceste metode se folosesc pe obiectul global `document`.

| Metoda | Descriere | Returnează |
|--------|-----------|-----------|
| `document.getElementById('id_name')` | Selectează elementul cu ID-ul specificat | Un singur element |
| `document.getElementsByClassName('class_name')` | Selectează toate elementele cu clasa specificată | HTMLCollection (fără forEach) |
| `document.querySelector('selector')` | Selectează primul element care corespunde selectorului CSS | Un singur element |
| `document.querySelectorAll('selector')` | Selectează toate elementele care corespund selectorului CSS | NodeList (poate fi iterată cu forEach) |

> 💡 **Recomandare:** `querySelector` și `querySelectorAll` sunt preferate pentru consistență, folosind sintaxa CSS standard. Metodele de selecție pot fi apelate și pe orice alt element, nu doar pe document.

**Exemple:**
```javascript
// Selecție simplă
const element = document.querySelector('.my-class');
const allElements = document.querySelectorAll('div.container');

// Selecție pe alt element
const childElements = parent.querySelector('.child');
```

---

### 1.2. Navigarea în Ierarhie

#### 📥 În Jos (Descendenți)

```javascript
element.children  // Returnează HTMLCollection cu toate elementele copil directe
```

#### 📤 În Sus (Ascendenți)

```javascript
element.parentElement       // Returnează elementul părinte direct
element.closest('selector') // Navighează în sus și returnează cel mai apropiat 
                             // părinte (sau elementul însuși) care corespunde selectorului
```

#### ➡️ Lateral (Frați / Siblings)

```javascript
element.nextElementSibling      // Următorul element frate
element.previousElementSibling  // Elementul frate anterior
```

**Exemplu Complet:**
```javascript
const child = document.querySelector('.child');
const parent = child.parentElement;
const sibling = child.nextElementSibling;
const closest = child.closest('.container');
```

---

## 2. ✏️ DOM Manipulation (Modificarea DOM-ului)

### 2.1. Adăugarea și Ștergerea

| Acțiune | Metoda | Descriere |
|---------|--------|-----------|
| **Creare** | `document.createElement('tag_name')` | Creează un element în memorie |
| **Inserare** | `parent.append(element/string, ...)` | Adaugă unul sau mai multe elemente la sfârșitul părintelui (metoda modernă, preferată) |
| **Ștergere** | `element.remove()` | Șterge elementul din DOM (metoda preferată) |

**Exemple:**
```javascript
// Creare și adăugare
const newDiv = document.createElement('div');
newDiv.textContent = 'Conținut nou';
document.body.append(newDiv);

// Ștergere
const element = document.querySelector('.to-remove');
element.remove();

// Adăugare multiplă
parent.append(element1, 'Text', element2);
```

---

### 2.2. Modificarea Conținutului

| Proprietate | Descriere | Securitate |
|-------------|-----------|-----------|
| `element.textContent` | Setează/returnează textul exact (include spații/indentări) | ✅ Sigură |
| `element.innerText` | Setează/returnează doar textul vizibil în pagină | ✅ Sigură |
| `element.innerHTML` | Setează/returnează conținutul HTML | ⚠️ Riscantă (XSS) |

**Exemple:**
```javascript
// Text content (sigur)
element.textContent = 'Doar text';

// Inner text (respectă CSS)
element.innerText = 'Text vizibil';

// Inner HTML (atenție la XSS!)
element.innerHTML = '<strong>Bold text</strong>';
```

---

### 2.3. Atribute, Clase și Stiluri

#### 🏷️ Atribute Generice

```javascript
// Citire/Scriere
element.getAttribute('id')
element.setAttribute('title', 'valoare')

// Ștergere
element.removeAttribute('title')
```

#### 📊 Atribute Custom (data-*)

Accesate prin `element.dataset`. Numele se convertesc din `data-nume-lung` în `element.dataset.numeLung` (camelCase).

```javascript
// HTML: <div data-user-id="123" data-active="true"></div>
console.log(element.dataset.userId);    // "123"
console.log(element.dataset.active);    // "true"

// Setare
element.dataset.userId = '456';
```

#### 🎨 Clase CSS (classList)

```javascript
// Adăugare
element.classList.add('clasa1', 'clasa2')

// Eliminare
element.classList.remove('clasa1')

// Comutare (toggle)
element.classList.toggle('active')
element.classList.toggle('active', true)  // Force true/false

// Verificare
element.classList.contains('active')
```

**Exemplu:**
```javascript
const button = document.querySelector('button');
button.classList.add('btn-primary');
button.classList.toggle('btn-active');
```

#### 🎭 Stiluri CSS Inline

Proprietățile CSS cu cratimă se convertesc în camelCase.

```javascript
element.style.backgroundColor = 'red'
element.style.fontSize = '16px'
element.style.borderRadius = '8px'
```

---

## 3. 🖱️ Event Listeners (Ascultători de Evenimente)

### 3.1. Sintaxa și Obiectul Event

```javascript
element.addEventListener(type, callback, [options]);
```

- **type:** Tipul evenimentului (ex: `'click'`, `'submit'`, `'input'`)
- **callback:** Funcție care primește obiectul `Event` ca argument
- **options:** Obiect cu opțiuni (`capture`, `once`, `passive`)

**Obiectul Event - Proprietăți Importante:**

```javascript
element.addEventListener('click', (e) => {
    e.target           // Elementul specific pe care a avut loc evenimentul
    e.currentTarget    // Elementul cu listener-ul atașat
    e.type             // Tipul evenimentului ('click', 'submit', etc.)
    e.preventDefault() // Previne acțiunea implicită
    e.stopPropagation() // Oprește propagarea evenimentului
});
```

---

### 3.2. Fazele Evenimentelor (Capturing și Bubbling)

Evenimentul parcurge ierarhia DOM-ului în **două faze**:

```
┌─────────────────────────────────────────┐
│ CAPTURING PHASE (Document → Element)    │
│ ⬇️  (Exterior → Interior)                │
├─────────────────────────────────────────┤
│ BUBBLING PHASE (Element → Document)     │
│ ⬆️  (Interior → Exterior)                │
└─────────────────────────────────────────┘
```

**Activare:**

```javascript
// Faza de Capturing
element.addEventListener('click', callback, { capture: true });

// Faza de Bubbling (implicit, capture: false)
element.addEventListener('click', callback);

// Oprire propagare
element.addEventListener('click', (e) => {
    e.stopPropagation();  // Oprește evenimentul în ambele faze
});
```

---

### 3.3. Opțiuni și Eliminare

#### ⏱️ O Singură Rulare

```javascript
element.addEventListener('click', callback, { once: true });
```

#### ❌ Eliminarea Manuală

```javascript
// Necesită o referință la funcție numită
function handleClick(e) {
    console.log('Click!');
}

element.addEventListener('click', handleClick);
element.removeEventListener('click', handleClick); // Funcționează ✅

// ⚠️ Nu funcționează cu funcții anonime inline
element.addEventListener('click', (e) => {
    console.log('Click!');
});
element.removeEventListener('click', (e) => {}); // ❌ Nu funcționează
```

---

### 3.4. Delegația Evenimentelor

Delegația folosește faza de Bubbling pentru a gestiona evenimente pe un element **părinte**, permițând tratarea elementelor adăugate dinamic.

```javascript
// Container cu mai mulți copii
document.addEventListener('click', (e) => {
    // Verifică dacă elementul țintă corespunde selectorului
    if (e.target.matches('button.delete')) { 
        console.log('Button șters!');
        e.target.remove();
    }
});
```

**Metode Utile:**

```javascript
e.target.matches('selector')     // Verifică dacă elementul corespunde selectorului
e.target.closest('selector')     // Găsește cel mai apropiat ascendent
```

**Exemplu Complet - Delegație:**

```javascript
// HTML: <div id="list"><button class="item">Item 1</button>...</div>

const list = document.getElementById('list');

list.addEventListener('click', (e) => {
    if (e.target.matches('.item')) {
        console.log('Clicked:', e.target.textContent);
        e.target.classList.toggle('active');
    }
});

// Putem adăuga dinamic noi elemente și vor funcționa cu ascultătorul
const newItem = document.createElement('button');
newItem.className = 'item';
newItem.textContent = 'Item Nou';
list.append(newItem); // ✅ Va funcționa cu delegația!
```

**Avantaje Delegației:**
- ✅ Funcționează pentru elemente adăugate dinamic
- ✅ Mai puțini ascultători = mai bună performanță
- ✅ Cod mai curat și mai ușor de mențineut

---

## 4. 🌐 Fetch API (Cereri Asincrone)

API-ul Fetch este bazat pe **Promise-uri** și este folosit pentru a face cereri HTTP.

---

### 4.1. Cerere GET și Promise Chaining

```javascript
fetch(url)
    .then(response => {
        // 1. Verifică succesul HTTP (4xx, 5xx NU intră în .catch)
        if (!response.ok) {
            throw new Error('Eroare HTTP: ' + response.status);
        }
        // 2. Convertește Răspunsul la formatul dorit (returnează un nou Promise)
        return response.json(); 
    })
    .then(data => {
        // 3. Datele finale parsate
        console.log(data);
    })
    .catch(error => {
        // 4. Se execută doar pentru erori de rețea sau erori aruncate (throw)
        console.error("Fetch Eșuat:", error);
    });
```

**Proprietăți Importante ale Response:**

| Proprietate | Descriere |
|-------------|-----------|
| `response.ok` | `true` pentru statusuri 200-299 |
| `response.status` | Codul HTTP (200, 404, 500, etc.) |
| `response.json()` | Parsează JSON (returnează Promise) |
| `response.text()` | Returnează text brut |
| `response.blob()` | Returnează binar (imagini, fișiere) |

**Exemplu GET Complet:**

```javascript
fetch('https://api.example.com/users')
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        return response.json();
    })
    .then(users => {
        console.log('Utilizatori:', users);
        users.forEach(user => console.log(user.name));
    })
    .catch(error => console.error('Eroare:', error.message));
```

---

### 4.2. Cereri POST (Trimiterea Datelor)

Pentru a trimite date, trebuie specificate `method`, `headers` și `body` în obiectul de opțiuni.

```javascript
const postData = { id: 101, name: 'New Item' };

fetch(url, {
    method: 'POST',
    // 1. Specifică tipul de conținut
    headers: {
        'Content-Type': 'application/json' 
    },
    // 2. Obiectul JS trebuie convertit în șir JSON
    body: JSON.stringify(postData) 
})
    .then(res => res.json())
    .then(data => console.log('Răspuns:', data))
    .catch(error => console.error('Eroare:', error));
```

**Opțiuni Comune ale Fetch:**

| Opțiune | Valori | Descriere |
|---------|--------|-----------|
| `method` | `'GET'`, `'POST'`, `'PUT'`, `'DELETE'` | Metoda HTTP |
| `headers` | Obiect | Header-e HTTP personalizate |
| `body` | String/JSON/FormData | Corpul cererii |
| `credentials` | `'include'`, `'same-origin'` | Include cookies |

---

### 4.3. Async/Await (Alternativa Modernă)

```javascript
async function fetchUsers() {
    try {
        const response = await fetch('https://api.example.com/users');
        
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        
        const data = await response.json();
        console.log('Utilizatori:', data);
        return data;
        
    } catch (error) {
        console.error('Eroare:', error.message);
    }
}

// Apelare
fetchUsers();
```

**Avantaje Async/Await:**
- ✅ Cod mai ușor de citit
- ✅ Mai ușor de debuggat
- ✅ Tratare erori cu `try/catch` familiar

---

### 4.4. Exemplu Complet - POST cu Async/Await

```javascript
async function createUser(userData) {
    try {
        const response = await fetch('https://api.example.com/users', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const newUser = await response.json();
        console.log('Utilizator creat:', newUser);
        return newUser;

    } catch (error) {
        console.error('Eroare la creare utilizator:', error.message);
    }
}

// Utilizare
createUser({ name: 'John Doe', email: 'john@example.com' });
```

---

## 📋 Cheat Sheet Rapid

### DOM Selectori
```javascript
document.querySelector('.class')        // ⭐ Preferat
document.querySelectorAll('div')
document.getElementById('id')
element.closest('.parent')
```

### DOM Modificare
```javascript
element.textContent = 'Text'           // ✅ Sigur
element.innerHTML = '<div>HTML</div>'  // ⚠️ Riscant
element.classList.add('class')
element.style.color = 'red'
parent.append(newElement)
element.remove()
```

### Event Listeners
```javascript
element.addEventListener('click', (e) => {
    e.preventDefault()
    e.stopPropagation()
    console.log(e.target)
})
```

### Fetch
```javascript
// GET
const data = await (await fetch(url)).json()

// POST
await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
})
```

