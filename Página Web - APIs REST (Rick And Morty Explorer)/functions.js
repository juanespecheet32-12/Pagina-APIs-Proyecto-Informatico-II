const contenedor = document.getElementById('contenedor');
    const mensaje = document.getElementById('mensaje');
    const contador = document.getElementById('contador');
    const buscador = document.getElementById('buscador');
    const filtroEstado = document.getElementById('filtroEstado');
    const filtroEspecie = document.getElementById('filtroEspecie');
    const btnAleatorio = document.getElementById('btnAleatorio');
    const btnLimpiar = document.getElementById('btnLimpiar');
    const controlesPersonajes = document.getElementById('controlesPersonajes');
    const tabBtns = document.querySelectorAll('.tab-btn');
    const modal = document.getElementById('modal');
    const modalContenido = document.getElementById('modalContenido');

    let baseDatos = { personajes: [], ubicaciones: [], episodios: [] };
    let pestanaActual = 'personajes';

    async function iniciar() {
      mensaje.textContent = 'Cargando datos...';
      try {
        const res = await fetch('./datos.json');
        if (!res.ok) throw new Error('No se encontró datos.json');
        baseDatos = await res.json();
        
        cargarOpcionesEspecie();
        renderizar();
      } catch (err) {
        mensaje.textContent = 'Error: ' + err.message;
      }
    }

    function cargarOpcionesEspecie() {
      const especiesUnicas = [...new Set(baseDatos.personajes.map(p => p.species))];
      especiesUnicas.forEach(esp => {
        const opcion = document.createElement('option');
        opcion.value = esp.toLowerCase();
        opcion.textContent = esp;
        filtroEspecie.appendChild(opcion);
      });
    }

    // Genera una imagen SVG limpia y sin errores de comillas
    function crearImagenConRespaldo(url, nombre) {
      const img = document.createElement('img');
      img.src = url;
      img.alt = nombre;

      img.addEventListener('error', () => {
        const iniciales = nombre
          .split(' ')
          .map(palabra => palabra.charAt(0))
          .join('')
          .slice(0, 2)
          .toUpperCase();

        const svg = `
          <svg xmlns="http://w3.org" width="300" height="240" viewBox="0 0 300 240">
            <rect width="300" height="240" fill="#2b2d33"/>
            <circle cx="150" cy="100" r="45" fill="#97ce4c"/>
            <text x="150" y="114" font-family="sans-serif" font-size="34" font-weight="bold" fill="#202329" text-anchor="middle">${iniciales}</text>
            <text x="150" y="185" font-family="sans-serif" font-size="16" fill="#ffffff" text-anchor="middle">${nombre.replace(/['"&<>]/g, '')}</text>
          </svg>
        `;
        img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      }, { once: true });

      return img;
    }

    function abrirModal(personaje) {
      modalContenido.innerHTML = '';

      const btnCerrar = document.createElement('button');
      btnCerrar.className = 'modal-cerrar';
      btnCerrar.textContent = '✕';
      btnCerrar.onclick = cerrarModal;

      const img = crearImagenConRespaldo(personaje.image, personaje.name);

      const info = document.createElement('div');
      info.className = 'info';
      info.innerHTML = `
        <span class="badge">ID #${personaje.id}</span>
        <h2>${personaje.name}</h2>
        <div class="estado">
          <span class="punto ${personaje.status}"></span>
          Estado: <strong>${personaje.status}</strong>
        </div>
        <div class="detalle">Especie: <span>${personaje.species}</span></div>
        <div class="detalle">Última ubicación: <span>${personaje.location.name}</span></div>
        <div class="detalle">Origen: <span>${personaje.origin.name}</span></div>
      `;

      modalContenido.appendChild(btnCerrar);
      modalContenido.appendChild(img);
      modalContenido.appendChild(info);
      modal.style.display = 'flex';
    }

    function cerrarModal() {
      modal.style.display = 'none';
    }

    modal.addEventListener('click', (e) => {
      if (e.target === modal) cerrarModal();
    });

    function renderizar() {
      contenedor.innerHTML = '';
      mensaje.textContent = '';

      if (pestanaActual === 'personajes') {
        controlesPersonajes.style.display = 'flex';
        const texto = buscador.value.trim().toLowerCase();
        const estado = filtroEstado.value.toLowerCase();
        const especie = filtroEspecie.value.toLowerCase();

        const filtrados = baseDatos.personajes.filter(p => {
          const coincideNombre = p.name.toLowerCase().includes(texto);
          const coincideEstado = estado === '' || p.status.toLowerCase() === estado;
          const coincideEspecie = especie === '' || p.species.toLowerCase() === especie;
          return coincideNombre && coincideEstado && coincideEspecie;
        });

        contador.textContent = `Mostrando ${filtrados.length} de ${baseDatos.personajes.length} personajes`;

        if (filtrados.length === 0) {
          mensaje.textContent = 'No hay personajes con esos filtros.';
          return;
        }

        filtrados.forEach(p => {
          const card = document.createElement('article');
          card.className = 'tarjeta';
          card.onclick = () => abrirModal(p);

          const img = crearImagenConRespaldo(p.image, p.name);

          const info = document.createElement('div');
          info.className = 'info';
          info.innerHTML = `
            <h2>${p.name}</h2>
            <div class="estado">
              <span class="punto ${p.status}"></span>
              ${p.status} - ${p.species}
            </div>
            <div class="detalle">Última ubicación: <span>${p.location.name}</span></div>
            <div class="detalle">Origen: <span>${p.origin.name}</span></div>
          `;

          card.appendChild(img);
          card.appendChild(info);
          contenedor.appendChild(card);
        });

      } else if (pestanaActual === 'ubicaciones') {
        controlesPersonajes.style.display = 'none';
        contador.textContent = `Mostrando ${baseDatos.ubicaciones.length} ubicaciones`;
        baseDatos.ubicaciones.forEach(u => {
          const card = document.createElement('article');
          card.className = 'tarjeta';
          card.style.cursor = 'default';
          card.innerHTML = `
            <div class="info">
              <span class="badge">${u.type}</span>
              <h2>${u.name}</h2>
              <div class="detalle">Dimensión: <span>${u.dimension}</span></div>
              <div class="detalle">Residentes registrados: <span>${u.residentCount} personajes</span></div>
            </div>
          `;
          contenedor.appendChild(card);
        });

      } else if (pestanaActual === 'episodios') {
        controlesPersonajes.style.display = 'none';
        contador.textContent = `Mostrando ${baseDatos.episodios.length} episodios`;
        baseDatos.episodios.forEach(ep => {
          const card = document.createElement('article');
          card.className = 'tarjeta';
          card.style.cursor = 'default';
          card.innerHTML = `
            <div class="info">
              <span class="badge">${ep.episode}</span>
              <h2>${ep.name}</h2>
              <div class="detalle">Fecha de emisión: <span>${ep.air_date}</span></div>
              <div class="detalle">Elenco: <span>${ep.characterCount} personajes</span></div>
            </div>
          `;
          contenedor.appendChild(card);
        });
      }
    }

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('activa'));
        btn.classList.add('activa');
        pestanaActual = btn.dataset.tab;
        renderizar();
      });
    });

    buscador.addEventListener('input', renderizar);
    filtroEstado.addEventListener('change', renderizar);
    filtroEspecie.addEventListener('change', renderizar);

    btnAleatorio.addEventListener('click', () => {
      if (baseDatos.personajes.length > 0) {
        const indice = Math.floor(Math.random() * baseDatos.personajes.length);
        abrirModal(baseDatos.personajes[indice]);
      }
    });

    btnLimpiar.addEventListener('click', () => {
      buscador.value = '';
      filtroEstado.value = '';
      filtroEspecie.value = '';
      renderizar();
    });

    iniciar();