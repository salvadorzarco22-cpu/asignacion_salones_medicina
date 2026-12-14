/* ==========================================================================
   config.js - Catálogo de salones, días, horarios y licenciaturas
   ========================================================================== */

(function (global) {
  'use strict';

  const AppSalones = global.AppSalones || (global.AppSalones = {});

  const DIAS_SEMANA = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

  const HORA_INICIO_MINUTOS = 7 * 60;  // 07:00
  const HORA_FIN_MINUTOS = 19 * 60;    // 19:00
  const PASO_CAPTURA_MINUTOS = 30;     // Captura en bloques mínimos de 30 minutos

  const LICENCIATURAS = {
    medicina: {
      clave: 'medicina',
      nombre: 'Médico Cirujano',
      etiqueta: 'MED',
      color: '#b58500',
      claseCss: 'lic-medicina'
    },
    nutricion: {
      clave: 'nutricion',
      nombre: 'Nutrición',
      etiqueta: 'NUT',
      color: '#16794b',
      claseCss: 'lic-nutricion'
    },
    bioingenieria: {
      clave: 'bioingenieria',
      nombre: 'Bioingeniería Médica',
      etiqueta: 'BIO',
      color: '#1565c0',
      claseCss: 'lic-bioingenieria'
    }
  };

  // Catálogo completo sincronizado con los 35 espacios del plano edificio_B_actualizado.svg
  const SALONES = [
    // Edificio B - Planta Baja
    { id: 'auditorio-gen74', nombre: 'Auditorio “Generación 74”', edificio: 'Edificio B', piso: 'Planta Baja', tipo: 'Auditorio', foro: 'Foro grande' },
    { id: 'auditorio-mejia-rosas', nombre: 'Auditorio “Dr. José Mejía Rosas”', edificio: 'Edificio B', piso: 'Planta Baja', tipo: 'Auditorio', foro: 'Foro grande' },
    { id: 'aula-1', nombre: 'Aula 1', edificio: 'Edificio B', piso: 'Planta Baja', tipo: 'Aula', foro: 'Foro grande' },
    { id: 'aula-2', nombre: 'Aula 2', edificio: 'Edificio B', piso: 'Planta Baja', tipo: 'Aula', foro: 'Foro grande' },
    { id: 'aula-3', nombre: 'Aula 3', edificio: 'Edificio B', piso: 'Planta Baja', tipo: 'Aula', foro: 'Foro grande' },
    { id: 'aula-4', nombre: 'Aula 4', edificio: 'Edificio B', piso: 'Planta Baja', tipo: 'Aula', foro: 'Foro grande' },
    { id: 'aula-5', nombre: 'Aula 5', edificio: 'Edificio B', piso: 'Planta Baja', tipo: 'Aula', foro: 'Foro grande' },

    // Edificio B - Primer Piso
    { id: 'aula-digital-1', nombre: 'Aula Digital 1', edificio: 'Edificio B', piso: 'Primer Piso', tipo: 'Aula Digital', foro: 'Foro mediano' },
    { id: 'aula-digital-2', nombre: 'Aula Digital 2', edificio: 'Edificio B', piso: 'Primer Piso', tipo: 'Aula Digital', foro: 'Foro mediano' },
    { id: 'aula-digital-3', nombre: 'Aula Digital 3', edificio: 'Edificio B', piso: 'Primer Piso', tipo: 'Aula Digital', foro: 'Foro mediano' },
    { id: 'aula-6b', nombre: 'Aula 6B', edificio: 'Edificio B', piso: 'Primer Piso', tipo: 'Aula', foro: 'Foro pequeño' },
    { id: 'aula-6', nombre: 'Aula 6', edificio: 'Edificio B', piso: 'Primer Piso', tipo: 'Aula', foro: 'Foro pequeño' },
    { id: 'aula-7', nombre: 'Aula 7', edificio: 'Edificio B', piso: 'Primer Piso', tipo: 'Aula', foro: 'Foro pequeño' },
    { id: 'aula-8', nombre: 'Aula 8', edificio: 'Edificio B', piso: 'Primer Piso', tipo: 'Aula', foro: 'Foro grande' },
    { id: 'aula-9', nombre: 'Aula 9', edificio: 'Edificio B', piso: 'Primer Piso', tipo: 'Aula', foro: 'Foro mediano' },
    { id: 'aula-10', nombre: 'Aula 10', edificio: 'Edificio B', piso: 'Primer Piso', tipo: 'Aula', foro: 'Foro mediano' },
    { id: 'aula-11', nombre: 'Aula 11', edificio: 'Edificio B', piso: 'Primer Piso', tipo: 'Aula', foro: 'Foro mediano' },
    { id: 'aula-12', nombre: 'Aula 12', edificio: 'Edificio B', piso: 'Primer Piso', tipo: 'Aula', foro: 'Foro mediano' },

    // Edificio B - Segundo Piso
    { id: 'aula-13', nombre: 'Aula 13', edificio: 'Edificio B', piso: 'Segundo Piso', tipo: 'Aula', foro: 'Foro pequeño' },
    { id: 'aula-14', nombre: 'Aula 14', edificio: 'Edificio B', piso: 'Segundo Piso', tipo: 'Aula', foro: 'Foro pequeño' },
    { id: 'aula-15', nombre: 'Aula 15', edificio: 'Edificio B', piso: 'Segundo Piso', tipo: 'Aula', foro: 'Foro pequeño' },
    { id: 'aula-16', nombre: 'Aula 16', edificio: 'Edificio B', piso: 'Segundo Piso', tipo: 'Aula', foro: 'Foro pequeño' },
    { id: 'aula-17', nombre: 'Aula 17', edificio: 'Edificio B', piso: 'Segundo Piso', tipo: 'Aula', foro: 'Foro pequeño' },
    { id: 'auditorio-ruiz-castaneda', nombre: 'Auditorio “Dr. Maximiliano Ruiz Castañeda”', edificio: 'Edificio B', piso: 'Segundo Piso', tipo: 'Auditorio', foro: 'Foro grande' },
    { id: 'aula-18b', nombre: 'Aula 18B', edificio: 'Edificio B', piso: 'Segundo Piso', tipo: 'Aula', foro: 'Foro pequeño' },
    { id: 'aula-18', nombre: 'Aula 18', edificio: 'Edificio B', piso: 'Segundo Piso', tipo: 'Aula', foro: 'Foro pequeño' },
    { id: 'aula-19b', nombre: 'Aula 19B', edificio: 'Edificio B', piso: 'Segundo Piso', tipo: 'Aula', foro: 'Foro pequeño' },
    { id: 'aula-19', nombre: 'Aula 19', edificio: 'Edificio B', piso: 'Segundo Piso', tipo: 'Aula', foro: 'Foro pequeño' },
    { id: 'aula-20', nombre: 'Aula 20', edificio: 'Edificio B', piso: 'Segundo Piso', tipo: 'Aula', foro: 'Foro pequeño' },
    { id: 'aula-21', nombre: 'Aula 21', edificio: 'Edificio B', piso: 'Segundo Piso', tipo: 'Aula', foro: 'Foro mediano' },
    { id: 'aula-22', nombre: 'Aula 22', edificio: 'Edificio B', piso: 'Segundo Piso', tipo: 'Aula', foro: 'Foro mediano' },
    { id: 'aula-23', nombre: 'Aula 23', edificio: 'Edificio B', piso: 'Segundo Piso', tipo: 'Aula', foro: 'Foro mediano' },
    { id: 'aula-24', nombre: 'Aula 24', edificio: 'Edificio B', piso: 'Segundo Piso', tipo: 'Aula', foro: 'Foro mediano' },
    { id: 'aula-25', nombre: 'Aula 25', edificio: 'Edificio B', piso: 'Segundo Piso', tipo: 'Aula', foro: 'Foro mediano' },

    // Edificio C
    { id: 'aula-28', nombre: 'Aula 28', edificio: 'Edificio C', piso: 'Edificio C', tipo: 'Aula', foro: '' }
  ];

  function obtenerSalonPorId(salonId) {
    return SALONES.find(function (s) { return s.id === salonId; }) || null;
  }

  function obtenerLicenciatura(clave) {
    return LICENCIATURAS[clave] || LICENCIATURAS.medicina;
  }

  function horaAMinutos(horaTexto) {
    if (!horaTexto || typeof horaTexto !== 'string') return NaN;
    const partes = horaTexto.split(':');
    if (partes.length !== 2) return NaN;
    const horas = Number(partes[0]);
    const minutos = Number(partes[1]);
    if (Number.isNaN(horas) || Number.isNaN(minutos)) return NaN;
    return horas * 60 + minutos;
  }

  function minutosAHora(totalMinutos) {
    const horas = Math.floor(totalMinutos / 60);
    const minutos = totalMinutos % 60;
    return String(horas).padStart(2, '0') + ':' + String(minutos).padStart(2, '0');
  }

  function generarHorasDisponibles(incluirFin) {
    const horas = [];
    const limite = incluirFin ? HORA_FIN_MINUTOS : HORA_FIN_MINUTOS - PASO_CAPTURA_MINUTOS;
    for (let m = HORA_INICIO_MINUTOS; m <= limite; m += PASO_CAPTURA_MINUTOS) {
      horas.push(minutosAHora(m));
    }
    return horas;
  }

  function normalizarTexto(texto) {
    return String(texto || '')
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function escaparHtml(texto) {
    return String(texto == null ? '' : texto)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function llenarSelectorSalones(selectEl, incluirTodos) {
    if (!selectEl) return;
    selectEl.innerHTML = '';

    if (incluirTodos) {
      const optTodos = document.createElement('option');
      optTodos.value = 'todos';
      optTodos.textContent = 'Todos los salones';
      selectEl.appendChild(optTodos);
    }

    const gruposPorNivel = {};
    SALONES.forEach(function (salon) {
      const claveGrupo = salon.edificio === 'Edificio C'
        ? 'Edificio C'
        : salon.edificio + ' · ' + salon.piso;
      if (!gruposPorNivel[claveGrupo]) {
        gruposPorNivel[claveGrupo] = [];
      }
      gruposPorNivel[claveGrupo].push(salon);
    });

    Object.keys(gruposPorNivel).forEach(function (nombreGrupo) {
      const optgroup = document.createElement('optgroup');
      optgroup.label = nombreGrupo;
      gruposPorNivel[nombreGrupo].forEach(function (salon) {
        const option = document.createElement('option');
        option.value = salon.id;
        option.textContent = salon.nombre;
        optgroup.appendChild(option);
      });
      selectEl.appendChild(optgroup);
    });
  }

  AppSalones.Config = {
    DIAS_SEMANA: DIAS_SEMANA,
    HORA_INICIO_MINUTOS: HORA_INICIO_MINUTOS,
    HORA_FIN_MINUTOS: HORA_FIN_MINUTOS,
    PASO_CAPTURA_MINUTOS: PASO_CAPTURA_MINUTOS,
    LICENCIATURAS: LICENCIATURAS,
    SALONES: SALONES,
    obtenerSalonPorId: obtenerSalonPorId,
    obtenerLicenciatura: obtenerLicenciatura,
    horaAMinutos: horaAMinutos,
    minutosAHora: minutosAHora,
    generarHorasDisponibles: generarHorasDisponibles,
    normalizarTexto: normalizarTexto,
    escaparHtml: escaparHtml,
    llenarSelectorSalones: llenarSelectorSalones
  };
})(window);
