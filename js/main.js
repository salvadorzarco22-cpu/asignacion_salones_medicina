/* ==========================================================================
   main.js - Inicialización, navegación, gestión de periodo y eventos globales
   ========================================================================== */

(function (global) {
  'use strict';

  const AppSalones = global.AppSalones || (global.AppSalones = {});

  let indicadorVersionEl = null;
  let estadoGuardadoEl = null;
  let avisoRespaldoEl = null;
  let textoAvisoRespaldoEl = null;

  // Modal de periodo / nuevo semestre
  let modalVersionEl = null;
  let campoNombreVersionEl = null;
  let formVersionEl = null;

  function inicializarAplicacion() {
    indicadorVersionEl = document.getElementById('indicador-version');
    estadoGuardadoEl = document.getElementById('estado-guardado');
    avisoRespaldoEl = document.getElementById('aviso-respaldo');
    textoAvisoRespaldoEl = document.getElementById('texto-aviso-respaldo');

    modalVersionEl = document.getElementById('modal-version');
    campoNombreVersionEl = document.getElementById('campo-nombre-version');
    formVersionEl = document.getElementById('form-version');

    // Cargar datos guardados en esta computadora si existen
    AppSalones.Estado.cargarDesdeRespaldoLocal();
    AppSalones.Estado.inicializarPersistenciaLocal();

    if (!AppSalones.Estado.datos.almacenamientoDisponible && avisoRespaldoEl && textoAvisoRespaldoEl) {
      textoAvisoRespaldoEl.textContent =
        'Aviso: Este navegador no permite el guardado automático local (posiblemente está en modo incógnito o restringido). Abre la aplicación en una ventana normal de Chrome o Edge para conservar tus cambios.';
      avisoRespaldoEl.classList.add('aviso-respaldo-alerta');
      avisoRespaldoEl.classList.remove('oculto');
    }

    // Inicializar vistas
    AppSalones.VistaMapa.inicializar();
    AppSalones.VistaHorario.inicializar();
    AppSalones.VistaGeneral.inicializar();

    conectarEventosGlobales();

    // Suscribir actualización reactiva de toda la interfaz
    AppSalones.Estado.suscribir(actualizarInterfazCompleta);
    actualizarInterfazCompleta();
  }

  function conectarEventosGlobales() {
    // Navegación por pestañas
    const pestanas = document.querySelectorAll('.pestana');
    pestanas.forEach(function (btn) {
      btn.addEventListener('click', function () {
        AppSalones.Estado.cambiarVista(btn.getAttribute('data-vista'));
      });
    });

    // Ocultar aviso si aparece
    const btnCerrarAviso = document.getElementById('btn-cerrar-aviso-respaldo');
    if (btnCerrarAviso && avisoRespaldoEl) {
      btnCerrarAviso.addEventListener('click', function () {
        avisoRespaldoEl.classList.add('oculto');
      });
    }

    // Botón para cambiar periodo o iniciar semestre en blanco
    const btnGestionarPeriodo = document.getElementById('btn-gestionar-periodo');
    if (btnGestionarPeriodo) {
      btnGestionarPeriodo.addEventListener('click', abrirModalPeriodo);
    }

    // Botones de impresión
    const btnImprimirSalon = document.getElementById('btn-imprimir-salon');
    const btnImprimirTodos = document.getElementById('btn-imprimir-todos');

    if (btnImprimirSalon) {
      btnImprimirSalon.addEventListener('click', AppSalones.Impresion.imprimirSalonActual);
    }
    if (btnImprimirTodos) {
      btnImprimirTodos.addEventListener('click', AppSalones.Impresion.imprimirTodosLosSalones);
    }

    // Modal de periodo
    const btnCerrarVersion = document.getElementById('btn-cerrar-modal-version');
    const btnCancelarVersion = document.getElementById('btn-cancelar-version');

    if (btnCerrarVersion) btnCerrarVersion.addEventListener('click', cerrarModalPeriodo);
    if (btnCancelarVersion) btnCancelarVersion.addEventListener('click', cerrarModalPeriodo);
    if (modalVersionEl) {
      modalVersionEl.addEventListener('click', function (evento) {
        if (evento.target === modalVersionEl) cerrarModalPeriodo();
      });
    }
    if (formVersionEl) {
      formVersionEl.addEventListener('submit', confirmarModalPeriodo);
    }

    // Tecla Escape cierra modales abiertos
    document.addEventListener('keydown', function (evento) {
      if (evento.key === 'Escape') {
        AppSalones.VistaHorario.cerrarModalClase();
        cerrarModalPeriodo();
      }
    });
  }

  function abrirModalPeriodo() {
    if (!modalVersionEl || !campoNombreVersionEl) return;
    const estado = AppSalones.Estado.datos;

    campoNombreVersionEl.value = estado.version || '2027-A';
    const radioConservar = formVersionEl
      ? formVersionEl.querySelector('input[name="modo-periodo"][value="conservar"]')
      : null;
    if (radioConservar) {
      radioConservar.checked = true;
    }

    modalVersionEl.classList.remove('oculto');
    campoNombreVersionEl.focus();
    campoNombreVersionEl.select();
  }

  function cerrarModalPeriodo() {
    if (modalVersionEl) modalVersionEl.classList.add('oculto');
  }

  function confirmarModalPeriodo(evento) {
    evento.preventDefault();
    const nuevoPeriodo = String(campoNombreVersionEl.value || '').trim();
    if (!nuevoPeriodo) {
      mostrarNotificacion('Escribe un nombre para el periodo o semestre.', 'error');
      return;
    }

    const radioSeleccionado = formVersionEl
      ? formVersionEl.querySelector('input[name="modo-periodo"]:checked')
      : null;
    const limpiarClases = Boolean(radioSeleccionado && radioSeleccionado.value === 'limpiar');
    const totalClases = AppSalones.Estado.datos.clases.length;

    if (limpiarClases && totalClases > 0) {
      const confirmado = global.confirm(
        '¿Estás segura de borrar las ' + totalClases + ' clase(s) actuales para iniciar el semestre "' +
        nuevoPeriodo + '" en blanco? Esta acción no se puede deshacer.'
      );
      if (!confirmado) return;
    }

    AppSalones.Estado.configurarPeriodo(nuevoPeriodo, limpiarClases);
    cerrarModalPeriodo();

    if (limpiarClases) {
      mostrarNotificacion('Semestre "' + nuevoPeriodo + '" iniciado en blanco y guardado en este equipo.', 'exito');
    } else {
      mostrarNotificacion('Periodo actualizado a "' + nuevoPeriodo + '".', 'exito');
    }
  }

  function formatearHoraGuardado(isoFecha) {
    if (!isoFecha) return '';
    const fecha = new Date(isoFecha);
    if (Number.isNaN(fecha.getTime())) return '';
    return fecha.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
  }

  function actualizarInterfazCompleta() {
    const estado = AppSalones.Estado.datos;

    // Indicadores superiores
    if (indicadorVersionEl) {
      indicadorVersionEl.textContent = estado.version;
    }
    if (estadoGuardadoEl) {
      if (!estado.almacenamientoDisponible) {
        estadoGuardadoEl.textContent = 'Sin guardado local en esta ventana';
        estadoGuardadoEl.className = 'estado-guardado estado-pendiente';
      } else if (estado.clases.length > 0) {
        const horaTexto = formatearHoraGuardado(estado.ultimaModificacion);
        estadoGuardadoEl.textContent = horaTexto
          ? 'Guardado en este equipo · ' + horaTexto
          : 'Guardado automáticamente en este equipo';
        estadoGuardadoEl.className = 'estado-guardado estado-limpio';
      } else {
        estadoGuardadoEl.textContent = 'Guardado automático en este equipo';
        estadoGuardadoEl.className = 'estado-guardado estado-limpio';
      }
    }

    // Pestañas y secciones visibles
    const pestanas = document.querySelectorAll('.pestana');
    pestanas.forEach(function (btn) {
      const esActiva = btn.getAttribute('data-vista') === estado.vistaActiva;
      btn.classList.toggle('activa', esActiva);
      btn.setAttribute('aria-selected', esActiva ? 'true' : 'false');
    });

    const vistas = {
      mapa: document.getElementById('vista-mapa'),
      horario: document.getElementById('vista-horario'),
      general: document.getElementById('vista-general')
    };
    Object.keys(vistas).forEach(function (clave) {
      if (vistas[clave]) {
        vistas[clave].classList.toggle('activa', clave === estado.vistaActiva);
      }
    });

    // Actualizar autocompletado y vistas
    AppSalones.Validaciones.actualizarAutocompletado(estado.clases);
    AppSalones.VistaMapa.actualizar();
    AppSalones.VistaHorario.actualizar();
    AppSalones.VistaGeneral.actualizar();
  }

  function mostrarNotificacion(mensaje, tipo) {
    const contenedor = document.getElementById('contenedor-notificaciones');
    if (!contenedor) return;

    const aviso = document.createElement('div');
    aviso.className = 'notificacion ' + (tipo || 'exito');
    aviso.textContent = mensaje;
    contenedor.appendChild(aviso);

    setTimeout(function () {
      if (aviso.parentNode) {
        aviso.parentNode.removeChild(aviso);
      }
    }, 3600);
  }

  AppSalones.Main = {
    mostrarNotificacion: mostrarNotificacion
  };

  document.addEventListener('DOMContentLoaded', inicializarAplicacion);
})(window);
