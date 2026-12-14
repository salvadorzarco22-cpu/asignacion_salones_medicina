/* ==========================================================================
   archivos.js - Importación/exportación de archivos .json y control de versiones
   ========================================================================== */

(function (global) {
  'use strict';

  const AppSalones = global.AppSalones || (global.AppSalones = {});

  function sanitizarNombreVersion(versionTexto) {
    const limpio = String(versionTexto || '2027-A')
      .trim()
      .replace(/[\\/:*?"<>|]+/g, '-')
      .replace(/\s+/g, '-');
    return limpio || '2027-A';
  }

  function construirNombreArchivo(versionTexto) {
    return 'asignacion-' + sanitizarNombreVersion(versionTexto) + '.json';
  }

  function sugerirSiguienteVersion(versionActual) {
    const texto = String(versionActual || '2027-A').trim();
    const coincidencia = texto.match(/^(.*)-(\d+)$/);
    if (coincidencia) {
      const prefijo = coincidencia[1];
      const numero = Number(coincidencia[2]) + 1;
      return prefijo + '-' + numero;
    }
    return texto + '-2';
  }

  function validarYNormalizarDocumentoJson(datosCrudos) {
    if (!datosCrudos || typeof datosCrudos !== 'object') {
      throw new Error('El archivo JSON no contiene un objeto válido.');
    }
    if (!Array.isArray(datosCrudos.clases)) {
      throw new Error('El archivo JSON no incluye la lista "clases".');
    }

    const Config = AppSalones.Config;
    const clasesNormalizadas = [];

    datosCrudos.clases.forEach(function (item, indice) {
      if (!item || typeof item !== 'object') return;

      const salonId = String(item.salonId || '').trim();
      const dia = String(item.dia || '').trim();
      const horaInicio = String(item.horaInicio || '').trim();
      const horaFin = String(item.horaFin || '').trim();
      const licenciatura = Config.LICENCIATURAS[item.licenciatura] ? item.licenciatura : 'medicina';

      if (!Config.obtenerSalonPorId(salonId)) {
        throw new Error('La clase #' + (indice + 1) + ' referencia un salón desconocido: "' + salonId + '".');
      }
      if (Config.DIAS_SEMANA.indexOf(dia) === -1) {
        throw new Error('La clase #' + (indice + 1) + ' tiene un día inválido: "' + dia + '".');
      }

      clasesNormalizadas.push({
        id: String(item.id || ('cls-imp-' + indice + '-' + Date.now())),
        salonId: salonId,
        dia: dia,
        horaInicio: horaInicio,
        horaFin: horaFin,
        materia: String(item.materia || '').trim(),
        maestro: String(item.maestro || '').trim(),
        grupo: String(item.grupo || '').trim(),
        licenciatura: licenciatura
      });
    });

    return {
      sistema: 'asignacion_salones_medicina',
      version: String(datosCrudos.version || '2027-A').trim(),
      ultimaModificacion: datosCrudos.ultimaModificacion || new Date().toISOString(),
      modificadoPor: String(datosCrudos.modificadoPor || '').trim(),
      intervaloMinutos: datosCrudos.intervaloMinutos === 30 ? 30 : 60,
      clases: clasesNormalizadas
    };
  }

  function exportarDocumentoJson(documento, nombreArchivo) {
    const contenido = JSON.stringify(documento, null, 2);
    const blob = new Blob([contenido], { type: 'application/json;charset=utf-8' });
    const urlObjeto = URL.createObjectURL(blob);

    const enlace = document.createElement('a');
    enlace.href = urlObjeto;
    enlace.download = nombreArchivo || construirNombreArchivo(documento.version);
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);

    setTimeout(function () {
      URL.revokeObjectURL(urlObjeto);
    }, 1500);
  }

  function leerArchivoJson(archivo, alCompletar, alError) {
    if (!archivo) return;
    const lector = new FileReader();

    lector.onload = function (evento) {
      try {
        const texto = String(evento.target.result || '');
        const objeto = JSON.parse(texto);
        const documento = validarYNormalizarDocumentoJson(objeto);
        alCompletar(documento, archivo.name);
      } catch (error) {
        alError(error.message || 'No se pudo interpretar el archivo JSON.');
      }
    };

    lector.onerror = function () {
      alError('Error al leer el archivo desde el disco.');
    };

    lector.readAsText(archivo, 'UTF-8');
  }

  function crearPlantillaVacia(nuevaVersion, autor) {
    return {
      sistema: 'asignacion_salones_medicina',
      version: sanitizarNombreVersion(nuevaVersion || '2027-A'),
      ultimaModificacion: new Date().toISOString(),
      modificadoPor: String(autor || '').trim(),
      intervaloMinutos: 60,
      clases: []
    };
  }

  AppSalones.Archivos = {
    construirNombreArchivo: construirNombreArchivo,
    sugerirSiguienteVersion: sugerirSiguienteVersion,
    exportarDocumentoJson: exportarDocumentoJson,
    leerArchivoJson: leerArchivoJson,
    crearPlantillaVacia: crearPlantillaVacia
  };
})(window);
