/* ==========================================================================
   validaciones.js - Detección de choques y actualización de autocompletado
   ========================================================================== */

(function (global) {
  'use strict';

  const AppSalones = global.AppSalones || (global.AppSalones = {});

  function hayTraslapeHorario(inicioA, finA, inicioB, finB) {
    return inicioA < finB && finA > inicioB;
  }

  function validarClase(datosClase, todasLasClases, idExcluir) {
    const Config = AppSalones.Config;
    const errores = [];
    const advertencias = [];

    const salonId = String(datosClase.salonId || '').trim();
    const dia = String(datosClase.dia || '').trim();
    const horaInicio = String(datosClase.horaInicio || '').trim();
    const horaFin = String(datosClase.horaFin || '').trim();
    const materia = String(datosClase.materia || '').trim();
    const maestro = String(datosClase.maestro || '').trim();
    const grupo = String(datosClase.grupo || '').trim();
    const licenciatura = String(datosClase.licenciatura || '').trim();

    if (!salonId || !Config.obtenerSalonPorId(salonId)) {
      errores.push('Selecciona un salón válido.');
    }
    if (Config.DIAS_SEMANA.indexOf(dia) === -1) {
      errores.push('Selecciona un día válido de lunes a sábado.');
    }
    if (!materia) {
      errores.push('Captura el nombre de la materia.');
    }
    if (!maestro) {
      errores.push('Captura el nombre del maestro.');
    }
    if (!grupo) {
      errores.push('Captura el grupo.');
    }
    if (!Config.LICENCIATURAS[licenciatura]) {
      errores.push('Selecciona una licenciatura válida.');
    }

    const minInicio = Config.horaAMinutos(horaInicio);
    const minFin = Config.horaAMinutos(horaFin);

    if (Number.isNaN(minInicio) || Number.isNaN(minFin)) {
      errores.push('Selecciona una hora de inicio y una hora de fin válidas.');
    } else {
      if (minInicio < Config.HORA_INICIO_MINUTOS || minFin > Config.HORA_FIN_MINUTOS) {
        errores.push('El horario debe estar comprendido entre 07:00 y 19:00.');
      }
      if (minFin <= minInicio) {
        errores.push('La hora de fin debe ser posterior a la hora de inicio.');
      }
    }

    // Validación de choques contra las clases existentes
    if (!Number.isNaN(minInicio) && !Number.isNaN(minFin) && minFin > minInicio) {
      const maestroNorm = Config.normalizarTexto(maestro);
      const grupoNorm = Config.normalizarTexto(grupo);

      todasLasClases.forEach(function (otra) {
        if (idExcluir && otra.id === idExcluir) return;
        if (otra.dia !== dia) return;

        const otraIni = Config.horaAMinutos(otra.horaInicio);
        const otraFin = Config.horaAMinutos(otra.horaFin);
        if (Number.isNaN(otraIni) || Number.isNaN(otraFin)) return;

        if (!hayTraslapeHorario(minInicio, minFin, otraIni, otraFin)) return;

        const salonOtra = Config.obtenerSalonPorId(otra.salonId);
        const nombreSalonOtra = salonOtra ? salonOtra.nombre : otra.salonId;
        const rangoOtra = otra.horaInicio + '–' + otra.horaFin;

        // 1. Choque en el mismo salón (BLOQUEANTE)
        if (otra.salonId === salonId) {
          errores.push(
            'Choque en este salón (' + nombreSalonOtra + '): ya está asignada "' +
            otra.materia + '" (Grupo ' + otra.grupo + ', ' + otra.maestro + ') de ' + rangoOtra + '.'
          );
          return;
        }

        // 2. Choque de maestro en otro salón (ALERTA)
        if (maestroNorm && Config.normalizarTexto(otra.maestro) === maestroNorm) {
          advertencias.push(
            'Alerta de maestro: "' + otra.maestro + '" ya tiene clase en ' +
            nombreSalonOtra + ' (' + otra.materia + ', ' + rangoOtra + ').'
          );
        }

        // 3. Choque de grupo en otro salón (ALERTA)
        if (grupoNorm && Config.normalizarTexto(otra.grupo) === grupoNorm) {
          advertencias.push(
            'Alerta de grupo: el grupo "' + otra.grupo + '" ya tiene clase en ' +
            nombreSalonOtra + ' (' + otra.materia + ', ' + rangoOtra + ').'
          );
        }
      });
    }

    return {
      valido: errores.length === 0,
      errores: errores,
      advertencias: advertencias
    };
  }

  function llenarDatalist(idDatalist, valores) {
    const datalist = document.getElementById(idDatalist);
    if (!datalist) return;
    datalist.innerHTML = '';

    valores.forEach(function (valor) {
      const opcion = document.createElement('option');
      opcion.value = valor;
      datalist.appendChild(opcion);
    });
  }

  function obtenerValoresUnicosOrdenados(todasLasClases, propiedad) {
    const mapa = {};
    todasLasClases.forEach(function (clase) {
      const valor = String(clase[propiedad] || '').trim();
      if (!valor) return;
      const clave = AppSalones.Config.normalizarTexto(valor);
      if (!mapa[clave]) {
        mapa[clave] = valor;
      }
    });

    return Object.keys(mapa)
      .map(function (k) { return mapa[k]; })
      .sort(function (a, b) { return a.localeCompare(b, 'es'); });
  }

  function actualizarAutocompletado(todasLasClases) {
    llenarDatalist('lista-materias', obtenerValoresUnicosOrdenados(todasLasClases, 'materia'));
    llenarDatalist('lista-maestros', obtenerValoresUnicosOrdenados(todasLasClases, 'maestro'));
    llenarDatalist('lista-grupos', obtenerValoresUnicosOrdenados(todasLasClases, 'grupo'));
  }

  AppSalones.Validaciones = {
    hayTraslapeHorario: hayTraslapeHorario,
    validarClase: validarClase,
    actualizarAutocompletado: actualizarAutocompletado
  };
})(window);
