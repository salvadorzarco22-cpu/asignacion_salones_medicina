/* ==========================================================================
   vista-general.js - Tabla consolidada de todos los salones y filtros
   ========================================================================== */

(function (global) {
  'use strict';

  const AppSalones = global.AppSalones || (global.AppSalones = {});

  let resumenEl = null;
  let filtroSalonEl = null;
  let filtroDiaEl = null;
  let filtroLicEl = null;
  let filtroMaestroEl = null;
  let filtroMateriaEl = null;
  let contadorEl = null;
  let cuerpoTablaEl = null;

  function inicializar() {
    resumenEl = document.getElementById('resumen-vista-general');
    filtroSalonEl = document.getElementById('filtro-general-salon');
    filtroDiaEl = document.getElementById('filtro-general-dia');
    filtroLicEl = document.getElementById('filtro-general-licenciatura');
    filtroMaestroEl = document.getElementById('filtro-general-maestro');
    filtroMateriaEl = document.getElementById('filtro-general-materia');
    contadorEl = document.getElementById('contador-resultados-general');
    cuerpoTablaEl = document.getElementById('cuerpo-tabla-general');

    poblarFiltros();
    conectarEventos();
    actualizar();
  }

  function poblarFiltros() {
    const Config = AppSalones.Config;
    Config.llenarSelectorSalones(filtroSalonEl, true);

    if (filtroDiaEl) {
      filtroDiaEl.innerHTML = '<option value="todos">Todos los días</option>';
      Config.DIAS_SEMANA.forEach(function (dia) {
        const opt = document.createElement('option');
        opt.value = dia;
        opt.textContent = dia;
        filtroDiaEl.appendChild(opt);
      });
    }
  }

  function conectarEventos() {
    const btnLimpiar = document.getElementById('btn-limpiar-filtros-general');
    [filtroSalonEl, filtroDiaEl, filtroLicEl].forEach(function (el) {
      if (el) el.addEventListener('change', actualizar);
    });
    [filtroMaestroEl, filtroMateriaEl].forEach(function (el) {
      if (el) el.addEventListener('input', actualizar);
    });

    if (btnLimpiar) {
      btnLimpiar.addEventListener('click', function () {
        if (filtroSalonEl) filtroSalonEl.value = 'todos';
        if (filtroDiaEl) filtroDiaEl.value = 'todos';
        if (filtroLicEl) filtroLicEl.value = 'todas';
        if (filtroMaestroEl) filtroMaestroEl.value = '';
        if (filtroMateriaEl) filtroMateriaEl.value = '';
        actualizar();
      });
    }
  }

  function obtenerClasesFiltradas() {
    const Config = AppSalones.Config;
    const clases = AppSalones.Estado.datos.clases.slice();

    const salonFiltro = filtroSalonEl ? filtroSalonEl.value : 'todos';
    const diaFiltro = filtroDiaEl ? filtroDiaEl.value : 'todos';
    const licFiltro = filtroLicEl ? filtroLicEl.value : 'todas';
    const maestroFiltro = Config.normalizarTexto(filtroMaestroEl ? filtroMaestroEl.value : '');
    const materiaFiltro = Config.normalizarTexto(filtroMateriaEl ? filtroMateriaEl.value : '');

    const filtradas = clases.filter(function (c) {
      if (salonFiltro !== 'todos' && c.salonId !== salonFiltro) return false;
      if (diaFiltro !== 'todos' && c.dia !== diaFiltro) return false;
      if (licFiltro !== 'todas' && c.licenciatura !== licFiltro) return false;
      if (maestroFiltro && Config.normalizarTexto(c.maestro).indexOf(maestroFiltro) === -1) return false;
      if (materiaFiltro && Config.normalizarTexto(c.materia).indexOf(materiaFiltro) === -1) return false;
      return true;
    });

    filtradas.sort(function (a, b) {
      const ordenDia = Config.DIAS_SEMANA.indexOf(a.dia) - Config.DIAS_SEMANA.indexOf(b.dia);
      if (ordenDia !== 0) return ordenDia;

      const ordenHora = Config.horaAMinutos(a.horaInicio) - Config.horaAMinutos(b.horaInicio);
      if (ordenHora !== 0) return ordenHora;

      const sA = Config.obtenerSalonPorId(a.salonId);
      const sB = Config.obtenerSalonPorId(b.salonId);
      return (sA ? sA.nombre : a.salonId).localeCompare(sB ? sB.nombre : b.salonId, 'es');
    });

    return filtradas;
  }

  function renderizarResumen() {
    if (!resumenEl) return;
    const Config = AppSalones.Config;
    const todas = AppSalones.Estado.datos.clases;
    const stats = AppSalones.Estado.obtenerEstadisticasPorSalon();

    let salonesOcupados = 0;
    Object.keys(stats).forEach(function (id) {
      if (stats[id].total > 0) salonesOcupados += 1;
    });

    const conteoLic = { medicina: 0, nutricion: 0, bioingenieria: 0 };
    todas.forEach(function (c) {
      if (conteoLic[c.licenciatura] !== undefined) {
        conteoLic[c.licenciatura] += 1;
      }
    });

    const tarjetas = [
      { etiqueta: 'Clases registradas', valor: todas.length, claseKpi: 'kpi-total' },
      { etiqueta: 'Salones con horario', valor: salonesOcupados + ' / ' + Config.SALONES.length, claseKpi: 'kpi-salones' },
      { etiqueta: 'Médico Cirujano (MED)', valor: conteoLic.medicina, claseKpi: 'kpi-med' },
      { etiqueta: 'Nutrición (NUT)', valor: conteoLic.nutricion, claseKpi: 'kpi-nut' },
      { etiqueta: 'Bioingeniería (BIO)', valor: conteoLic.bioingenieria, claseKpi: 'kpi-bio' }
    ];

    resumenEl.innerHTML = tarjetas.map(function (t) {
      return (
        '<div class="tarjeta-estadistica ' + t.claseKpi + '">' +
          '<div class="tarjeta-estadistica-etiqueta">' + Config.escaparHtml(t.etiqueta) + '</div>' +
          '<div class="tarjeta-estadistica-valor">' + Config.escaparHtml(t.valor) + '</div>' +
        '</div>'
      );
    }).join('');
  }

  function actualizar() {
    renderizarResumen();
    if (!cuerpoTablaEl) return;

    const Config = AppSalones.Config;
    const clases = obtenerClasesFiltradas();

    if (contadorEl) {
      contadorEl.textContent = 'Mostrando ' + clases.length + ' clase(s) de ' + AppSalones.Estado.datos.clases.length + ' registradas.';
    }

    cuerpoTablaEl.innerHTML = '';

    if (clases.length === 0) {
      const filaVacia = document.createElement('tr');
      filaVacia.innerHTML =
        '<td colspan="8" class="celda-vacia-tabla">' +
          'No hay clases que coincidan con los filtros seleccionados.' +
        '</td>';
      cuerpoTablaEl.appendChild(filaVacia);
      return;
    }

    clases.forEach(function (clase) {
      const salon = Config.obtenerSalonPorId(clase.salonId);
      const lic = Config.obtenerLicenciatura(clase.licenciatura);
      const fila = document.createElement('tr');

      fila.innerHTML =
        '<td><strong>' + Config.escaparHtml(salon ? salon.nombre : clase.salonId) + '</strong></td>' +
        '<td>' + Config.escaparHtml(clase.dia) + '</td>' +
        '<td class="celda-horario-tabular">' + Config.escaparHtml(clase.horaInicio + '–' + clase.horaFin) + '</td>' +
        '<td><span class="etiqueta-licenciatura ' + lic.claseCss + '">' + Config.escaparHtml(lic.etiqueta) + '</span></td>' +
        '<td><strong>' + Config.escaparHtml(clase.materia) + '</strong></td>' +
        '<td>' + Config.escaparHtml(clase.maestro) + '</td>' +
        '<td>' + Config.escaparHtml(clase.grupo) + '</td>' +
        '<td class="celda-acciones-tabla"></td>';

      const celdaAcciones = fila.lastElementChild;

      const btnVer = document.createElement('button');
      btnVer.type = 'button';
      btnVer.className = 'btn btn-secundario btn-sm';
      btnVer.textContent = 'Ver salón';
      btnVer.style.marginRight = '6px';
      btnVer.addEventListener('click', function () {
        AppSalones.Estado.seleccionarSalon(clase.salonId);
        AppSalones.Estado.cambiarVista('horario');
      });

      const btnEditar = document.createElement('button');
      btnEditar.type = 'button';
      btnEditar.className = 'btn btn-secundario btn-sm';
      btnEditar.textContent = 'Editar';
      btnEditar.addEventListener('click', function () {
        AppSalones.VistaHorario.abrirModalEditarClase(clase);
      });

      celdaAcciones.appendChild(btnVer);
      celdaAcciones.appendChild(btnEditar);
      cuerpoTablaEl.appendChild(fila);
    });
  }

  AppSalones.VistaGeneral = {
    inicializar: inicializar,
    actualizar: actualizar
  };
})(window);
