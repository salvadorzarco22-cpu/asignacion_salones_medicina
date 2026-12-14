/* ==========================================================================
   vista-horario.js - Cuadrícula semanal (lunes a sábado) y modal de captura
   ========================================================================== */

(function (global) {
  'use strict';

  const AppSalones = global.AppSalones || (global.AppSalones = {});

  let selectorSalonEl = null;
  let selectorIntervaloEl = null;
  let infoSalonEl = null;
  let badgeForoSalonEl = null;
  let contenedorCuadriculaEl = null;

  // Elementos del modal de clase
  let modalClaseEl = null;
  let tituloModalEl = null;
  let badgeForoModalEl = null;
  let formClaseEl = null;
  let campoIdEl = null;
  let campoSalonEl = null;
  let campoDiaEl = null;
  let campoHoraInicioEl = null;
  let campoHoraFinEl = null;
  let campoMateriaEl = null;
  let campoMaestroEl = null;
  let campoGrupoEl = null;
  let campoLicenciaturaEl = null;
  let alertasEl = null;
  let contenedorConfirmarEl = null;
  let checkboxConfirmarEl = null;
  let btnEliminarEl = null;

  function inicializar() {
    selectorSalonEl = document.getElementById('selector-salon');
    selectorIntervaloEl = document.getElementById('selector-intervalo');
    infoSalonEl = document.getElementById('info-salon-actual');
    badgeForoSalonEl = document.getElementById('badge-foro-salon');
    contenedorCuadriculaEl = document.getElementById('contenedor-cuadricula-horario');

    modalClaseEl = document.getElementById('modal-clase');
    tituloModalEl = document.getElementById('titulo-modal-clase');
    badgeForoModalEl = document.getElementById('badge-foro-modal');
    formClaseEl = document.getElementById('form-clase');
    campoIdEl = document.getElementById('campo-clase-id');
    campoSalonEl = document.getElementById('campo-salon');
    campoDiaEl = document.getElementById('campo-dia');
    campoHoraInicioEl = document.getElementById('campo-hora-inicio');
    campoHoraFinEl = document.getElementById('campo-hora-fin');
    campoMateriaEl = document.getElementById('campo-materia');
    campoMaestroEl = document.getElementById('campo-maestro');
    campoGrupoEl = document.getElementById('campo-grupo');
    campoLicenciaturaEl = document.getElementById('campo-licenciatura');
    alertasEl = document.getElementById('alertas-validacion');
    contenedorConfirmarEl = document.getElementById('contenedor-confirmar-alerta');
    checkboxConfirmarEl = document.getElementById('checkbox-confirmar-alerta');
    btnEliminarEl = document.getElementById('btn-eliminar-clase');

    poblarSelectoresFijos();
    conectarEventos();
    actualizar();
  }

  function poblarSelectoresFijos() {
    const Config = AppSalones.Config;
    Config.llenarSelectorSalones(selectorSalonEl, false);
    Config.llenarSelectorSalones(campoSalonEl, false);

    if (campoDiaEl) {
      campoDiaEl.innerHTML = '';
      Config.DIAS_SEMANA.forEach(function (dia) {
        const opt = document.createElement('option');
        opt.value = dia;
        opt.textContent = dia;
        campoDiaEl.appendChild(opt);
      });
    }

    if (campoHoraInicioEl) {
      campoHoraInicioEl.innerHTML = '';
      Config.generarHorasDisponibles(false).forEach(function (hora) {
        const opt = document.createElement('option');
        opt.value = hora;
        opt.textContent = hora;
        campoHoraInicioEl.appendChild(opt);
      });
    }

    if (campoHoraFinEl) {
      campoHoraFinEl.innerHTML = '';
      Config.generarHorasDisponibles(true).slice(1).forEach(function (hora) {
        const opt = document.createElement('option');
        opt.value = hora;
        opt.textContent = hora;
        campoHoraFinEl.appendChild(opt);
      });
    }
  }

  function conectarEventos() {
    const btnVolver = document.getElementById('btn-volver-mapa');
    const btnAnterior = document.getElementById('btn-salon-anterior');
    const btnSiguiente = document.getElementById('btn-salon-siguiente');
    const btnAgregar = document.getElementById('btn-agregar-clase');
    const btnCerrar = document.getElementById('btn-cerrar-modal-clase');
    const btnCancelar = document.getElementById('btn-cancelar-modal-clase');

    if (btnVolver) {
      btnVolver.addEventListener('click', function () {
        AppSalones.Estado.cambiarVista('mapa');
      });
    }

    if (selectorSalonEl) {
      selectorSalonEl.addEventListener('change', function () {
        AppSalones.Estado.seleccionarSalon(selectorSalonEl.value);
      });
    }

    if (btnAnterior) {
      btnAnterior.addEventListener('click', function () {
        navegarSalon(-1);
      });
    }

    if (btnSiguiente) {
      btnSiguiente.addEventListener('click', function () {
        navegarSalon(1);
      });
    }

    if (selectorIntervaloEl) {
      selectorIntervaloEl.addEventListener('change', function () {
        AppSalones.Estado.cambiarIntervalo(selectorIntervaloEl.value);
      });
    }

    const botonesSegmento = document.querySelectorAll('.btn-segmento');
    botonesSegmento.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const intervalo = btn.getAttribute('data-intervalo') || '60';
        AppSalones.Estado.cambiarIntervalo(intervalo);
      });
    });

    const botonesLic = document.querySelectorAll('.opcion-lic-btn');
    botonesLic.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const lic = btn.getAttribute('data-lic') || 'medicina';
        if (campoLicenciaturaEl) {
          campoLicenciaturaEl.value = lic;
        }
        sincronizarSelectorLicVisual(lic);
        evaluarValidacionEnVivo();
      });
    });

    if (btnAgregar) {
      btnAgregar.addEventListener('click', function () {
        abrirModalNuevaClase(AppSalones.Estado.datos.salonSeleccionado, 'Lunes', '08:00');
      });
    }

    if (btnCerrar) btnCerrar.addEventListener('click', cerrarModalClase);
    if (btnCancelar) btnCancelar.addEventListener('click', cerrarModalClase);

    if (modalClaseEl) {
      modalClaseEl.addEventListener('click', function (evento) {
        if (evento.target === modalClaseEl) {
          cerrarModalClase();
        }
      });
    }

    if (formClaseEl) {
      formClaseEl.addEventListener('submit', manejarEnvioFormulario);

      const camposReactivos = [
        campoSalonEl,
        campoDiaEl,
        campoHoraInicioEl,
        campoHoraFinEl,
        campoMateriaEl,
        campoMaestroEl,
        campoGrupoEl,
        campoLicenciaturaEl
      ];
      camposReactivos.forEach(function (campo) {
        if (!campo) return;
        campo.addEventListener('input', evaluarValidacionEnVivo);
        campo.addEventListener('change', evaluarValidacionEnVivo);
      });
    }

    if (campoHoraInicioEl) {
      campoHoraInicioEl.addEventListener('change', ajustarHoraFinSugerida);
    }

    if (btnEliminarEl) {
      btnEliminarEl.addEventListener('click', manejarEliminarClase);
    }
  }

  function navegarSalon(desplazamiento) {
    const salones = AppSalones.Config.SALONES;
    const actual = AppSalones.Estado.datos.salonSeleccionado;
    const indice = salones.findIndex(function (s) { return s.id === actual; });
    const base = indice === -1 ? 0 : indice;
    const siguiente = (base + desplazamiento + salones.length) % salones.length;
    AppSalones.Estado.seleccionarSalon(salones[siguiente].id);
  }

  function actualizar() {
    const Config = AppSalones.Config;
    const estado = AppSalones.Estado.datos;
    const salon = Config.obtenerSalonPorId(estado.salonSeleccionado) || Config.SALONES[0];

    if (selectorSalonEl) selectorSalonEl.value = salon.id;
    if (selectorIntervaloEl) selectorIntervaloEl.value = String(estado.intervaloMinutos);
    sincronizarBotonesIntervalo(String(estado.intervaloMinutos));

    const clasesSalon = AppSalones.Estado.obtenerClasesPorSalon(salon.id);
    if (infoSalonEl) {
      infoSalonEl.textContent = salon.edificio + ' · ' + salon.piso + ' (' + clasesSalon.length + ' clases)';
    }
    actualizarBadgeForo(badgeForoSalonEl, salon);

    renderizarCuadricula(salon, clasesSalon, estado.intervaloMinutos);
  }

  function sincronizarBotonesIntervalo(valorIntervalo) {
    const botonesSegmento = document.querySelectorAll('.btn-segmento');
    botonesSegmento.forEach(function (btn) {
      btn.classList.toggle('activo', btn.getAttribute('data-intervalo') === valorIntervalo);
    });
  }

  function sincronizarSelectorLicVisual(claveLic) {
    const botonesLic = document.querySelectorAll('.opcion-lic-btn');
    botonesLic.forEach(function (btn) {
      btn.classList.toggle('activa', btn.getAttribute('data-lic') === claveLic);
    });
  }

  function actualizarBadgeForo(elemento, salon) {
    if (!elemento) return;
    if (salon && salon.foro) {
      elemento.textContent = salon.foro;
      elemento.classList.remove('oculto');
    } else {
      elemento.textContent = '';
      elemento.classList.add('oculto');
    }
  }

  function renderizarCuadricula(salon, clasesSalon, intervaloMinutos) {
    if (!contenedorCuadriculaEl) return;
    const Config = AppSalones.Config;
    const dias = Config.DIAS_SEMANA;
    const totalFilasMediaHora = (Config.HORA_FIN_MINUTOS - Config.HORA_INICIO_MINUTOS) / 30; // 24
    const paso = intervaloMinutos === 30 ? 30 : 60;
    const cantidadSlots = (Config.HORA_FIN_MINUTOS - Config.HORA_INICIO_MINUTOS) / paso;
    const altoSlot = paso === 30 ? '34px' : '62px';

    const rejilla = document.createElement('div');
    rejilla.className = 'horario-semanal';

    // Encabezados
    const encHora = document.createElement('div');
    encHora.className = 'horario-encabezado-hora';
    encHora.textContent = 'Hora';
    rejilla.appendChild(encHora);

    dias.forEach(function (dia) {
      const encDia = document.createElement('div');
      encDia.className = 'horario-encabezado-dia';
      encDia.textContent = dia;
      rejilla.appendChild(encDia);
    });

    // Columna izquierda de horas
    const colHoras = document.createElement('div');
    colHoras.className = 'horario-columna-horas';
    colHoras.style.gridTemplateRows = 'repeat(' + cantidadSlots + ', ' + altoSlot + ')';

    for (let i = 0; i < cantidadSlots; i++) {
      const minActual = Config.HORA_INICIO_MINUTOS + i * paso;
      const celdaHora = document.createElement('div');
      celdaHora.className = 'celda-hora-etiqueta';
      celdaHora.textContent = Config.minutosAHora(minActual);
      colHoras.appendChild(celdaHora);
    }
    rejilla.appendChild(colHoras);

    // Columnas por día (Lunes a Sábado)
    dias.forEach(function (dia) {
      const colDia = document.createElement('div');
      colDia.className = 'horario-columna-dia';
      colDia.style.gridTemplateRows = 'repeat(' + cantidadSlots + ', ' + altoSlot + ')';

      // Celdas vacías clicables
      for (let i = 0; i < cantidadSlots; i++) {
        const minInicioSlot = Config.HORA_INICIO_MINUTOS + i * paso;
        const horaSlot = Config.minutosAHora(minInicioSlot);

        const celdaVacia = document.createElement('div');
        celdaVacia.className = 'celda-vacia-slot';
        if (paso === 30 && minInicioSlot % 60 !== 0) {
          celdaVacia.classList.add('media-hora');
        }
        celdaVacia.title = 'Agregar clase el ' + dia + ' a las ' + horaSlot;
        celdaVacia.addEventListener('click', function () {
          abrirModalNuevaClase(salon.id, dia, horaSlot);
        });
        colDia.appendChild(celdaVacia);
      }

      // Capa de bloques de clases posicionados sobre las 28 pistas de 30 min
      const capaClases = document.createElement('div');
      capaClases.className = 'capa-clases-dia';
      capaClases.style.gridTemplateRows = 'repeat(' + totalFilasMediaHora + ', 1fr)';

      const clasesDelDia = clasesSalon
        .filter(function (c) { return c.dia === dia; })
        .sort(function (a, b) {
          return Config.horaAMinutos(a.horaInicio) - Config.horaAMinutos(b.horaInicio);
        });

      clasesDelDia.forEach(function (clase) {
        const minIni = Config.horaAMinutos(clase.horaInicio);
        const minFin = Config.horaAMinutos(clase.horaFin);
        if (Number.isNaN(minIni) || Number.isNaN(minFin) || minFin <= minIni) return;

        const pistaInicio = Math.max(1, Math.round((minIni - Config.HORA_INICIO_MINUTOS) / 30) + 1);
        const pistaFin = Math.min(totalFilasMediaHora + 1, Math.max(pistaInicio + 1, Math.round((minFin - Config.HORA_INICIO_MINUTOS) / 30) + 1));

        const lic = Config.obtenerLicenciatura(clase.licenciatura);
        const bloque = document.createElement('button');
        bloque.type = 'button';
        bloque.className = 'bloque-clase ' + lic.claseCss;
        bloque.style.gridRow = pistaInicio + ' / ' + pistaFin;
        bloque.title = clase.materia + ' · ' + clase.maestro + ' · Grupo ' + clase.grupo + ' (' + clase.horaInicio + '–' + clase.horaFin + ')';

        bloque.innerHTML =
          '<div class="bloque-clase-cabecera">' +
            '<span class="bloque-clase-badge">' + Config.escaparHtml(lic.etiqueta) + '</span>' +
            '<span class="bloque-clase-hora">' + Config.escaparHtml(clase.horaInicio + '–' + clase.horaFin) + '</span>' +
          '</div>' +
          '<div class="bloque-clase-materia">' + Config.escaparHtml(clase.materia) + '</div>' +
          '<div class="bloque-clase-detalle">' +
            Config.escaparHtml(clase.maestro) + ' · Gpo ' + Config.escaparHtml(clase.grupo) +
          '</div>';

        bloque.addEventListener('click', function (evento) {
          evento.stopPropagation();
          abrirModalEditarClase(clase);
        });

        capaClases.appendChild(bloque);
      });

      colDia.appendChild(capaClases);
      rejilla.appendChild(colDia);
    });

    contenedorCuadriculaEl.innerHTML = '';
    contenedorCuadriculaEl.appendChild(rejilla);
  }

  function ajustarHoraFinSugerida() {
    const Config = AppSalones.Config;
    const minIni = Config.horaAMinutos(campoHoraInicioEl.value);
    const minFin = Config.horaAMinutos(campoHoraFinEl.value);
    if (Number.isNaN(minIni)) return;

    if (Number.isNaN(minFin) || minFin <= minIni) {
      const paso = AppSalones.Estado.datos.intervaloMinutos === 30 ? 60 : 60;
      const sugerida = Math.min(Config.HORA_FIN_MINUTOS, minIni + paso);
      campoHoraFinEl.value = Config.minutosAHora(sugerida);
    }
  }

  function abrirModalNuevaClase(salonId, dia, horaInicio) {
    const Config = AppSalones.Config;
    const horaIniVal = horaInicio || '08:00';
    const minIni = Config.horaAMinutos(horaIniVal);
    const minFinSugerida = Math.min(Config.HORA_FIN_MINUTOS, (Number.isNaN(minIni) ? 480 : minIni) + 60);

    campoIdEl.value = '';
    campoSalonEl.value = salonId || AppSalones.Estado.datos.salonSeleccionado;
    campoDiaEl.value = dia || 'Lunes';
    campoHoraInicioEl.value = horaIniVal;
    campoHoraFinEl.value = Config.minutosAHora(minFinSugerida);
    campoMateriaEl.value = '';
    campoMaestroEl.value = '';
    campoGrupoEl.value = '';
    campoLicenciaturaEl.value = 'medicina';
    sincronizarSelectorLicVisual('medicina');

    tituloModalEl.textContent = 'Agregar clase';
    btnEliminarEl.classList.add('oculto');
    checkboxConfirmarEl.checked = false;

    mostrarModalClase();
    actualizarBadgeForo(badgeForoModalEl, AppSalones.Config.obtenerSalonPorId(campoSalonEl.value));
    evaluarValidacionEnVivo();
    if (campoMateriaEl) campoMateriaEl.focus();
  }

  function abrirModalEditarClase(clase) {
    campoIdEl.value = clase.id;
    campoSalonEl.value = clase.salonId;
    campoDiaEl.value = clase.dia;
    campoHoraInicioEl.value = clase.horaInicio;
    campoHoraFinEl.value = clase.horaFin;
    campoMateriaEl.value = clase.materia;
    campoMaestroEl.value = clase.maestro;
    campoGrupoEl.value = clase.grupo;
    campoLicenciaturaEl.value = clase.licenciatura;
    sincronizarSelectorLicVisual(clase.licenciatura);

    tituloModalEl.textContent = 'Editar clase';
    btnEliminarEl.classList.remove('oculto');
    checkboxConfirmarEl.checked = false;

    mostrarModalClase();
    actualizarBadgeForo(badgeForoModalEl, AppSalones.Config.obtenerSalonPorId(campoSalonEl.value));
    evaluarValidacionEnVivo();
    if (campoMateriaEl) campoMateriaEl.focus();
  }

  function mostrarModalClase() {
    if (!modalClaseEl) return;
    modalClaseEl.classList.remove('oculto');
  }

  function cerrarModalClase() {
    if (!modalClaseEl) return;
    modalClaseEl.classList.add('oculto');
  }

  function leerDatosFormulario() {
    return {
      salonId: campoSalonEl.value,
      dia: campoDiaEl.value,
      horaInicio: campoHoraInicioEl.value,
      horaFin: campoHoraFinEl.value,
      materia: campoMateriaEl.value,
      maestro: campoMaestroEl.value,
      grupo: campoGrupoEl.value,
      licenciatura: campoLicenciaturaEl.value
    };
  }

  function evaluarValidacionEnVivo() {
    const Config = AppSalones.Config;
    const datos = leerDatosFormulario();
    actualizarBadgeForo(badgeForoModalEl, Config.obtenerSalonPorId(datos.salonId));
    const idExcluir = campoIdEl.value || null;
    const resultado = AppSalones.Validaciones.validarClase(
      datos,
      AppSalones.Estado.datos.clases,
      idExcluir
    );

    alertasEl.innerHTML = '';

    // Mostrar solo choques/horarios en vivo (errores de campos vacíos se muestran al intentar enviar)
    const minIni = Config.horaAMinutos(datos.horaInicio);
    const minFin = Config.horaAMinutos(datos.horaFin);
    const erroresEnVivo = resultado.errores.filter(function (msg) {
      return msg.indexOf('Choque') !== -1 || msg.indexOf('posterior') !== -1 || msg.indexOf('07:00') !== -1;
    });

    erroresEnVivo.forEach(function (err) {
      const div = document.createElement('div');
      div.className = 'alerta-caja alerta-error';
      div.textContent = err;
      alertasEl.appendChild(div);
    });

    if (!Number.isNaN(minIni) && !Number.isNaN(minFin) && minFin > minIni) {
      resultado.advertencias.forEach(function (adv) {
        const div = document.createElement('div');
        div.className = 'alerta-caja alerta-advertencia';
        div.textContent = adv;
        alertasEl.appendChild(div);
      });
    }

    const tieneMensajes = alertasEl.children.length > 0;
    alertasEl.classList.toggle('oculto', !tieneMensajes);

    const hayAdvertencias = resultado.advertencias.length > 0 && erroresEnVivo.length === 0;
    contenedorConfirmarEl.classList.toggle('oculto', !hayAdvertencias);
    if (!hayAdvertencias) {
      checkboxConfirmarEl.checked = false;
    }

    return resultado;
  }

  function manejarEnvioFormulario(evento) {
    evento.preventDefault();
    const datos = leerDatosFormulario();
    const idClase = campoIdEl.value || null;
    const resultado = AppSalones.Validaciones.validarClase(
      datos,
      AppSalones.Estado.datos.clases,
      idClase
    );

    if (!resultado.valido) {
      alertasEl.innerHTML = '';
      resultado.errores.forEach(function (err) {
        const div = document.createElement('div');
        div.className = 'alerta-caja alerta-error';
        div.textContent = err;
        alertasEl.appendChild(div);
      });
      resultado.advertencias.forEach(function (adv) {
        const div = document.createElement('div');
        div.className = 'alerta-caja alerta-advertencia';
        div.textContent = adv;
        alertasEl.appendChild(div);
      });
      alertasEl.classList.remove('oculto');
      contenedorConfirmarEl.classList.add('oculto');
      AppSalones.Main.mostrarNotificacion('Corrige los errores antes de guardar.', 'error');
      return;
    }

    if (resultado.advertencias.length > 0 && !checkboxConfirmarEl.checked) {
      evaluarValidacionEnVivo();
      AppSalones.Main.mostrarNotificacion('Revisa la alerta de maestro o grupo y marca la confirmación si deseas continuar.', 'alerta');
      return;
    }

    if (idClase) {
      AppSalones.Estado.actualizarClase(idClase, datos);
      AppSalones.Main.mostrarNotificacion('Clase actualizada correctamente.', 'exito');
    } else {
      AppSalones.Estado.agregarClase(datos);
      AppSalones.Main.mostrarNotificacion('Clase agregada al horario.', 'exito');
    }

    // Si se cambió de salón dentro del modal, enfocar ese salón
    if (datos.salonId !== AppSalones.Estado.datos.salonSeleccionado) {
      AppSalones.Estado.seleccionarSalon(datos.salonId);
    }

    cerrarModalClase();
  }

  function manejarEliminarClase() {
    const idClase = campoIdEl.value;
    if (!idClase) return;
    if (!global.confirm('¿Deseas eliminar esta clase del horario?')) return;

    if (AppSalones.Estado.eliminarClase(idClase)) {
      AppSalones.Main.mostrarNotificacion('Clase eliminada.', 'exito');
    }
    cerrarModalClase();
  }

  AppSalones.VistaHorario = {
    inicializar: inicializar,
    actualizar: actualizar,
    abrirModalNuevaClase: abrirModalNuevaClase,
    abrirModalEditarClase: abrirModalEditarClase,
    cerrarModalClase: cerrarModalClase
  };
})(window);
