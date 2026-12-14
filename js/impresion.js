/* ==========================================================================
   impresion.js - Generación dinámica de hojas de impresión (1 o todos)
   ========================================================================== */

(function (global) {
  'use strict';

  const AppSalones = global.AppSalones || (global.AppSalones = {});

  function requiereIntervaloMediaHora(clasesSalon, intervaloActual) {
    if (intervaloActual === 30) return true;
    return clasesSalon.some(function (c) {
      const mIni = AppSalones.Config.horaAMinutos(c.horaInicio);
      const mFin = AppSalones.Config.horaAMinutos(c.horaFin);
      return (mIni % 60 !== 0) || (mFin % 60 !== 0);
    });
  }

  function construirTablaSalonHtml(salon, clasesSalon) {
    const Config = AppSalones.Config;
    const estado = AppSalones.Estado.datos;
    const usarMediaHora = requiereIntervaloMediaHora(clasesSalon, estado.intervaloMinutos);
    const paso = usarMediaHora ? 30 : 60;
    const totalFilas = (Config.HORA_FIN_MINUTOS - Config.HORA_INICIO_MINUTOS) / paso;
    const dias = Config.DIAS_SEMANA;

    // Índice de inicio y ocupación por día y fila
    const matrizInicio = {};
    const matrizOcupada = {};

    clasesSalon.forEach(function (clase) {
      const minIni = Config.horaAMinutos(clase.horaInicio);
      const minFin = Config.horaAMinutos(clase.horaFin);
      if (Number.isNaN(minIni) || Number.isNaN(minFin) || minFin <= minIni) return;

      const filaInicio = Math.max(0, Math.round((minIni - Config.HORA_INICIO_MINUTOS) / paso));
      const span = Math.max(1, Math.round((minFin - minIni) / paso));
      const claveInicio = clase.dia + '|' + filaInicio;

      matrizInicio[claveInicio] = { clase: clase, span: span };
      for (let k = 1; k < span; k++) {
        matrizOcupada[clase.dia + '|' + (filaInicio + k)] = true;
      }
    });

    const claseTabla = usarMediaHora ? 'filas-30' : 'filas-60';
    let html = '<div class="contenedor-tabla-print"><table class="tabla-impresion ' + claseTabla + '"><thead><tr><th class="col-hora">Horario</th>';
    dias.forEach(function (dia) {
      html += '<th>' + Config.escaparHtml(dia) + '</th>';
    });
    html += '</tr></thead><tbody>';

    for (let fila = 0; fila < totalFilas; fila++) {
      const minInicioFila = Config.HORA_INICIO_MINUTOS + fila * paso;
      const minFinFila = minInicioFila + paso;
      const horaIniTexto = Config.minutosAHora(minInicioFila);
      const horaFinTexto = Config.minutosAHora(minFinFila);

      html += '<tr><td class="col-hora">' + horaIniTexto + '<br>' + horaFinTexto + '</td>';

      dias.forEach(function (dia) {
        const clave = dia + '|' + fila;
        if (matrizOcupada[clave]) {
          return;
        }

        const entrada = matrizInicio[clave];
        if (entrada) {
          const c = entrada.clase;
          const lic = Config.obtenerLicenciatura(c.licenciatura);
          html +=
            '<td rowspan="' + entrada.span + '" class="celda-clase-print ' + lic.claseCss + '">' +
              '<div class="print-clase-cabecera">' +
                '<span class="badge-print ' + lic.claseCss + '">' + Config.escaparHtml(lic.etiqueta) + '</span>' +
                '<span class="print-clase-hora">' + Config.escaparHtml(c.horaInicio + '–' + c.horaFin) + '</span>' +
              '</div>' +
              '<div class="print-clase-titulo">' + Config.escaparHtml(c.materia) + '</div>' +
              '<div class="print-clase-meta">' +
                'Prof. ' + Config.escaparHtml(c.maestro) + '<br>Grupo ' + Config.escaparHtml(c.grupo) +
              '</div>' +
            '</td>';
        } else {
          html += '<td></td>';
        }
      });

      html += '</tr>';
    }

    html += '</tbody></table></div>';
    return html;
  }

  function construirHojaSalonHtml(salon) {
    const Config = AppSalones.Config;
    const estado = AppSalones.Estado.datos;
    const clasesSalon = AppSalones.Estado.obtenerClasesPorSalon(salon.id);
    const fechaImpresion = new Date().toLocaleDateString('es-MX', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });

    const totalHoras = clasesSalon.reduce(function (acum, c) {
      const ini = Config.horaAMinutos(c.horaInicio);
      const fin = Config.horaAMinutos(c.horaFin);
      return (!Number.isNaN(ini) && !Number.isNaN(fin) && fin > ini)
        ? acum + (fin - ini) / 60
        : acum;
    }, 0);

    const etiquetaForoHtml = salon.foro
      ? '<span class="badge-foro-print">' + Config.escaparHtml(salon.foro) + '</span>'
      : '';

    return (
      '<article class="hoja-impresion-salon">' +
        '<header class="encabezado-impresion">' +
          '<div class="encabezado-impresion-izq">' +
            '<img src="assets/logo-facultad.png" alt="Logo" class="logo-impresion" onerror="this.style.display=\'none\'">' +
            '<div>' +
              '<p class="kicker-facultad">Facultad de Medicina · Horario Oficial de Aula</p>' +
              '<h2>' + Config.escaparHtml(salon.nombre) + etiquetaForoHtml + '</h2>' +
              '<p class="subtitulo-impresion">' + Config.escaparHtml(salon.edificio + ' · ' + salon.piso) + '</p>' +
            '</div>' +
          '</div>' +
          '<div class="encabezado-impresion-der">' +
            '<div><strong>Periodo / Semestre:</strong> ' + Config.escaparHtml(estado.version) + '</div>' +
            '<div><strong>Ocupación:</strong> ' + clasesSalon.length + ' clase(s) · ' + totalHoras + ' h/semana</div>' +
            '<div><strong>Fecha de impresión:</strong> ' + Config.escaparHtml(fechaImpresion) + '</div>' +
          '</div>' +
        '</header>' +

        '<div class="leyenda-impresion">' +
          '<div class="leyenda-impresion-items">' +
            '<span><span class="badge-print lic-medicina">MED</span> Médico Cirujano</span>' +
            '<span><span class="badge-print lic-nutricion">NUT</span> Nutrición</span>' +
            '<span><span class="badge-print lic-bioingenieria">BIO</span> Bioingeniería Médica</span>' +
          '</div>' +
          '<span>Horario semanal · Lunes a Sábado (07:00–19:00)</span>' +
        '</div>' +

        construirTablaSalonHtml(salon, clasesSalon) +

        '<footer class="pie-impresion">' +
          '<span>Periodo: ' + Config.escaparHtml(estado.version) + '</span>' +
          '<span>Asignación de Salones · Facultad de Medicina</span>' +
        '</footer>' +
      '</article>'
    );
  }

  function ejecutarImpresion(htmlHojas) {
    const areaImpresion = document.getElementById('area-impresion');
    if (!areaImpresion) return;
    areaImpresion.innerHTML = htmlHojas;

    // Pequeño respiro para asegurar el renderizado en Chrome/Edge antes de abrir diálogo
    setTimeout(function () {
      global.print();
    }, 60);
  }

  function imprimirSalonActual() {
    const salon = AppSalones.Config.obtenerSalonPorId(AppSalones.Estado.datos.salonSeleccionado);
    if (!salon) return;
    ejecutarImpresion(construirHojaSalonHtml(salon));
  }

  function imprimirTodosLosSalones() {
    const hojas = AppSalones.Config.SALONES.map(function (salon) {
      return construirHojaSalonHtml(salon);
    }).join('');
    ejecutarImpresion(hojas);
  }

  AppSalones.Impresion = {
    imprimirSalonActual: imprimirSalonActual,
    imprimirTodosLosSalones: imprimirTodosLosSalones
  };
})(window);
