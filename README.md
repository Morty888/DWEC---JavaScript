# Proyecto DWEC — Tarea 7: Consumo de APIs con AJAX (XML y JSON)

Aplicación **frontend** (HTML + CSS + JavaScript + jQuery) que consume **APIs públicas** mediante **peticiones AJAX**, recuperando y mostrando datos en dos formatos distintos: **XML** y **JSON**. El proyecto compara dos enfoques para realizar esas peticiones: el objeto nativo **`XMLHttpRequest`** y la librería **jQuery**.

---

## 🎯 Objetivo

Practicar el acceso asíncrono a datos remotos (AJAX) desde el navegador, parseando respuestas en XML y JSON, y mostrando la información en la página construyendo el DOM dinámicamente desde JavaScript.

---

## 🌐 APIs utilizadas

| API | Formato | Descripción | URL |
|-----|---------|-------------|-----|
| **Banco Central Europeo (BCE)** | XML | Tipos de cambio diarios del euro frente a distintas divisas internacionales. | `https://www.ecb.europa.eu/stats/eurofxref/eurofxref-daily.xml` |
| **Agify** | JSON | Estimación de la edad media asociada a un nombre propio. | `https://api.agify.io` |

> **Nota sobre CORS:** la API del BCE no envía cabeceras CORS, por lo que las peticiones al XML se realizan a través del proxy público **`allorigins.win`** para evitar el bloqueo del navegador.

---

## 📄 Páginas del proyecto

| Página | Tecnología de petición | Formato | Características |
|--------|------------------------|---------|----------------|
| [`xml_xhr.html`](xml_xhr.html) | `XMLHttpRequest` | XML | Formulario para elegir divisa + creación dinámica de nodos (`createElement` / `appendChild`). |
| [`json_xhr.html`](json_xhr.html) | `XMLHttpRequest` | JSON | Formulario para introducir un nombre y consultar su edad estimada. |
| [`xml_jquery.html`](xml_jquery.html) | jQuery (`$.ajax`) | XML | Consulta de tipo de cambio recorriendo el XML con selectores jQuery. |
| [`json_jquery.html`](json_jquery.html) | jQuery (`$.ajax`) | JSON | Consulta de edad estimada y volcado del resultado en una lista. |

---

## ⚙️ Funcionalidades

- **Peticiones AJAX asíncronas** a APIs externas, tanto con `XMLHttpRequest` como con `$.ajax` de jQuery.
- **Parseo de XML** (`responseXML`, `getElementsByTagName`, atributos `currency`/`rate`) y de **JSON** (`JSON.parse` / `dataType: "json"`).
- **Formularios** mediante los cuales el usuario introduce o selecciona los datos necesarios para la consulta (divisa, nombre).
- **Construcción dinámica del DOM** desde JavaScript usando métodos de creación de nodos (`createElement`, `appendChild`) y, en jQuery, generación de elementos (`$("<ul>")`, `append`, `html`).
- **Gestión de errores** y mensajes de carga ("Cargando...", "No se encontró el valor...", "Error al cargar...").
- **Hoja de estilos global** común a todas las páginas: `fieldset` centrado y con bordes redondeados.

---

## 🛠️ Tecnologías

- **HTML5**
- **CSS3** (estilos globales en [`css/style.css`](css/style.css))
- **JavaScript (ES6)** — AJAX nativo con `XMLHttpRequest`
- **jQuery** — peticiones AJAX con `$.ajax`
- **AJAX** sobre APIs REST públicas (XML / JSON)

---

## 📁 Estructura del proyecto

```
Proyecto DWEC (Tarea 7)/
├── xml_xhr.html          # XML + XMLHttpRequest + formulario
├── json_xhr.html         # JSON + XMLHttpRequest
├── xml_jquery.html       # XML + jQuery
├── json_jquery.html      # JSON + jQuery
├── css/
│   └── style.css         # Estilos globales
└── js/
    ├── xml_xhr.js
    ├── json_xhr.js
    ├── xml_jquery.js
    └── json_jquery.js
```

---

## ▶️ Cómo ejecutarlo

1. Clona o descarga el repositorio.
2. Abre cualquiera de los archivos `.html` directamente en el navegador.
3. Introduce o selecciona los datos en el formulario y consulta el resultado.

> Es recomendable usar un servidor local (por ejemplo *Live Server* de VS Code) para evitar restricciones del navegador al abrir archivos locales.

---

## 👤 Autor

**González Arazo, Borja** 
