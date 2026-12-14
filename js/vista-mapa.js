/* ==========================================================================
   vista-mapa.js - Interacción con el mapa SVG (clics, filtros y tooltips)
   ========================================================================== */

(function (global) {
  'use strict';

  const AppSalones = global.AppSalones || (global.AppSalones = {});

  let contenedorSvg = null;
  let tooltipEl = null;
  let buscadorEl = null;
  let filtroPisoEl = null;
  let resumenEl = null;

  function inicializar() {
    contenedorSvg = document.getElementById('contenedor-mapa-svg');
    tooltipEl = document.getElementById('tooltip-mapa');
    buscadorEl = document.getElementById('buscador-salon-mapa');
    filtroPisoEl = document.getElementById('filtro-piso-mapa');
    resumenEl = document.getElementById('resumen-mapa');

    if (!contenedorSvg) return;

    AppSalones.MapaSVG.renderizarMapaSVG(contenedorSvg);
    conectarEventosMapa();

    if (buscadorEl) {
      buscadorEl.addEventListener('input', aplicarFiltrosMapa);
    }
    if (filtroPisoEl) {
      filtroPisoEl.addEventListener('change', function () {
        sincronizarBotonesPiso(filtroPisoEl.value);
        aplicarFiltrosMapa();
      });
    }

    const botonesPiso = document.querySelectorAll('.btn-piso-rapido');
    botonesPiso.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const piso = btn.getAttribute('data-piso') || 'todos';
        if (filtroPisoEl) {
          filtroPisoEl.value = piso;
        }
        sincronizarBotonesPiso(piso);
        aplicarFiltrosMapa();
      });
    });

    actualizar();
  }

  function sincronizarBotonesPiso(pisoActivo) {
    const botonesPiso = document.querySelectorAll('.btn-piso-rapido');
    botonesPiso.forEach(function (btn) {
      btn.classList.toggle('activo', btn.getAttribute('data-piso') === pisoActivo);
    });
  }

  function conectarEventosMapa() {
    const nodos = contenedorSvg.querySelectorAll('.salon-interactivo');
    nodos.forEach(function (nodo) {
      const salonId = nodo.getAttribute('data-salon-id');

      nodo.addEventListener('click', function () {
        abrirSalonDesdeMapa(salonId);
      });

      nodo.addEventListener('keydown', function (evento) {
        if (evento.key === 'Enter' || evento.key === ' ') {
          evento.preventDefault();
          abrirSalonDesdeMapa(salonId);
        }
      });

      nodo.addEventListener('mouseenter', function (evento) {
        mostrarTooltip(salonId, evento);
      });

      nodo.addEventListener('mousemove', function (evento) {
        posicionarTooltip(evento);
      });

      nodo.addEventListener('mouseleave', ocultarTooltip);
    });
  }

  function abrirSalonDesdeMapa(salonId) {
    ocultarTooltip();
    AppSalones.Estado.seleccionarSalon(salonId);
    AppSalones.Estado.cambiarVista('horario');
  }

  function mostrarTooltip(salonId, evento) {
    if (!tooltipEl) return;
    const Config = AppSalones.Config;
    const salon = Config.obtenerSalonPorId(salonId);
    if (!salon) return;

    const stats = AppSalones.Estado.obtenerEstadisticasPorSalon()[salonId] || {
      total: 0,
      horas: 0,
      licenciaturas: []
    };

    const etiquetasLic = stats.licenciaturas.map(function (clave) {
      return Config.obtenerLicenciatura(clave).etiqueta;
    });

    const detalleLic = etiquetasLic.length > 0
      ? 'Licenciaturas: ' + etiquetasLic.join(', ')
      : 'Sin clases asignadas';

    const htmlForo = salon.foro
      ? '<br><span class="tooltip-foro">' + Config.escaparHtml(salon.foro) + '</span>'
      : '';

    tooltipEl.innerHTML =
      '<strong>' + Config.escaparHtml(salon.nombre) + '</strong><br>' +
      '<span>' + Config.escaparHtml(salon.edificio + ' · ' + salon.piso) + '</span><br>' +
      '<span>Clases: <strong>' + stats.total + '</strong> (' + stats.horas + ' h/sem)</span><br>' +
      '<span>' + Config.escaparHtml(detalleLic) + '</span>' +
      htmlForo;

    tooltipEl.classList.remove('oculto');
    posicionarTooltip(evento);
  }

  function posicionarTooltip(evento) {
    if (!tooltipEl || tooltipEl.classList.contains('oculto')) return;
    const margen = 14;
    const anchoVentana = global.innerWidth;
    const altoVentana = global.innerHeight;
    const rect = tooltipEl.getBoundingClientRect();

    let x = evento.clientX + margen;
    let y = evento.clientY + margen;

    if (x + rect.width > anchoVentana - 8) {
      x = evento.clientX - rect.width - margen;
    }
    if (y + rect.height > altoVentana - 8) {
      y = evento.clientY - rect.height - margen;
    }

    tooltipEl.style.left = Math.max(8, x) + 'px';
    tooltipEl.style.top = Math.max(8, y) + 'px';
  }

  function ocultarTooltip() {
    if (!tooltipEl) return;
    tooltipEl.classList.add('oculto');
  }

  function aplicarFiltrosMapa() {
    if (!contenedorSvg) return;
    const Config = AppSalones.Config;
    const textoBusqueda = Config.normalizarTexto(buscadorEl ? buscadorEl.value : '');
    const pisoFiltro = filtroPisoEl ? filtroPisoEl.value : 'todos';

    const nodos = contenedorSvg.querySelectorAll('.salon-interactivo');
    nodos.forEach(function (nodo) {
      const salonId = nodo.getAttribute('data-salon-id');
      const salon = Config.obtenerSalonPorId(salonId);
      if (!salon) return;

      const coincidePiso = pisoFiltro === 'todos' || salon.piso === pisoFiltro;
      const coincideTexto = !textoBusqueda ||
        Config.normalizarTexto(salon.nombre).indexOf(textoBusqueda) !== -1 ||
        Config.normalizarTexto(salon.piso).indexOf(textoBusqueda) !== -1;

      nodo.classList.toggle('atenuado', !(coincidePiso && coincideTexto));
    });
  }

  function actualizar() {
    if (!contenedorSvg) return;
    const statsPorSalon = AppSalones.Estado.obtenerEstadisticasPorSalon();
    const salonActual = AppSalones.Estado.datos.salonSeleccionado;

    AppSalones.MapaSVG.actualizarInsigniasMapa(contenedorSvg, statsPorSalon, salonActual);
    aplicarFiltrosMapa();

    if (resumenEl) {
      const totalSalones = AppSalones.Config.SALONES.length;
      let salonesConClase = 0;
      Object.keys(statsPorSalon).forEach(function (id) {
        if (statsPorSalon[id].total > 0) salonesConClase += 1;
      });
      const totalClases = AppSalones.Estado.datos.clases.length;
      resumenEl.textContent = salonesConClase + ' de ' + totalSalones + ' salones ocupados · ' + totalClases + ' clases registradas';
    }
  }

  AppSalones.VistaMapa = {
    inicializar: inicializar,
    actualizar: actualizar
  };
})(window);
