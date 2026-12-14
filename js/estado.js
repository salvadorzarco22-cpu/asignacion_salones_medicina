/* ==========================================================================
   estado.js - Estado global y guardado automático local en este equipo
   ========================================================================== */

(function (global) {
  'use strict';

  const AppSalones = global.AppSalones || (global.AppSalones = {});
  const CLAVE_RESPALDO = 'asignacion_salones_medicina_respaldo_v1';

  const estado = {
    version: '2027-A',
    ultimaModificacion: new Date().toISOString(),
    intervaloMinutos: 60,
    salonSeleccionado: 'aula-1',
    vistaActiva: 'mapa',
    almacenamientoDisponible: true,
    clases: []
  };

  const suscriptores = [];

  function suscribir(funcionEscucha) {
    if (typeof funcionEscucha === 'function') {
      suscriptores.push(funcionEscucha);
    }
  }

  function notificarCambio(origen) {
    suscriptores.forEach(function (fn) {
      try {
        fn(estado, origen);
      } catch (error) {
        console.error('Error al notificar cambio de estado:', error);
      }
    });
  }

  function generarIdClase() {
    return 'cls-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
  }

  function obtenerDocumentoSerializado() {
    return {
      sistema: 'asignacion_salones_medicina',
      version: estado.version,
      ultimaModificacion: estado.ultimaModificacion,
      intervaloMinutos: estado.intervaloMinutos,
      clases: estado.clases.map(function (c) {
        return {
          id: c.id,
          salonId: c.salonId,
          dia: c.dia,
          horaInicio: c.horaInicio,
          horaFin: c.horaFin,
          materia: c.materia,
          maestro: c.maestro,
          grupo: c.grupo,
          licenciatura: c.licenciatura
        };
      })
    };
  }

  function verificarAlmacenamientoLocal() {
    try {
      const clavePrueba = '__prueba_salones_local__';
      global.localStorage.setItem(clavePrueba, '1');
      global.localStorage.removeItem(clavePrueba);
      estado.almacenamientoDisponible = true;
      return true;
    } catch (error) {
      estado.almacenamientoDisponible = false;
      console.warn('localStorage no disponible en este navegador:', error);
      return false;
    }
  }

  function guardarEnRespaldoLocal() {
    try {
      const carga = {
        documento: obtenerDocumentoSerializado(),
        salonSeleccionado: estado.salonSeleccionado
      };
      global.localStorage.setItem(CLAVE_RESPALDO, JSON.stringify(carga));
      estado.almacenamientoDisponible = true;
      return true;
    } catch (error) {
      estado.almacenamientoDisponible = false;
      console.warn('No se pudo guardar en localStorage:', error);
      return false;
    }
  }

  function cargarDesdeRespaldoLocal() {
    try {
      const texto = global.localStorage.getItem(CLAVE_RESPALDO);
      if (!texto) {
        verificarAlmacenamientoLocal();
        return false;
      }
      const carga = JSON.parse(texto);
      if (!carga || !carga.documento || !Array.isArray(carga.documento.clases)) {
        return false;
      }

      estado.version = String(carga.documento.version || '2027-A');
      estado.ultimaModificacion = carga.documento.ultimaModificacion || new Date().toISOString();
      estado.intervaloMinutos = carga.documento.intervaloMinutos === 30 ? 30 : 60;
      estado.clases = carga.documento.clases;
      estado.salonSeleccionado = carga.salonSeleccionado || 'aula-1';
      verificarAlmacenamientoLocal();
      return true;
    } catch (error) {
      estado.almacenamientoDisponible = false;
      console.warn('No se pudo leer el almacenamiento local:', error);
      return false;
    }
  }

  function registrarCambioLocal(origen) {
    estado.ultimaModificacion = new Date().toISOString();
    guardarEnRespaldoLocal();
    notificarCambio(origen || 'edicion');
  }

  function agregarClase(datosClase) {
    const nueva = {
      id: generarIdClase(),
      salonId: datosClase.salonId,
      dia: datosClase.dia,
      horaInicio: datosClase.horaInicio,
      horaFin: datosClase.horaFin,
      materia: String(datosClase.materia || '').trim(),
      maestro: String(datosClase.maestro || '').trim(),
      grupo: String(datosClase.grupo || '').trim(),
      licenciatura: datosClase.licenciatura
    };
    estado.clases.push(nueva);
    registrarCambioLocal('agregar-clase');
    return nueva;
  }

  function actualizarClase(idClase, datosClase) {
    const indice = estado.clases.findIndex(function (c) { return c.id === idClase; });
    if (indice === -1) return null;

    estado.clases[indice] = {
      id: idClase,
      salonId: datosClase.salonId,
      dia: datosClase.dia,
      horaInicio: datosClase.horaInicio,
      horaFin: datosClase.horaFin,
      materia: String(datosClase.materia || '').trim(),
      maestro: String(datosClase.maestro || '').trim(),
      grupo: String(datosClase.grupo || '').trim(),
      licenciatura: datosClase.licenciatura
    };
    registrarCambioLocal('actualizar-clase');
    return estado.clases[indice];
  }

  function eliminarClase(idClase) {
    const longitudAnterior = estado.clases.length;
    estado.clases = estado.clases.filter(function (c) { return c.id !== idClase; });
    if (estado.clases.length !== longitudAnterior) {
      registrarCambioLocal('eliminar-clase');
      return true;
    }
    return false;
  }

  function configurarPeriodo(nuevoPeriodo, limpiarClases) {
    const periodoLimpio = String(nuevoPeriodo || '').trim() || '2027-A';
    estado.version = periodoLimpio;
    if (limpiarClases) {
      estado.clases = [];
    }
    estado.ultimaModificacion = new Date().toISOString();
    guardarEnRespaldoLocal();
    notificarCambio(limpiarClases ? 'nuevo-semestre' : 'cambiar-periodo');
  }

  function seleccionarSalon(salonId) {
    if (!AppSalones.Config.obtenerSalonPorId(salonId)) return;
    estado.salonSeleccionado = salonId;
    guardarEnRespaldoLocal();
    notificarCambio('seleccionar-salon');
  }

  function cambiarVista(vista) {
    estado.vistaActiva = vista;
    notificarCambio('cambiar-vista');
  }

  function cambiarIntervalo(minutos) {
    estado.intervaloMinutos = Number(minutos) === 30 ? 30 : 60;
    guardarEnRespaldoLocal();
    notificarCambio('cambiar-intervalo');
  }

  function obtenerClasesPorSalon(salonId) {
    return estado.clases.filter(function (c) { return c.salonId === salonId; });
  }

  function obtenerEstadisticasPorSalon() {
    const mapa = {};
    AppSalones.Config.SALONES.forEach(function (salon) {
      mapa[salon.id] = { total: 0, horas: 0, licenciaturas: [] };
    });

    estado.clases.forEach(function (clase) {
      if (!mapa[clase.salonId]) return;
      const item = mapa[clase.salonId];
      item.total += 1;
      const ini = AppSalones.Config.horaAMinutos(clase.horaInicio);
      const fin = AppSalones.Config.horaAMinutos(clase.horaFin);
      if (!Number.isNaN(ini) && !Number.isNaN(fin) && fin > ini) {
        item.horas += (fin - ini) / 60;
      }
      if (item.licenciaturas.indexOf(clase.licenciatura) === -1) {
        item.licenciaturas.push(clase.licenciatura);
      }
    });

    return mapa;
  }

  function inicializarPersistenciaLocal() {
    // Sincronizar automáticamente si se abre otra pestaña en la misma computadora
    global.addEventListener('storage', function (evento) {
      if (evento.key === CLAVE_RESPALDO && cargarDesdeRespaldoLocal()) {
        notificarCambio('sincronizacion-local');
      }
    });

    // Asegurar guardado antes de cerrar o ocultar la pestaña sin mostrar advertencias
    global.addEventListener('pagehide', function () {
      try {
        if (estado.clases.length > 0 || global.localStorage.getItem(CLAVE_RESPALDO)) {
          guardarEnRespaldoLocal();
        }
      } catch (error) {
        // Ignorar si localStorage no está disponible
      }
    });
  }

  AppSalones.Estado = {
    datos: estado,
    suscribir: suscribir,
    notificarCambio: notificarCambio,
    obtenerDocumentoSerializado: obtenerDocumentoSerializado,
    cargarDesdeRespaldoLocal: cargarDesdeRespaldoLocal,
    guardarEnRespaldoLocal: guardarEnRespaldoLocal,
    agregarClase: agregarClase,
    actualizarClase: actualizarClase,
    eliminarClase: eliminarClase,
    configurarPeriodo: configurarPeriodo,
    seleccionarSalon: seleccionarSalon,
    cambiarVista: cambiarVista,
    cambiarIntervalo: cambiarIntervalo,
    obtenerClasesPorSalon: obtenerClasesPorSalon,
    obtenerEstadisticasPorSalon: obtenerEstadisticasPorSalon,
    inicializarPersistenciaLocal: inicializarPersistenciaLocal
  };
})(window);
