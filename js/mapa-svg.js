/* ==========================================================================
   mapa-svg.js - Plano SVG interactivo de salones (integrado desde salones.svg)
   ==========================================================================
   NOTA PARA ACTUALIZAR EL PLANO:
   Si en el futuro modificas tu archivo `salones.svg`, reemplaza la cadena
   `PLANTILLA_PLANO_SVG` con el contenido de tu nuevo SVG y asegúrate de que
   cada salón esté envuelto en un <g> con:
     class="salon-interactivo" id="salon-<id>" data-salon-id="<id>"
   donde <id> coincida con los IDs declarados en `js/config.js`.
   ========================================================================== */

(function (global) {
  'use strict';

  const AppSalones = global.AppSalones || (global.AppSalones = {});

  /* === INICIO DEL CONTENIDO SVG DE salones.svg === */
  const PLANTILLA_PLANO_SVG = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1984 1070" font-family="'Trebuchet MS', Verdana, sans-serif">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4faf6"/><stop offset="1" stop-color="#fff7de"/></linearGradient>
    <linearGradient id="aula" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f9a62"/><stop offset="1" stop-color="#00693e"/></linearGradient>
    <linearGradient id="aud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3cf5b"/><stop offset="1" stop-color="#d4a017"/></linearGradient>
    <linearGradient id="roof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".45"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>
    <filter id="sh" x="-10%" y="-10%" width="130%" height="140%"><feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#00331f" flood-opacity=".3"/></filter>
  </defs>

  <rect width="100%" height="100%" fill="url(#bg)"/>
  <rect x="0" y="0" width="1984" height="12" fill="#00693e"/>
  <rect x="0" y="12" width="1984" height="5" fill="#d4a017"/>
  <text x="992.0" y="64" text-anchor="middle" font-size="40" font-weight="900" fill="#00693e" letter-spacing="3">EDIFICIO “B”</text>
  <rect x="932.0" y="74" width="120" height="5" rx="2.5" fill="#d4a017"/>

  <!-- PLANTA BAJA -->
  <rect x="40" y="114" width="190" height="30" rx="15" fill="#00693e" stroke="#d4a017" stroke-width="2.5"/>
  <text x="135.0" y="135" text-anchor="middle" font-size="16" font-weight="800" fill="#f3cf5b" letter-spacing="1.5">PLANTA BAJA</text>

  <g class="salon-interactivo" id="salon-auditorio-gen74" data-salon-id="auditorio-gen74" data-piso="Planta Baja" data-bx="40" data-by="160" data-bw="218" tabindex="0" role="button" aria-label="Auditorio Generación 74">
    <g filter="url(#sh)"><rect class="salon-marco" x="40" y="160" width="218" height="110" rx="12" fill="url(#aud)" stroke="#8a6508" stroke-width="2"/><rect x="40" y="160" width="218" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="127.0" y="238" width="44" height="32" rx="4" fill="#003f25" stroke="#001f12"/><line x1="149.0" y1="238" x2="149.0" y2="270" stroke="#001f12"/>
    <rect x="49" y="194" width="200" height="42" rx="8" fill="#fffdf2" stroke="#8a6508" stroke-width="1.5"/>
    <text x="149.0" y="213" text-anchor="middle" font-size="11.5" font-weight="800" fill="#003f25">Auditorio</text>
    <text x="149.0" y="227" text-anchor="middle" font-size="11.5" font-weight="800" fill="#003f25">“Generación 74”</text>
  </g>

  <g class="salon-interactivo" id="salon-auditorio-mejia-rosas" data-salon-id="auditorio-mejia-rosas" data-piso="Planta Baja" data-bx="264" data-by="160" data-bw="218" tabindex="0" role="button" aria-label="Auditorio Dr. José Mejía Rosas">
    <g filter="url(#sh)"><rect class="salon-marco" x="264" y="160" width="218" height="110" rx="12" fill="url(#aud)" stroke="#8a6508" stroke-width="2"/><rect x="264" y="160" width="218" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="351.0" y="238" width="44" height="32" rx="4" fill="#003f25" stroke="#001f12"/><line x1="373.0" y1="238" x2="373.0" y2="270" stroke="#001f12"/>
    <rect x="273" y="194" width="200" height="42" rx="8" fill="#fffdf2" stroke="#8a6508" stroke-width="1.5"/>
    <text x="373.0" y="213" text-anchor="middle" font-size="11.5" font-weight="800" fill="#003f25">Auditorio</text>
    <text x="373.0" y="227" text-anchor="middle" font-size="11.5" font-weight="800" fill="#003f25">“Dr. José Mejía Rosas”</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-1" data-salon-id="aula-1" data-piso="Planta Baja" data-bx="488" data-by="160" data-bw="106" tabindex="0" role="button" aria-label="Aula 1">
    <g filter="url(#sh)"><rect class="salon-marco" x="488" y="160" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="488" y="160" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="528.0" y="236" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="548.0" cy="253" r="2.2" fill="#003f25"/>
    <rect x="497" y="194" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="541.0" y="213" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 1</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-2" data-salon-id="aula-2" data-piso="Planta Baja" data-bx="600" data-by="160" data-bw="106" tabindex="0" role="button" aria-label="Aula 2">
    <g filter="url(#sh)"><rect class="salon-marco" x="600" y="160" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="600" y="160" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="640.0" y="236" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="660.0" cy="253" r="2.2" fill="#003f25"/>
    <rect x="609" y="194" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="653.0" y="213" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 2</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-3" data-salon-id="aula-3" data-piso="Planta Baja" data-bx="712" data-by="160" data-bw="106" tabindex="0" role="button" aria-label="Aula 3">
    <g filter="url(#sh)"><rect class="salon-marco" x="712" y="160" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="712" y="160" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="752.0" y="236" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="772.0" cy="253" r="2.2" fill="#003f25"/>
    <rect x="721" y="194" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="765.0" y="213" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 3</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-4" data-salon-id="aula-4" data-piso="Planta Baja" data-bx="824" data-by="160" data-bw="106" tabindex="0" role="button" aria-label="Aula 4">
    <g filter="url(#sh)"><rect class="salon-marco" x="824" y="160" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="824" y="160" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="864.0" y="236" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="884.0" cy="253" r="2.2" fill="#003f25"/>
    <rect x="833" y="194" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="877.0" y="213" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 4</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-5" data-salon-id="aula-5" data-piso="Planta Baja" data-bx="936" data-by="160" data-bw="106" tabindex="0" role="button" aria-label="Aula 5">
    <g filter="url(#sh)"><rect class="salon-marco" x="936" y="160" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="936" y="160" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="976.0" y="236" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="996.0" cy="253" r="2.2" fill="#003f25"/>
    <rect x="945" y="194" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="989.0" y="213" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 5</text>
  </g>

  <rect x="40" y="280" width="1002" height="14" rx="7" fill="#e6e0cc"/>
  <line x1="50" y1="287" x2="1032" y2="287" stroke="#fff" stroke-width="2" stroke-dasharray="10 8"/>

  <!-- PRIMER PISO -->
  <rect x="40" y="334" width="190" height="30" rx="15" fill="#00693e" stroke="#d4a017" stroke-width="2.5"/>
  <text x="135.0" y="355" text-anchor="middle" font-size="16" font-weight="800" fill="#f3cf5b" letter-spacing="1.5">PRIMER PISO</text>

  <g class="salon-interactivo" id="salon-aula-digital-1" data-salon-id="aula-digital-1" data-piso="Primer Piso" data-bx="40" data-by="380" data-bw="106" tabindex="0" role="button" aria-label="Aula Digital 1">
    <g filter="url(#sh)"><rect class="salon-marco" x="40" y="380" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="40" y="380" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="80.0" y="456" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="100.0" cy="473" r="2.2" fill="#003f25"/>
    <rect x="49" y="414" width="88" height="42" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="93.0" y="433" text-anchor="middle" font-size="11.5" font-weight="800" fill="#003f25">Aula</text>
    <text x="93.0" y="447" text-anchor="middle" font-size="11.5" font-weight="800" fill="#003f25">Digital 1</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-digital-2" data-salon-id="aula-digital-2" data-piso="Primer Piso" data-bx="152" data-by="380" data-bw="106" tabindex="0" role="button" aria-label="Aula Digital 2">
    <g filter="url(#sh)"><rect class="salon-marco" x="152" y="380" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="152" y="380" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="192.0" y="456" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="212.0" cy="473" r="2.2" fill="#003f25"/>
    <rect x="161" y="414" width="88" height="42" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="205.0" y="433" text-anchor="middle" font-size="11.5" font-weight="800" fill="#003f25">Aula</text>
    <text x="205.0" y="447" text-anchor="middle" font-size="11.5" font-weight="800" fill="#003f25">Digital 2</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-digital-3" data-salon-id="aula-digital-3" data-piso="Primer Piso" data-bx="264" data-by="380" data-bw="106" tabindex="0" role="button" aria-label="Aula Digital 3">
    <g filter="url(#sh)"><rect class="salon-marco" x="264" y="380" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="264" y="380" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="304.0" y="456" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="324.0" cy="473" r="2.2" fill="#003f25"/>
    <rect x="273" y="414" width="88" height="42" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="317.0" y="433" text-anchor="middle" font-size="11.5" font-weight="800" fill="#003f25">Aula</text>
    <text x="317.0" y="447" text-anchor="middle" font-size="11.5" font-weight="800" fill="#003f25">Digital 3</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-6b" data-salon-id="aula-6b" data-piso="Primer Piso" data-bx="376" data-by="380" data-bw="106" tabindex="0" role="button" aria-label="Aula 6B">
    <g filter="url(#sh)"><rect class="salon-marco" x="376" y="380" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="376" y="380" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="416.0" y="456" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="436.0" cy="473" r="2.2" fill="#003f25"/>
    <rect x="385" y="414" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="429.0" y="433" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 6B</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-6" data-salon-id="aula-6" data-piso="Primer Piso" data-bx="488" data-by="380" data-bw="106" tabindex="0" role="button" aria-label="Aula 6">
    <g filter="url(#sh)"><rect class="salon-marco" x="488" y="380" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="488" y="380" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="528.0" y="456" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="548.0" cy="473" r="2.2" fill="#003f25"/>
    <rect x="497" y="414" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="541.0" y="433" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 6</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-7" data-salon-id="aula-7" data-piso="Primer Piso" data-bx="600" data-by="380" data-bw="106" tabindex="0" role="button" aria-label="Aula 7">
    <g filter="url(#sh)"><rect class="salon-marco" x="600" y="380" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="600" y="380" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="640.0" y="456" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="660.0" cy="473" r="2.2" fill="#003f25"/>
    <rect x="609" y="414" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="653.0" y="433" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 7</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-8" data-salon-id="aula-8" data-piso="Primer Piso" data-bx="712" data-by="380" data-bw="106" tabindex="0" role="button" aria-label="Aula 8">
    <g filter="url(#sh)"><rect class="salon-marco" x="712" y="380" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="712" y="380" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="752.0" y="456" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="772.0" cy="473" r="2.2" fill="#003f25"/>
    <rect x="721" y="414" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="765.0" y="433" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 8</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-9" data-salon-id="aula-9" data-piso="Primer Piso" data-bx="824" data-by="380" data-bw="106" tabindex="0" role="button" aria-label="Aula 9">
    <g filter="url(#sh)"><rect class="salon-marco" x="824" y="380" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="824" y="380" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="864.0" y="456" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="884.0" cy="473" r="2.2" fill="#003f25"/>
    <rect x="833" y="414" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="877.0" y="433" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 9</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-10" data-salon-id="aula-10" data-piso="Primer Piso" data-bx="936" data-by="380" data-bw="106" tabindex="0" role="button" aria-label="Aula 10">
    <g filter="url(#sh)"><rect class="salon-marco" x="936" y="380" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="936" y="380" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="976.0" y="456" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="996.0" cy="473" r="2.2" fill="#003f25"/>
    <rect x="945" y="414" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="989.0" y="433" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 10</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-11" data-salon-id="aula-11" data-piso="Primer Piso" data-bx="1048" data-by="380" data-bw="106" tabindex="0" role="button" aria-label="Aula 11">
    <g filter="url(#sh)"><rect class="salon-marco" x="1048" y="380" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="1048" y="380" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="1088.0" y="456" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="1108.0" cy="473" r="2.2" fill="#003f25"/>
    <rect x="1057" y="414" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="1101.0" y="433" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 11</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-12" data-salon-id="aula-12" data-piso="Primer Piso" data-bx="1160" data-by="380" data-bw="106" tabindex="0" role="button" aria-label="Aula 12">
    <g filter="url(#sh)"><rect class="salon-marco" x="1160" y="380" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="1160" y="380" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="1200.0" y="456" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="1220.0" cy="473" r="2.2" fill="#003f25"/>
    <rect x="1169" y="414" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="1213.0" y="433" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 12</text>
  </g>

  <rect x="40" y="500" width="1226" height="14" rx="7" fill="#e6e0cc"/>
  <line x1="50" y1="507" x2="1256" y2="507" stroke="#fff" stroke-width="2" stroke-dasharray="10 8"/>

  <!-- SEGUNDO PISO -->
  <rect x="40" y="554" width="190" height="30" rx="15" fill="#00693e" stroke="#d4a017" stroke-width="2.5"/>
  <text x="135.0" y="575" text-anchor="middle" font-size="16" font-weight="800" fill="#f3cf5b" letter-spacing="1.5">SEGUNDO PISO</text>

  <g class="salon-interactivo" id="salon-aula-13" data-salon-id="aula-13" data-piso="Segundo Piso" data-bx="40" data-by="600" data-bw="106" tabindex="0" role="button" aria-label="Aula 13">
    <g filter="url(#sh)"><rect class="salon-marco" x="40" y="600" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="40" y="600" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="80.0" y="676" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="100.0" cy="693" r="2.2" fill="#003f25"/>
    <rect x="49" y="634" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="93.0" y="653" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 13</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-14" data-salon-id="aula-14" data-piso="Segundo Piso" data-bx="152" data-by="600" data-bw="106" tabindex="0" role="button" aria-label="Aula 14">
    <g filter="url(#sh)"><rect class="salon-marco" x="152" y="600" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="152" y="600" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="192.0" y="676" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="212.0" cy="693" r="2.2" fill="#003f25"/>
    <rect x="161" y="634" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="205.0" y="653" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 14</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-15" data-salon-id="aula-15" data-piso="Segundo Piso" data-bx="264" data-by="600" data-bw="106" tabindex="0" role="button" aria-label="Aula 15">
    <g filter="url(#sh)"><rect class="salon-marco" x="264" y="600" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="264" y="600" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="304.0" y="676" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="324.0" cy="693" r="2.2" fill="#003f25"/>
    <rect x="273" y="634" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="317.0" y="653" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 15</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-16" data-salon-id="aula-16" data-piso="Segundo Piso" data-bx="376" data-by="600" data-bw="106" tabindex="0" role="button" aria-label="Aula 16">
    <g filter="url(#sh)"><rect class="salon-marco" x="376" y="600" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="376" y="600" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="416.0" y="676" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="436.0" cy="693" r="2.2" fill="#003f25"/>
    <rect x="385" y="634" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="429.0" y="653" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 16</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-17" data-salon-id="aula-17" data-piso="Segundo Piso" data-bx="488" data-by="600" data-bw="106" tabindex="0" role="button" aria-label="Aula 17">
    <g filter="url(#sh)"><rect class="salon-marco" x="488" y="600" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="488" y="600" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="528.0" y="676" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="548.0" cy="693" r="2.2" fill="#003f25"/>
    <rect x="497" y="634" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="541.0" y="653" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 17</text>
  </g>

  <g class="salon-interactivo" id="salon-auditorio-ruiz-castaneda" data-salon-id="auditorio-ruiz-castaneda" data-piso="Segundo Piso" data-bx="600" data-by="600" data-bw="218" tabindex="0" role="button" aria-label="Auditorio Dr. Maximiliano Ruiz Castañeda">
    <g filter="url(#sh)"><rect class="salon-marco" x="600" y="600" width="218" height="110" rx="12" fill="url(#aud)" stroke="#8a6508" stroke-width="2"/><rect x="600" y="600" width="218" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="687.0" y="678" width="44" height="32" rx="4" fill="#003f25" stroke="#001f12"/><line x1="709.0" y1="678" x2="709.0" y2="710" stroke="#001f12"/>
    <rect x="609" y="628" width="200" height="56" rx="8" fill="#fffdf2" stroke="#8a6508" stroke-width="1.5"/>
    <text x="709.0" y="647" text-anchor="middle" font-size="11.5" font-weight="800" fill="#003f25">Auditorio</text>
    <text x="709.0" y="661" text-anchor="middle" font-size="11.5" font-weight="800" fill="#003f25">“Dr. Maximiliano</text>
    <text x="709.0" y="675" text-anchor="middle" font-size="11.5" font-weight="800" fill="#003f25">Ruiz Castañeda”</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-18b" data-salon-id="aula-18b" data-piso="Segundo Piso" data-bx="824" data-by="600" data-bw="106" tabindex="0" role="button" aria-label="Aula 18B">
    <g filter="url(#sh)"><rect class="salon-marco" x="824" y="600" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="824" y="600" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="864.0" y="676" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="884.0" cy="693" r="2.2" fill="#003f25"/>
    <rect x="833" y="634" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="877.0" y="653" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 18B</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-18" data-salon-id="aula-18" data-piso="Segundo Piso" data-bx="936" data-by="600" data-bw="106" tabindex="0" role="button" aria-label="Aula 18">
    <g filter="url(#sh)"><rect class="salon-marco" x="936" y="600" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="936" y="600" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="976.0" y="676" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="996.0" cy="693" r="2.2" fill="#003f25"/>
    <rect x="945" y="634" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="989.0" y="653" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 18</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-19b" data-salon-id="aula-19b" data-piso="Segundo Piso" data-bx="1048" data-by="600" data-bw="106" tabindex="0" role="button" aria-label="Aula 19B">
    <g filter="url(#sh)"><rect class="salon-marco" x="1048" y="600" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="1048" y="600" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="1088.0" y="676" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="1108.0" cy="693" r="2.2" fill="#003f25"/>
    <rect x="1057" y="634" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="1101.0" y="653" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 19B</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-19" data-salon-id="aula-19" data-piso="Segundo Piso" data-bx="1160" data-by="600" data-bw="106" tabindex="0" role="button" aria-label="Aula 19">
    <g filter="url(#sh)"><rect class="salon-marco" x="1160" y="600" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="1160" y="600" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="1200.0" y="676" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="1220.0" cy="693" r="2.2" fill="#003f25"/>
    <rect x="1169" y="634" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="1213.0" y="653" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 19</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-20" data-salon-id="aula-20" data-piso="Segundo Piso" data-bx="1272" data-by="600" data-bw="106" tabindex="0" role="button" aria-label="Aula 20">
    <g filter="url(#sh)"><rect class="salon-marco" x="1272" y="600" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="1272" y="600" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="1312.0" y="676" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="1332.0" cy="693" r="2.2" fill="#003f25"/>
    <rect x="1281" y="634" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="1325.0" y="653" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 20</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-21" data-salon-id="aula-21" data-piso="Segundo Piso" data-bx="1384" data-by="600" data-bw="106" tabindex="0" role="button" aria-label="Aula 21">
    <g filter="url(#sh)"><rect class="salon-marco" x="1384" y="600" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="1384" y="600" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="1424.0" y="676" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="1444.0" cy="693" r="2.2" fill="#003f25"/>
    <rect x="1393" y="634" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="1437.0" y="653" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 21</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-22" data-salon-id="aula-22" data-piso="Segundo Piso" data-bx="1496" data-by="600" data-bw="106" tabindex="0" role="button" aria-label="Aula 22">
    <g filter="url(#sh)"><rect class="salon-marco" x="1496" y="600" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="1496" y="600" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="1536.0" y="676" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="1556.0" cy="693" r="2.2" fill="#003f25"/>
    <rect x="1505" y="634" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="1549.0" y="653" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 22</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-23" data-salon-id="aula-23" data-piso="Segundo Piso" data-bx="1608" data-by="600" data-bw="106" tabindex="0" role="button" aria-label="Aula 23">
    <g filter="url(#sh)"><rect class="salon-marco" x="1608" y="600" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="1608" y="600" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="1648.0" y="676" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="1668.0" cy="693" r="2.2" fill="#003f25"/>
    <rect x="1617" y="634" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="1661.0" y="653" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 23</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-24" data-salon-id="aula-24" data-piso="Segundo Piso" data-bx="1720" data-by="600" data-bw="106" tabindex="0" role="button" aria-label="Aula 24">
    <g filter="url(#sh)"><rect class="salon-marco" x="1720" y="600" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="1720" y="600" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="1760.0" y="676" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="1780.0" cy="693" r="2.2" fill="#003f25"/>
    <rect x="1729" y="634" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="1773.0" y="653" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 24</text>
  </g>

  <g class="salon-interactivo" id="salon-aula-25" data-salon-id="aula-25" data-piso="Segundo Piso" data-bx="1832" data-by="600" data-bw="106" tabindex="0" role="button" aria-label="Aula 25">
    <g filter="url(#sh)"><rect class="salon-marco" x="1832" y="600" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="1832" y="600" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="1872.0" y="676" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="1892.0" cy="693" r="2.2" fill="#003f25"/>
    <rect x="1841" y="634" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="1885.0" y="653" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 25</text>
  </g>

  <rect x="40" y="720" width="1898" height="14" rx="7" fill="#e6e0cc"/>
  <line x1="50" y1="727" x2="1928" y2="727" stroke="#fff" stroke-width="2" stroke-dasharray="10 8"/>
  <rect x="40" y="800" width="1904" height="4" rx="2" fill="#d4a017" opacity=".6"/>

  <!-- EDIFICIO C -->
  <text x="992.0" y="860" text-anchor="middle" font-size="40" font-weight="900" fill="#00693e" letter-spacing="3">EDIFICIO “C”</text>
  <rect x="932.0" y="870" width="120" height="5" rx="2.5" fill="#d4a017"/>

  <g class="salon-interactivo" id="salon-aula-28" data-salon-id="aula-28" data-piso="Edificio C" data-bx="939" data-by="900" data-bw="106" tabindex="0" role="button" aria-label="Aula 28">
    <g filter="url(#sh)"><rect class="salon-marco" x="939.0" y="900" width="106" height="110" rx="12" fill="url(#aula)" stroke="#003f25" stroke-width="2"/><rect x="939.0" y="900" width="106" height="55.0" rx="12" fill="url(#roof)"/></g>
    <rect x="979.0" y="976" width="26" height="34" rx="4" fill="#d4a017" stroke="#8a6508" stroke-width="1.5"/><circle cx="999.0" cy="993" r="2.2" fill="#003f25"/>
    <rect x="948.0" y="934" width="88" height="28" rx="8" fill="#fffdf2" stroke="#003f25" stroke-width="1.5"/>
    <text x="992.0" y="953" text-anchor="middle" font-size="13" font-weight="800" fill="#003f25">Aula 28</text>
  </g>
  <rect x="919.0" y="1020" width="146" height="14" rx="7" fill="#e6e0cc"/>
</svg>
  `;
  /* === FIN DEL CONTENIDO SVG DE salones.svg === */

  function crearElementoSvg(etiqueta, atributos) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', etiqueta);
    Object.keys(atributos).forEach(function (clave) {
      el.setAttribute(clave, String(atributos[clave]));
    });
    return el;
  }

  function renderizarMapaSVG(contenedor) {
    if (!contenedor) return;
    contenedor.innerHTML = PLANTILLA_PLANO_SVG;

    // Inyecta el contenedor de insignia de ocupación en cada salón
    const nodosSalones = contenedor.querySelectorAll('.salon-interactivo');
    nodosSalones.forEach(function (nodo) {
      const bx = Number(nodo.getAttribute('data-bx')) || 0;
      const by = Number(nodo.getAttribute('data-by')) || 0;
      const bw = Number(nodo.getAttribute('data-bw')) || 106;

      const grupoInsignia = crearElementoSvg('g', {
        class: 'salon-badge-ocupacion',
        'pointer-events': 'none'
      });

      const rectInsignia = crearElementoSvg('rect', {
        x: bx + bw - 34,
        y: by + 6,
        width: 28,
        height: 18,
        rx: 9,
        fill: '#ffffff',
        stroke: '#003f25',
        'stroke-width': 1.5
      });

      const textoInsignia = crearElementoSvg('text', {
        x: bx + bw - 20,
        y: by + 18.5,
        'text-anchor': 'middle',
        'font-size': 11,
        'font-weight': 800,
        fill: '#003f25'
      });
      textoInsignia.textContent = '0';

      const grupoPuntos = crearElementoSvg('g', {
        class: 'salon-puntos-lic'
      });

      grupoInsignia.appendChild(rectInsignia);
      grupoInsignia.appendChild(textoInsignia);
      grupoInsignia.appendChild(grupoPuntos);
      nodo.appendChild(grupoInsignia);
    });
  }

  function actualizarInsigniasMapa(contenedor, estadisticasPorSalon, salonSeleccionadoId) {
    if (!contenedor) return;
    const nodosSalones = contenedor.querySelectorAll('.salon-interactivo');

    nodosSalones.forEach(function (nodo) {
      const salonId = nodo.getAttribute('data-salon-id');
      const stats = estadisticasPorSalon[salonId] || { total: 0, licenciaturas: [] };
      const esSeleccionado = salonId === salonSeleccionadoId;
      nodo.classList.toggle('seleccionado', esSeleccionado);

      const rectInsignia = nodo.querySelector('.salon-badge-ocupacion rect');
      const textoInsignia = nodo.querySelector('.salon-badge-ocupacion text');
      const grupoPuntos = nodo.querySelector('.salon-puntos-lic');

      if (rectInsignia && textoInsignia) {
        textoInsignia.textContent = String(stats.total);
        if (stats.total > 0) {
          rectInsignia.setAttribute('fill', '#f3cf5b');
          rectInsignia.setAttribute('stroke', '#8a6508');
          textoInsignia.setAttribute('fill', '#003f25');
        } else {
          rectInsignia.setAttribute('fill', '#ffffff');
          rectInsignia.setAttribute('stroke', '#64748b');
          textoInsignia.setAttribute('fill', '#64748b');
        }
      }

      if (grupoPuntos) {
        grupoPuntos.innerHTML = '';
        const bx = Number(nodo.getAttribute('data-bx')) || 0;
        const by = Number(nodo.getAttribute('data-by')) || 0;
        const colores = {
          medicina: '#1a1a1a',
          nutricion: '#1b7a43',
          bioingenieria: '#1565c0'
        };

        stats.licenciaturas.forEach(function (lic, indice) {
          const punto = crearElementoSvg('circle', {
            cx: bx + 14 + indice * 13,
            cy: by + 15,
            r: 5,
            fill: colores[lic] || '#1a1a1a',
            stroke: '#ffffff',
            'stroke-width': 1.5
          });
          grupoPuntos.appendChild(punto);
        });
      }
    });
  }

  AppSalones.MapaSVG = {
    PLANTILLA_PLANO_SVG: PLANTILLA_PLANO_SVG,
    renderizarMapaSVG: renderizarMapaSVG,
    actualizarInsigniasMapa: actualizarInsigniasMapa
  };
})(window);
