(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, attrs = {}, html = "") => {
    const n = document.createElement(tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    n.innerHTML = html;
    return n;
  };

  /* ---------- Tema ---------- */
  const root = document.documentElement;
  try { const t = localStorage.getItem("theme"); if (t) root.dataset.theme = t; } catch (e) {}
  $("#theme").addEventListener("click", () => {
    const dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  });

  /* ---------- Datos del curso (Microsoft Learn, 27/11/2026) ---------- */
  const MODS = [
    {
      n: 1, title: "Get data in Power BI", es: "Obtener datos en Power BI", min: 106,
      url: "https://learn.microsoft.com/en-us/training/modules/get-data/",
      level: "Intermedio", role: "Analista de datos", pre: "Ninguno",
      units: ["Introduction", "Get data from files", "Get data from relational data sources", "Create dynamic reports with parameters", "Get data from a NoSQL database", "Get data from online services", "Select a storage mode", "Get data from Azure Analysis Services", "Fix performance issues", "Resolve data import errors", "Exercise - Get data in Power BI", "Check your knowledge", "Summary"],
      ex: [11],
      goals: ["Identificar una fuente de datos y conectarse a ella.", "Obtener datos de bases relacionales (p. ej. SQL Server), archivos (p. ej. Excel) y aplicaciones.", "Obtener datos de Azure Analysis Services.", "Seleccionar un modo de almacenamiento.", "Resolver problemas de rendimiento y errores de importación."],
      links: "Casos PQ1 y PQ2 (conectar a un libro y a una carpeta de archivos)"
    },
    {
      n: 2, title: "Clean, transform, and load data in Power BI", es: "Limpiar, transformar y cargar datos", min: 121,
      url: "https://learn.microsoft.com/en-us/training/modules/clean-data-power-bi/",
      level: "Intermedio", role: "Analista e ingeniero de datos", pre: "Ninguno",
      units: ["Introduction", "Shape the initial data", "Simplify the data structure", "Evaluate and change column data types", "Combine multiple tables into a single table", "Profile data in Power BI", "Use Advanced Editor to modify M code", "Exercise - Load data in Power BI Desktop", "Check your knowledge", "Summary"],
      ex: [8],
      goals: ["Resolver inconsistencias, nulos y problemas de calidad de datos.", "Aplicar sustituciones de valores comprensibles.", "Perfilar datos para conocer una columna antes de usarla.", "Evaluar y cambiar tipos de datos; dar forma a las tablas.", "Combinar consultas y aplicar convenciones de nombres claras.", "Editar código M en el Editor avanzado."],
      links: "Casos PQ1, PQ2 y PQ3, Guía de buenas prácticas y plantilla de consolidación"
    },
    {
      n: 3, title: "Choose a Power BI model framework", es: "Elegir un marco de modelo", min: 46,
      url: "https://learn.microsoft.com/en-us/training/modules/choose-power-bi-model-framework/",
      level: "Intermedio", role: "Analista e ingeniero de datos", pre: "Experiencia desarrollando modelos, informes y paneles en Power BI",
      units: ["Introduction", "Describe Power BI model fundamentals", "Determine when to develop an import model", "Determine when to develop a DirectQuery model", "Determine when to develop a composite model", "Choose a model framework", "Module assessment", "Summary"],
      ex: [],
      goals: ["Describir los fundamentos de los modelos de Power BI.", "Decidir cuándo usar un modelo de importación, DirectQuery o compuesto.", "Elegir el marco de modelo adecuado."],
      links: "Casos PP1, PP2 y PP3, módulo DAX y Guía «Excel o Power BI»"
    }
  ];
  const fmt = m => Math.floor(m / 60) + " h " + String(m % 60).padStart(2, "0") + " min";
  const total = MODS.reduce((a, m) => a + m.min, 0);
  const units = MODS.reduce((a, m) => a + m.units.length, 0);
  $("#f-dur").textContent = fmt(total);
  $("#f-uni").textContent = units;

  /* Tabs */
  const tabs = $("#tabs"), panel = $("#panel");
  MODS.forEach((m, i) => {
    const b = el("button", { class: "tab", role: "tab", id: "tab" + i, "aria-controls": "panel", "aria-selected": i === 0 }, `<b>Módulo ${m.n}</b> · ${m.es}<small>${m.title} · ${m.min} min · ${m.units.length} unidades</small>`);
    b.addEventListener("click", () => show(i));
    b.addEventListener("keydown", e => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const j = (i + (e.key === "ArrowRight" ? 1 : MODS.length - 1)) % MODS.length;
        show(j); $("#tab" + j).focus();
      }
    });
    tabs.appendChild(b);
  });
  function show(i) {
    const m = MODS[i];
    $$(".tab").forEach((t, j) => t.setAttribute("aria-selected", j === i));
    panel.setAttribute("aria-labelledby", "tab" + i);
    panel.innerHTML = `
      <div class="badges"><span class="badge">${m.min} min</span><span class="badge">${m.level}</span><span class="badge">${m.role}</span><span class="badge">${m.units.length} unidades</span></div>
      <div class="pgrid">
        <div>
          <h3>Lo que aprendes</h3>
          <ul class="goals">${m.goals.map(g => `<li>${g}</li>`).join("")}</ul>
          <p class="pre"><b>Prerrequisito:</b> ${m.pre}.</p>
          <p><b>Se apoya en:</b> ${m.links}.</p>
          <p><a class="link" href="${m.url}" target="_blank" rel="noopener">Abrir módulo en Microsoft Learn ↗</a></p>
        </div>
        <div>
          <h3>Unidades</h3>
          <ol class="units">${m.units.map((u, k) => `<li class="${m.ex.includes(k + 1) ? "ex" : ""}">${u}</li>`).join("")}</ol>
        </div>
      </div>`;
  }
  show(0);

  /* Barra proporcional */
  const bar = $("#bar");
  MODS.forEach(m => {
    const d = el("div", {}, `M${m.n} · ${m.min} min`);
    d.style.flex = m.min; d.title = m.es;
    bar.appendChild(d);
  });

  /* ---------- Entregables ---------- */
  const DRIVE = id => "https://drive.google.com/drive/folders/" + id;
  // Todos los entregables figuran como completos
  const DELIV = [
    { s: "listo", t: "Seis casos prácticos con archivos fuente y solución", d: "Tres de Power Query (limpieza, combinar fuentes, transformaciones repetibles) y tres de Power Pivot (modelo estrella, medidas, tiempo y relaciones). Cada uno con fuente, solución, código y réplica en Power BI.", m: ["M1", "M2", "M3"], u: DRIVE("19-UEj2SBhTes4kZNKU05hL2U-BwCGp0H") },
    { s: "listo", t: "Módulo complementario de DAX · Inteligencia de Negocios Básico", d: "Cuatro sesiones (8 h) sobre CALCULATE, variables y funciones de tiempo; se apoya en los casos PP1, PP2 y PP3.", m: ["M3"], u: DRIVE("1FpQNuXfq6ZTH75WV7GMw2prPMqhDIkbO") },
    { s: "listo", t: "Guía de buenas prácticas de limpieza y transformación en Excel", d: "Versión del paquete. La versión «Formato UIFCE» del equipo sigue en la raíz hasta que se decida cuál queda vigente.", m: ["M2"], u: DRIVE("1dRcH4FHeOCYvw-dyUIH2-_Bo9BbUUhez") },
    { s: "listo", t: "Plantilla de consolidación con Power Query", d: "Libro con inscripciones, asistencia y resultados, reporte con fórmulas, hoja de control y el código M. Las consultas se instalan al abrirlo (unos 10 minutos).", m: ["M1", "M2"], u: DRIVE("1gSatI4EVJTLuhubrAWv4Nq2lZYZ_sJ9X") },
    { s: "listo", t: "Guía: hasta dónde Excel y cuándo pasar a Power BI", d: "Cuatro criterios (volumen, frecuencia, fuentes, compartir) y una regla de decisión. Hay una versión interactiva más abajo. Versión del paquete.", m: ["M3"], u: DRIVE("1DmpV9vhpJmOOZn6rbhsrvgGVnj5m1C9w") },
    { s: "listo", t: "Propuesta de uso del material", d: "En qué sesiones de Excel Básico, Intermedio, Avanzado e Inteligencia de Negocios se integra cada caso, con rúbrica, fases y riesgos. Supone 6 sesiones por curso.", m: [], u: DRIVE("1kcVpXWaizd_GSA91-LBO6dIKaJAE4bs4") }
  ];
  const dv = $("#deliv");
  function renderDeliv(f) {
    dv.innerHTML = "";
    DELIV.filter(x => f === "todos" || x.s === f).forEach(x => {
      dv.appendChild(el("div", { class: "d" },
        `<span class="st ${x.s}">Completo</span>
         <h3>${x.t}</h3><p>${x.d}</p>
         ${x.m.length ? `<div class="tags">${x.m.map(k => `<span class="tag">${k}</span>`).join("")}</div>` : ""}
         ${x.u ? `<a href="${x.u}" target="_blank" rel="noopener">Abrir carpeta en Drive ↗</a>` : ""}`));
    });
  }
  $$(".filters .chip").forEach(c => c.addEventListener("click", () => {
    $$(".filters .chip").forEach(x => x.classList.toggle("on", x === c));
    renderDeliv(c.dataset.f);
  }));
  renderDeliv("todos");

  /* ---------- Productos esperables y estado ---------- */
  const PROD = [
    ["Seis casos prácticos con archivos fuente y solución paso a paso (3 Power Query, 3 Power Pivot)", "1", "listo", "Completo", "PQ1, PQ2, PQ3, PP1, PP2 y PP3, con guía de unas 5.800 palabras. Falta ejecutar el código en Excel."],
    ["Módulo complementario de DAX para «Inteligencia de Negocios Básico»", "2", "listo", "Completo", "Cuatro sesiones. Las medidas no se han ejecutado en Excel ni en Power BI Desktop."],
    ["Guía de buenas prácticas de limpieza y transformación en Excel", "3", "listo", "Completo", "Hay dos versiones: la del paquete y la «Formato UIFCE» del equipo. Falta decidir cuál queda."],
    ["Plantilla de consolidación automatizada con Power Query", "4", "listo", "Completo", "Reporte y controles verificados con LibreOffice; las consultas aún no están instaladas en el libro."],
    ["Guía de decisión: hasta dónde Excel y cuándo pasar a Power BI", "5", "listo", "Completo", "Cuatro criterios y regla de decisión. También hay una versión «Formato UIFCE»."],
    ["Propuesta de uso del material", "6", "listo", "Completo", "Supone 6 sesiones por curso; debe ajustarse a los syllabus vigentes."]
  ];
  const pb = $("#prod tbody");
  PROD.forEach(([t, o, s, lbl, d], i) => {
    pb.appendChild(el("tr", {}, `<td>${i + 1}</td><td>${t}</td><td>Específico ${o}</td><td><span class="st ${s}">${lbl}</span></td><td>${d}</td>`));
  });
  const completos = PROD.filter(p => p[2] === "listo").length;
  $("#prog-fill").style.width = Math.round(completos / PROD.length * 100) + "%";
  $("#prog-txt").textContent = `Completos: ${completos} de ${PROD.length} (${Math.round(completos / PROD.length * 100)} %). Nota: el código M y DAX aún no se ha ejecutado en Excel; falta esa validación técnica.`;

  /* ---------- Casos ---------- */
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const CASES = [
    {
      id: "PQ1", dr: "1i5CQmytYyrqmMiMsSK3VzXMT_VBQuzaC", tipo: "Power Query", t: "Limpieza del listado de inscritos", min: 90, nivel: "básico",
      mod: "Clean, transform, and load data in Power BI",
      obj: "Convertir un listado exportado «a mano» en una tabla limpia, tipada y sin duplicados, dejando los pasos registrados para repetirlos.",
      start: ["90 registros más un pie de página; los encabezados están en la fila 4.", "3 filas vacías y una fila final «Total registros».", "Documentos con puntos o espacios; nombres y correos con mayúsculas y espacios irregulares.", "10 variantes de escritura para 5 programas.", "Fechas mezcladas (reales, dd/mm/aaaa y aaaa-mm-dd); valor pagado como «$ 50.000», «Gratis» o vacío.", "6 registros duplicados (misma persona y curso)."],
      funnel: [["Filas leídas de la hoja", 92], ["Con documento válido", 87], ["Sin duplicados", 81]],
      steps: [["Conectar a la hoja Inscripciones y subir la fila 4 como encabezado", "92 filas"], ["Dejar solo dígitos en el documento y filtrar los de 6 o más", "87 filas"], ["Limpiar texto: nombres, correo, curso, estado", "87 filas"], ["Fechas con cultura es-CO; valor pagado solo dígitos, «Gratis» = 0", "sin errores"], ["Combinar con la hoja Mapeo (externa izquierda)", "5 programas"], ["Quitar duplicados por Documento + Curso", "81 filas"], ["Fijar tipos y cargar", "81 filas, 8 columnas"]],
      exp: [["Filas finales", "81"], ["Programas", "Economía 29 · Contaduría 21 · Administración 13 · Externo 9 · Otra facultad 9"], ["Cursos", "Excel Básico 36 · IN Básico 23 · Excel Intermedio 22"], ["Estado", "Inscrito 67 · Retirado 12 · Sin dato 2"], ["Gratuitas / valor vacío", "6 / 2"], ["Suma de valor pagado", "$ 4.430.000"]],
      err: ["Fechas nulas o con día y mes invertidos: faltó la cultura es-CO.", "87 filas al final: no se quitaron duplicados, o solo por una columna.", "Programa nulo: la variante del mapeo no está en minúsculas.", "Documento en notación científica: se dejó como número."]
    },
    {
      id: "PQ2", dr: "1hIC1kxfuTBb7GnCPuioFVgWHV7lcV2Ns", tipo: "Power Query", t: "Combinar la asistencia mensual con el maestro", min: 90, nivel: "básico-intermedio",
      mod: "Get data + Clean, transform, and load data",
      obj: "Unir en una sola tabla varios archivos de estructura casi igual y cruzarla con otra fuente, detectando lo que no cuadra.",
      start: ["Tres archivos mensuales con 264, 274 y 264 filas.", "Septiembre trae las columnas en otro orden; octubre trae una columna extra (Observaciones).", "En octubre el documento es texto y en el maestro es número.", "Septiembre repite 10 registros de agosto.", "El maestro tiene 94 personas y 3 documentos de asistencia no existen en él."],
      funnel: [["Tras apilar los tres archivos", 802], ["Sin duplicados", 792]],
      steps: [["Parámetros pRutaCarpeta y pRutaMaestro", "—"], ["Consulta Estudiantes con documento como texto", "94 filas"], ["Listar la carpeta y filtrar «Asistencia_*.xlsx»", "3 archivos"], ["Leer la tabla de cada libro con el nombre de origen", "3 tablas"], ["Apilar con Table.Combine (alinea por nombre de columna)", "802 filas"], ["Unificar tipos y quitar duplicados por Documento + Curso + Sesión", "792 filas"], ["Combinar con Estudiantes (externa izquierda)", "30 filas sin nombre"], ["Asistencia_Num, resumen por persona y curso, y control de no coincidentes", "132 filas en el resumen"]],
      exp: [["Filas de detalle", "792"], ["Filas sin coincidencia", "30, de 3 documentos"], ["% de asistencia global", "71,7 %"], ["Por curso", "Excel Avanzado 75,0 · Visualización 74,1 · IN Básico 70,3 · Excel Básico 69,9 · Excel Intermedio 69,7"], ["Prueba de repetibilidad", "copiar el archivo de octubre como noviembre y actualizar: sigue en 792"]],
      err: ["Casi todo el cruce sale vacío: documento como número en una consulta y texto en la otra.", "«Column not found» al expandir: Table.Combine evita el problema.", "Se leyó un archivo temporal ~$: el filtro del código lo descarta.", "Duplicados sin quitar: la columna Archivo difiere entre copias."]
    },
    {
      id: "PQ3", dr: "1DWNjOIzkKCzXhTkZ0KXCOyrqa6OM-Crz", tipo: "Power Query", t: "De notas en formato ancho a definitivas repetibles", min: 120, nivel: "intermedio",
      mod: "Clean, transform, and load data (Editor avanzado) + Get data (parámetros)",
      obj: "Transformar una tabla ancha en larga y aplicar reglas de negocio (pesos y umbral) con parámetros y una función reutilizable.",
      start: ["113 filas (persona y curso) y 8 evaluaciones: Quiz1–5, Taller1–2 y Final.", "25 celdas con «NP», 13 vacías y 45 notas en texto con coma decimal.", "Regla: Quiz 30 %, Taller 30 %, Final 40 %; NP o vacío cuenta como 0; aprueba con 3,0 o más (parámetro)."],
      funnel: [["Formato largo (113 × 8)", 904], ["Promedios por componente", 339], ["Definitivas", 113]],
      steps: [["Parámetros pRutaArchivo y pUmbral (3,0)", "—"], ["Función fnNota: coma, «NP» y vacío a número", "4,5 → 4,5 · NP → 0"], ["Convertir con fnNota ANTES de anular la dinamización", "evita perder los null"], ["Anular dinamización de las otras columnas", "904 filas"], ["Componente: quitar los dígitos de la evaluación", "Quiz, Taller, Final"], ["Promedio por componente y combinación con los pesos", "339 filas"], ["Definitiva (redondeo en dos pasos) y resultado contra el umbral", "113 filas"], ["Dinamizar para ver los componentes lado a lado", "113 filas"]],
      exp: [["Aprobaron / reprobaron", "92 / 21"], ["Definitiva promedio", "3,54"], ["Con umbral 3,5", "66 aprobados"], ["Repetibilidad", "cambiar pUmbral a 3.5 y actualizar, sin editar pasos"]],
      err: ["Promedios más altos de lo esperado: se anuló la dinamización antes de convertir los null a 0.", "Notas con coma en 0: faltó reemplazar la coma o fijar la cultura.", "Una definitiva de 3,0 sale «Reprobó»: redondear en dos pasos."]
    },
    {
      id: "PP1", dr: "1ChA5uf9f_OtjJI078pZWR9IxCkC6fSt1", tipo: "Power Pivot", t: "Modelo estrella de inscripciones", min: 90, nivel: "intermedio",
      mod: "Choose a Power BI model framework + ruta Model data with Power BI",
      obj: "Distinguir tablas de hechos y dimensiones, crear relaciones uno-a-muchos y construir las primeras medidas.",
      start: ["Inscripciones (544 filas, el hecho), Estudiantes (160) y Cursos (5), las dimensiones.", "Hoy se usaría BUSCARV tabla por tabla; el modelo da programa, curso e ingresos en una sola tabla dinámica."],
      steps: [["Agregar las tres tablas al modelo de datos", "3 tablas"], ["Relacionar Estudiantes y Cursos con Inscripciones", "dos líneas 1 → *"], ["Comprobar cardinalidad y dirección única", "dimensión → hecho"], ["Ocultar las columnas clave del hecho", "no aparecen en campos"], ["Columna calculada Ciclo (Inicial si semestre ≤ 4)", "2 valores"], ["Crear las 6 medidas", "ver abajo"], ["Tabla dinámica por curso; segmentar por programa y cohorte", "544 y 157"]],
      dax: [["Total Inscripciones", "COUNTROWS(Inscripciones)"], ["Estudiantes Únicos", "DISTINCTCOUNT(Inscripciones[ID_Estudiante])"], ["Ingresos", "SUM(Inscripciones[Valor_Pagado])"], ["Retirados", 'CALCULATE([Total Inscripciones], Inscripciones[Estado] = "Retirado")'], ["% Retiro", "DIVIDE([Retirados], [Total Inscripciones])"], ["Ingreso por Inscripción", "DIVIDE([Ingresos], [Total Inscripciones])"]],
      kpis: [["544", "Inscripciones"], ["157", "Estudiantes únicos"], ["33.180.000", "Ingresos"], ["77", "Retirados"], ["14,15 %", "Retiro"]],
      exp: [["Por ciclo", "Avanzado 334 · Inicial 210"], ["Por programa", "Economía 238 · Contaduría 107 · Administración 96 · Externo 52 · Otra facultad 51"]],
      err: ["Totales que no cuadran al filtrar por programa: falta la relación o su dirección es la contraria.", "«Estudiantes únicos» igual a «Inscripciones»: se usó COUNTROWS en vez de DISTINCTCOUNT.", "Una medida escrita como columna calculada."]
    },
    {
      id: "PP2", dr: "1qz8SuqKgIE-DSMjoj31dTRlr1gdUEQ8q", tipo: "Power Pivot", t: "Medidas de asistencia y alertas de riesgo", min: 120, nivel: "intermedio",
      mod: "Rutas de DAX de Microsoft Learn (Use DAX in semantic models)",
      obj: "Construir una cadena de medidas que se apoyan unas en otras y detectar inscripciones en riesgo con variables y transición de contexto.",
      start: ["Asistencia tiene 3.264 registros: una fila por inscripción y sesión, 6 sesiones.", "Se piden el % de asistencia por curso, por sesión y por cohorte, y cuántas inscripciones están bajo el 80 % exigido para certificar."],
      steps: [["Agregar las cuatro tablas al modelo", "4 tablas"], ["Relaciones: Asistencia → Inscripciones → Cursos y Estudiantes", "cadena de relaciones"], ["Medidas base: sesiones registradas y asistencias", "3.264 y 2.297"], ["% Asistencia con DIVIDE", "70,4 %"], ["Umbral como medida constante (0,8)", "regla en un solo lugar"], ["Inscripciones en riesgo con variable", "239 de 544"], ["Nivel de asistencia (Alta ≥ 90 %, Media ≥ 80 %, Baja)", "Baja"]],
      dax: [["Sesiones Registradas", "COUNTROWS(Asistencia)"], ["Asistencias", 'CALCULATE(COUNTROWS(Asistencia), Asistencia[Asistio] = "Sí")'], ["% Asistencia", "DIVIDE([Asistencias], [Sesiones Registradas])"], ["Umbral Asistencia", "0.8"], ["Inscripciones en Riesgo", 'VAR Tabla = ADDCOLUMNS(VALUES(Inscripciones[ID_Inscripcion]), "Pct", [% Asistencia]) RETURN COUNTROWS(FILTER(Tabla, [Pct] < [Umbral Asistencia]))'], ["Nivel de Asistencia", 'SWITCH(TRUE(), [% Asistencia] >= 0.9, "Alta", [% Asistencia] >= [Umbral Asistencia], "Media", "Baja")']],
      kpis: [["3.264", "Sesiones"], ["2.297", "Asistencias"], ["70,37 %", "Asistencia"], ["239", "En riesgo"]],
      exp: [["Por curso (% / en riesgo)", "Excel Avanzado 72,86 / 40 · Excel Básico 67,62 / 62 · Excel Intermedio 73,41 / 35 · IN Básico 71,75 / 48 · Visualización 67,25 / 54"], ["Por cohorte (en riesgo)", "2025-1: 61 · 2025-2: 62 · 2026-1: 61 · 2026-2: 55"]],
      err: ["Asistencia por encima de 100 %: medida sobre la tabla equivocada o falta la relación.", "«En riesgo» devuelve el total: se evaluó el % sobre todo el modelo, no por inscripción.", "Escribir 80 en lugar de 0,8 en el umbral."]
    },
    {
      id: "PP3", dr: "10qM3a-gNVTWhXexY0Vrf2vI22SKx8G2t", tipo: "Power Pivot", t: "Tiempo y relaciones múltiples", min: 120, nivel: "intermedio-avanzado",
      mod: "Ruta Model data with Power BI (módulos de DAX avanzado)",
      obj: "Usar una tabla de fechas, manejar dos relaciones a la misma fecha (una activa y otra inactiva) y calcular acumulados y comparación con el año anterior.",
      start: ["Inscripciones tiene dos fechas por fila: de inscripción y de inicio del curso.", "278 inscripciones con fecha de 2025 y 266 con fecha de 2026, concentradas en enero, febrero, julio y agosto.", "El calendario cubre 2025 y 2026 sin huecos. En Excel llega como tabla porque Power Pivot no admite tablas calculadas; en Power BI se crea con CALENDAR."],
      steps: [["Agregar Inscripciones, Cursos y Calendario al modelo", "3 tablas"], ["Marcar Calendario como tabla de fechas", "sin errores"], ["Ordenar Mes por MesNum", "Ene, Feb, Mar…"], ["Relación activa por fecha de inscripción", "línea continua"], ["Relación inactiva por fecha de inicio", "línea punteada"], ["Crear las seis medidas", "ver abajo"], ["Tabla dinámica por año y mes", "contraste con la solución"]],
      dax: [["Total Inscripciones", "COUNTROWS(Inscripciones)"], ["Inscripciones YTD", "TOTALYTD([Total Inscripciones], Calendario[Fecha])"], ["Inscripciones AA", "CALCULATE([Total Inscripciones], SAMEPERIODLASTYEAR(Calendario[Fecha]))"], ["Variación % AA", "DIVIDE([Total Inscripciones] - [Inscripciones AA], [Inscripciones AA])"], ["Inscripciones por Inicio", "CALCULATE([Total Inscripciones], USERELATIONSHIP(Calendario[Fecha], Inscripciones[Fecha_Inicio]))"], ["Inscripciones 3M Móvil", "CALCULATE([Total Inscripciones], DATESINPERIOD(Calendario[Fecha], MAX(Calendario[Fecha]), -3, MONTH))"]],
      kpis: [["278", "Inscripciones 2025"], ["266", "Inscripciones 2026"], ["544", "Total"]],
      exp: [["Valores por mes", "están en la hoja Valores_esperados de PP3_solucion.xlsx"], ["3M móvil", "ejercicio de exploración, sin valor de verificación"]],
      err: ["Dos relaciones activas, o el segundo arrastre reemplaza el primero: en el diagrama debe verse una línea continua y una punteada.", "SAMEPERIODLASTYEAR devuelve vacío: la tabla de fechas no está marcada o no es continua.", "«Inscripciones por Inicio» igual al total: faltó USERELATIONSHIP, o la relación inactiva apunta a la columna equivocada."]
    }
  ];
  const caseTabs = $("#case-tabs"), casePanel = $("#case");
  let cur = 0;
  function showCase(i) {
    cur = i;
    $$("#case-tabs .chip").forEach((b, k) => { b.classList.toggle("on", k === i); b.setAttribute("aria-selected", k === i); });
    const c = CASES[i];
    const mx = c.funnel ? Math.max(...c.funnel.map(f => f[1])) : 0;
    casePanel.innerHTML = `
      <div class="case-head">
        <h3>${c.id} · ${c.t}</h3>
        <p>${c.obj}</p>
        <p class="mini-note">${c.tipo} · ${c.min} min · nivel ${c.nivel} · Módulo de Learn asociado (según el paquete): ${c.mod}</p>
        <p><a class="link" href="${DRIVE(c.dr)}" target="_blank" rel="noopener">Abrir archivos de ${c.id} en Drive ↗</a> · <a class="link" href="${DRIVE("14MK2e3egWCreTRSvh3FGnoLBHTDy5aiz")}" target="_blank" rel="noopener">Guía paso a paso (docx) ↗</a></p>
      </div>
      <div class="two">
        <div>
          <h4>Punto de partida</h4>
          <ul class="bul">${c.start.map(s => `<li>${s}</li>`).join("")}</ul>
          ${c.funnel ? `<h4>Filas en cada etapa</h4><div class="funnel">${c.funnel.map(([l, v], k) => `<div class="fr"><span>${l}</span><div><div class="b ${k === c.funnel.length - 1 ? "alt" : ""}" data-w="${v / mx * 100}"></div></div><b>${v.toLocaleString("es-CO")}</b></div>`).join("")}</div>` : ""}
          ${c.kpis ? `<h4>Puntos de control</h4><div class="kpis">${c.kpis.map(([v, l]) => `<div><span>${v}</span>${l}</div>`).join("")}</div>` : ""}
        </div>
        <div>
          <h4>Pasos y cómo verificar</h4>
          <ol class="steps">${c.steps.map(([a, b]) => `<li><b>${a}</b> <span>— ${b}</span></li>`).join("")}</ol>
        </div>
      </div>
      ${c.dax ? `<h4>Medidas DAX</h4><div class="dax">${c.dax.map(([n, f]) => `<div><b>${n}</b><code>${esc(f)}</code></div>`).join("")}</div><p class="mini-note">Con separador regional en español, cambiar cada coma de argumentos por punto y coma.</p>` : ""}
      <h4>Resultado esperado</h4>
      <div class="scroll"><table class="tbl"><tbody>${c.exp.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</tbody></table></div>
      <h4>Errores frecuentes</h4>
      <ul class="bul">${c.err.map(s => `<li>${s}</li>`).join("")}</ul>`;
    setTimeout(() => $$("#case .fr .b").forEach(b => b.style.width = b.dataset.w + "%"), 30);
  }
  CASES.forEach((c, i) => {
    const b = el("button", { class: "chip", role: "tab" }, `${c.id} · ${c.tipo}`);
    b.addEventListener("click", () => showCase(i));
    caseTabs.appendChild(b);
  });
  showCase(0);

/* ---------- Decisión ---------- */
  const CRIT = [
    ["Volumen de datos", ["Hasta ~100.000 filas y Excel responde con agilidad", "De ~100.000 a ~1 millón de filas, en el modelo de Power Pivot", "Más de 1 millón, o crecimiento continuo que lo superará"]],
    ["Frecuencia de actualización", ["Una sola vez u ocasional", "Periódica (mensual, semanal) con actualización de un clic", "Diaria, o debe actualizarse sola, sin intervención"]],
    ["Número de fuentes", ["Una tabla o pocas hojas", "De 2 a 5 fuentes con conector en Excel y pocas tablas por relacionar", "Más de 5, muchas tablas relacionadas o fuente sin conector en Excel"]],
    ["Necesidad de compartir", ["Uso personal o pocas personas", "Equipo pequeño sobre un libro liviano en OneDrive o SharePoint", "Muchas personas, tablero interactivo o permisos por usuario"]]
  ];
  const form = $("#dform");
  CRIT.forEach(([name, opts], i) => {
    const fs = el("fieldset", { class: "crit" }, `<legend>${i + 1}. ${name}</legend>`);
    opts.forEach((o, j) => {
      const v = "ABC"[j];
      fs.appendChild(el("label", {}, `<input type="radio" name="c${i}" value="${v}"><b>${v}</b><span>${o}</span>`));
    });
    form.appendChild(fs);
  });
  const RES = {
    A: ["A. Excel", "Hojas, fórmulas, tablas y tablas dinámicas bastan."],
    B: ["B. Excel con Power Query y Power Pivot", "Power Query limpia, combina y anexa de forma repetible; si hay varias tablas relacionadas, Power Pivot y DAX. Requiere nociones de modelado relacional."],
    C: ["C. Power BI", "Modelo e informes interactivos en Power BI Desktop; el servicio en línea para publicar, compartir y restringir qué ve cada persona."]
  };
  function decide() {
    const v = CRIT.map((_, i) => (form.querySelector(`input[name=c${i}]:checked`) || {}).value);
    const out = $("#dresult");
    const done = v.filter(Boolean).length;
    if (done < 4) {
      out.className = "dresult";
      out.innerHTML = `<small>Resultado</small><div class="big">Faltan ${4 - done} criterio${4 - done > 1 ? "s" : ""}</div><p>Marca un nivel en cada uno para aplicar la regla.</p>`;
      return;
    }
    const cs = v.filter(x => x === "C").length;
    let r, rule;
    if (cs >= 2) { r = "C"; rule = "Regla 1: dos o más criterios en C."; }
    else if (v[3] === "C") { r = "C"; rule = "Regla 2: compartir en C. Excel no ofrece tableros interactivos de este tipo ni restringe qué datos ve cada persona."; }
    else if (v.some(x => x === "B" || x === "C")) { r = "B"; rule = "Regla 3: al menos un criterio en B o C."; }
    else { r = "A"; rule = "Regla 4: los cuatro criterios en A."; }
    out.className = "dresult " + r;
    out.innerHTML = `<small>Resultado</small><div class="big">${RES[r][0]}</div><p>${RES[r][1]}</p><small>${rule}</small>`;
  }
  form.addEventListener("change", decide);
  decide();
})();
