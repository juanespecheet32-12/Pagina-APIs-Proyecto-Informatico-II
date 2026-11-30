# 🛸 Rick and Morty API Explorer

> *"La ciencia a veces es más arte que ciencia, Morty."*

Una aplicación web interactiva para explorar el multiverso de **Rick y Morty**. Construida con una interfaz oscura inspirada en los colores icónicos de los portales interdimensionales (`#97ce4c` sobre `#202329`), permite navegar, filtrar y descubrir información detallada sobre los personajes, ubicaciones y episodios de la serie.

---

## ✨ Características Principales

* **🗂️ Navegación por Pestañas:** Explora de forma rápida entre **Personajes**, **Ubicaciones** y **Episodios**.
* **🔍 Buscador y Filtros Dinámicos:** 
  * Filtra personajes por **estado** (*Vivo*, *Muerto* o *Desconocido*).
  * Filtra por **especie** (*Humano*, *Alienígena*, *Humanoide*, etc.).
  * Botón de **Limpiar** para restablecer la búsqueda al instante.
* **🎲 Modo Aleatorio:** ¿No sabes qué buscar? El botón **Aleatorio** selecciona un elemento al azar del multiverso para vos.
* **🃏 Tarjetas Interactivas y Modal de Detalle:** Grilla responsiva con efectos *hover* y una ventana emergente (modal) que muestra la ficha completa al hacer clic en cualquier tarjeta.
* **📊 Contador en Tiempo Real:** Indica exactamente cuántos resultados coinciden con los filtros aplicados.

---

## 🛠️ Tecnologías Utilizadas

* **HTML5:** Estructura semántica de la aplicación.
* **CSS3:** Diseño responsivo con *CSS Grid* y *Flexbox*, animaciones suaves y paleta de colores temática (`#202329`, `#3c3e44` y `#97ce4c`).
* **JavaScript (Vanilla):** Lógica de filtrado, manejo del DOM, eventos y consumo de datos.
* **Datos / API:** Estructurado en base a la [Rick and Morty API](https://rickandmortyapi.com).

---

## 📂 Estructura de los Datos

El proyecto organiza la información en tres categorías principales:

1. **Personajes:** ID, nombre, estado, especie, origen, ubicación actual e imagen.
2. **Ubicaciones:** ID, nombre, tipo (Planeta, Estación espacial, Microverso), dimensión y cantidad de residentes.
3. **Episodios:** ID, nombre, fecha de emisión, código de temporada/episodio (ej. `S01E01`) y cantidad de personajes.

---

## 🚀 Cómo ejecutarlo localmente

1. Clona este repositorio en tu computadora:
   ```bash
   git clone https://github.com/juanespecheet32-12/Pagina-APIs-Proyecto-Informatico-II.git
   ```
2. Entra a la carpeta del proyecto:
   ```bash
   cd tu-repositorio
   ```
3. Abre el archivo `index.html` directamente en tu navegador favorito (o usa una extensión como *Live Server* en VS Code).

---

Hecho con 🧪 y viajes interdimensionales.
