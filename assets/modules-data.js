/* ============================================================
   ESCALA · Manual de Seguridad e Higiene
   Curso interno — datos de módulos
   ============================================================
   Enfoque: el Escalo es Gerente de Proyectos / Owner's Rep que
   supervisa, verifica, exige cumplimiento y reporta. NO ejecuta
   trabajos en obra. ESCALA no es contratista.
   ============================================================ */
window.COURSE_MODULES = [

  /* ============================================================
     MÓDULO 01 — Fundamentos y responsabilidades del Escalo
     ============================================================ */
  {
    id: "m01",
    number: "01",
    title: "Fundamentos y <em>responsabilidades del Escalo</em>",
    lede: "ESCALA no ejecuta la obra: la administra y supervisa. El Escalo es quien verifica, exige y documenta que los contratistas cumplan con seguridad. Antes de las distancias y los EPP está el acuerdo: el cliente confía en ESCALA para que su obra termine sin accidentes.",
    objectives: [
      "Reconocer el rol de ESCALA como gerente de proyectos y representante del cliente, no como contratista.",
      "Identificar las obligaciones del Escalo frente al cliente y frente a los contratistas en obra.",
      "Aplicar las reglas de conducta personal del Escalo en sitio (alcohol, narcóticos, herramientas, EPP de visitante).",
      "Diferenciar las responsabilidades del Escalo según el servicio prestado: Gerencia de Proyectos, Owner's Rep, Monitoreo o PCC."
    ],
    content: `
      <div class="sector-strip">
        <div class="sector-strip__label">Aplica a todos los servicios ESCALA</div>
        <div class="sector-strip__tags">
          <span class="sector-tag sector-tag--ind">Gerencia de Proyectos</span>
          <span class="sector-tag sector-tag--tur">Owner's Rep</span>
          <span class="sector-tag sector-tag--mix">Monitoreo</span>
          <span class="sector-tag sector-tag--res">Project Cost Controls</span>
        </div>
      </div>

      <h3>El rol de ESCALA en obra</h3>
      <p>ESCALA es una empresa de administración profesional de proyectos de construcción. <strong>No somos el contratista que ejecuta la obra</strong>: somos quien la planea, contrata, supervisa, monitorea y cierra para el cliente. Los trabajadores que arman andamios, vacían concreto, operan grúas o cablean tableros son personal de los contratistas. El Escalo es quien verifica que esos contratistas cumplan, entre muchas cosas, con seguridad e higiene.</p>

      <figure class="figure">
        <svg viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cadena cliente — ESCALA — contratistas">
          <rect x="0" y="0" width="760" height="220" fill="#FAFAFA"/>
          <!-- Cliente -->
          <rect x="40" y="60" width="180" height="100" fill="#1D212F"/>
          <text x="130" y="95" font-family="Helvetica Neue, sans-serif" font-size="13" fill="#fff" text-anchor="middle" font-weight="600">CLIENTE</text>
          <text x="130" y="115" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#A1A1A1" text-anchor="middle">Industrial · Turismo</text>
          <text x="130" y="130" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#A1A1A1" text-anchor="middle">Usos mixtos · Residencial</text>
          <text x="130" y="148" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#DB4426" text-anchor="middle">Contrata a ESCALA</text>
          <!-- Flecha 1 -->
          <line x1="225" y1="110" x2="290" y2="110" stroke="#737373" stroke-width="2"/>
          <polygon points="290,110 282,105 282,115" fill="#737373"/>
          <text x="257" y="100" font-family="Helvetica Neue, sans-serif" font-size="9" fill="#737373" text-anchor="middle">administra</text>
          <!-- ESCALA -->
          <rect x="295" y="60" width="170" height="100" fill="#DB4426"/>
          <text x="380" y="95" font-family="Helvetica Neue, sans-serif" font-size="13" fill="#fff" text-anchor="middle" font-weight="700">ESCALA</text>
          <text x="380" y="115" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#fff" text-anchor="middle">Gerencia · Owner's Rep</text>
          <text x="380" y="130" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#fff" text-anchor="middle">Monitoreo · PCC</text>
          <text x="380" y="148" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#fff" text-anchor="middle" font-style="italic">Los Escalos</text>
          <!-- Flecha 2 -->
          <line x1="470" y1="110" x2="540" y2="110" stroke="#737373" stroke-width="2"/>
          <polygon points="540,110 532,105 532,115" fill="#737373"/>
          <text x="505" y="100" font-family="Helvetica Neue, sans-serif" font-size="9" fill="#737373" text-anchor="middle">supervisa</text>
          <!-- Contratistas -->
          <rect x="545" y="40" width="180" height="50" fill="#737373"/>
          <text x="635" y="60" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#fff" text-anchor="middle" font-weight="600">Contratista A</text>
          <text x="635" y="78" font-family="Helvetica Neue, sans-serif" font-size="9" fill="#fff" text-anchor="middle">obra civil</text>
          <rect x="545" y="100" width="180" height="50" fill="#737373"/>
          <text x="635" y="120" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#fff" text-anchor="middle" font-weight="600">Contratista B</text>
          <text x="635" y="138" font-family="Helvetica Neue, sans-serif" font-size="9" fill="#fff" text-anchor="middle">instalaciones</text>
          <rect x="545" y="160" width="180" height="40" fill="#737373"/>
          <text x="635" y="180" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#fff" text-anchor="middle" font-weight="600">Contratista C</text>
          <text x="635" y="195" font-family="Helvetica Neue, sans-serif" font-size="9" fill="#fff" text-anchor="middle">especialidades</text>
        </svg>
        <figcaption>Cadena de responsabilidad. El cliente contrata a ESCALA para que administre el proyecto y verifique a los contratistas. Cada Escalo en sitio actúa como ojos del cliente.</figcaption>
      </figure>

      <h3>Qué hace el Escalo según el servicio</h3>
      <div class="cards">
        <div class="card card--accent">
          <div class="card__label">Gerencia de Proyectos</div>
          <div class="card__title">Contrata por especialidades y supervisa</div>
          <div class="card__body">El Escalo contrata directamente a especialistas en nombre del cliente, coordina su trabajo, valida entregables y verifica que cada uno cumpla con seguridad e higiene en sitio.</div>
        </div>
        <div class="card card--accent">
          <div class="card__label">Owner's Rep</div>
          <div class="card__title">Representa al cliente frente al contratista general</div>
          <div class="card__body">El Escalo audita al contratista general en nombre del cliente: avance, calidad, costos y cumplimiento de seguridad. Aprueba o rechaza con base en evidencia documentada.</div>
        </div>
        <div class="card card--accent">
          <div class="card__label">Monitoreo</div>
          <div class="card__title">Visitas periódicas de verificación</div>
          <div class="card__body">El Escalo visita el sitio con frecuencia acordada con el cliente, levanta hallazgos, emite reporte y da seguimiento al cierre de observaciones de seguridad.</div>
        </div>
        <div class="card card--accent">
          <div class="card__label">Project Cost Controls</div>
          <div class="card__title">Controla costos y bitácora</div>
          <div class="card__body">El Escalo documenta avances, estimaciones y desviaciones. Mantiene la bitácora oficial del proyecto, donde se asientan también los hallazgos de seguridad y sus cierres.</div>
        </div>
      </div>

      <h3>Responsabilidades del Escalo en obra</h3>
      <p>En cualquier servicio, el Escalo tiene tres obligaciones permanentes en materia de seguridad:</p>
      <ul>
        <li><strong>Verificar</strong> que el contratista cumpla con el manual, las NOM aplicables y las condiciones contractuales de seguridad.</li>
        <li><strong>Documentar</strong> en bitácora cada hallazgo, observación o incumplimiento, con fecha, hora y descripción.</li>
        <li><strong>Escalar</strong> al cliente y, cuando corresponda, detener el trabajo del contratista hasta que se subsane el incumplimiento.</li>
      </ul>

      <div class="alert alert--warning">
        <div class="alert__icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>
        </div>
        <div class="alert__body">
          <strong>El Escalo no ejecuta trabajos del contratista</strong>
          Aunque un Escalo identifique una falla, no la corrige con sus propias manos. Documenta, instruye al contratista para que la corrija, verifica el cierre. La línea entre supervisor y ejecutor protege tanto al Escalo como la relación contractual con el cliente.
        </div>
      </div>

      <h3>Conducta personal del Escalo en sitio</h3>
      <p>Independientemente del servicio, en cualquier visita o estancia en obra el Escalo:</p>
      <div class="picto-grid">
        <div class="picto">
          <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="40" cy="40" r="32" fill="#FFFFFF" stroke="#DB4426" stroke-width="6"/>
            <g transform="translate(40,40) rotate(-45)">
              <rect x="-32" y="-4" width="64" height="8" fill="#DB4426"/>
            </g>
            <g transform="translate(40,40)" fill="#1D212F">
              <path d="M -10 -16 L 10 -16 L 8 -2 Q 8 6 0 8 Q -8 6 -8 -2 Z"/>
              <rect x="-1.5" y="8" width="3" height="10"/>
              <rect x="-8" y="17" width="16" height="3"/>
            </g>
          </svg>
          <div class="picto__title">Sin alcohol</div>
          <div class="picto__body">Prohibido ingresar, consumir o estar bajo efectos en sitio.</div>
        </div>
        <div class="picto">
          <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="40" cy="40" r="32" fill="#FFFFFF" stroke="#DB4426" stroke-width="6"/>
            <g transform="translate(40,40) rotate(-45)">
              <rect x="-32" y="-4" width="64" height="8" fill="#DB4426"/>
            </g>
            <g transform="translate(40,40) rotate(45)" fill="#1D212F">
              <rect x="-2.5" y="-18" width="5" height="22"/>
              <rect x="-7" y="4" width="14" height="14" rx="1"/>
              <line x1="-3" y1="8" x2="3" y2="8" stroke="#FFFFFF" stroke-width="1.5"/>
              <line x1="-3" y1="12" x2="3" y2="12" stroke="#FFFFFF" stroke-width="1.5"/>
            </g>
          </svg>
          <div class="picto__title">Sin narcóticos</div>
          <div class="picto__body">Cero tolerancia, sin importar el servicio o el cliente.</div>
        </div>
        <div class="picto">
          <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="40" cy="40" r="32" fill="#1D212F"/>
            <g transform="translate(40,40)" fill="#FFFFFF">
              <path d="M -16 4 Q -16 -14 0 -14 Q 16 -14 16 4 L 18 4 L 18 10 L -18 10 L -18 4 Z"/>
              <rect x="-2" y="-18" width="4" height="4"/>
            </g>
          </svg>
          <div class="picto__title">EPP de visitante</div>
          <div class="picto__body">Casco, chaleco, lentes y botas en todo recorrido por sitio.</div>
        </div>
        <div class="picto">
          <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="8" y="8" width="64" height="64" fill="#DB4426"/>
            <g transform="translate(40,40)" fill="#FFFFFF">
              <path d="M -14 -4 L 6 -4 L 6 -12 L 20 0 L 6 12 L 6 4 L -14 4 Z"/>
            </g>
          </svg>
          <div class="picto__title">Rutas autorizadas</div>
          <div class="picto__body">Solo accede a zonas con control del contratista vigente.</div>
        </div>
      </div>

      <div class="obra-example">
        <div class="obra-example__tag">Owner's Rep · Industrial</div>
        <div class="obra-example__title">Una visita típica de Escalo</div>
        <div class="obra-example__body">En una obra industrial automotriz en Apodaca, el Escalo Owner's Rep llega al sitio. Pasa por caseta: firma la bitácora de visitas del contratista, recibe inducción de seguridad si es primera vez. Coloca su EPP de visitante. Recorre las áreas activas acompañado del responsable de seguridad del contratista. Cada hallazgo (un trabajador sin línea de vida, un extintor caducado, una zanja sin barricada) se anota en bitácora con foto, fecha y hora. Al cierre del recorrido, firma con el contratista los compromisos de corrección. El reporte se envía al cliente el mismo día.</div>
      </div>

      <h3>Lo que ESCALA debe al cliente</h3>
      <p>El compromiso contractual de ESCALA con cada cliente incluye, en materia de seguridad:</p>
      <ul>
        <li>Verificar que cada contratista presente y mantenga su Programa de Prevención de Accidentes vigente.</li>
        <li>Auditar el cumplimiento de las NOM aplicables al sector y la modalidad de obra.</li>
        <li>Levantar bitácora con hallazgos, fotos y acciones correctivas.</li>
        <li>Notificar al cliente cualquier incidente grave dentro del plazo establecido.</li>
        <li>Recomendar la suspensión de actividades del contratista cuando exista riesgo grave inminente.</li>
      </ul>
    `,
    caso: {
      title: "Un trabajador <em>sin arnés</em>",
      scenario: "Durante una visita de monitoreo a una torre residencial en Monterrey, el Escalo observa a un trabajador del contratista de instalaciones colocando lámparas en una losa, a 4 metros de altura, sin arnés ni línea de vida. El supervisor del contratista le explica al Escalo: 'es solo media hora, ya casi terminamos'.",
      question: "¿Cuál es la actuación correcta del Escalo?",
      options: [
        "Subir y prestarle el arnés que el Escalo trae en su camioneta, para terminar más rápido.",
        "Esperar a que termine la maniobra, ya que el Escalo no es responsable directo del trabajador.",
        "Instruir al supervisor del contratista a detener la actividad, registrar el incumplimiento en bitácora con foto, notificar al cliente y dar seguimiento hasta que el contratista provea EPC y reanude bajo cumplimiento.",
        "Pedir al trabajador que descienda mientras el Escalo investiga si el reglamento aplica en residencial."
      ],
      correct: 2,
      feedback: {
        correct: "<strong>Correcto.</strong> El Escalo no ejecuta ni cubre la falla del contratista: documenta, instruye al supervisor del contratista a detener el trabajo, registra en bitácora con evidencia y escala al cliente. La obligación de proveer EPC, capacitar y supervisar al trabajador es del contratista. La obligación del Escalo es verificar y exigir cumplimiento.",
        incorrect: "<strong>Revisemos.</strong> El Escalo nunca ejecuta el trabajo del contratista ni 'completa' su EPP. Tampoco espera a ver qué pasa: ante incumplimiento de seguridad debe instruir al supervisor del contratista a detener, documentar en bitácora con foto y hora, notificar al cliente y verificar el cierre antes de autorizar reanudación."
      }
    },
    mastery: 70,
    questions: [
      { id: "m01q1", type: "multiple", text: "¿Cuál es el rol principal de ESCALA en una obra?", options: ["Ejecutar directamente los trabajos de construcción.", "Administrar el proyecto y supervisar el cumplimiento de los contratistas en nombre del cliente.", "Operar la maquinaria pesada.", "Surtir materiales al contratista general."], correct: 1, explanation: "ESCALA representa al cliente: administra y supervisa el proyecto, nunca ejecuta directamente los trabajos." },
      { id: "m01q2", type: "truefalse", text: "Si un Escalo detecta a un trabajador del contratista sin EPP adecuado, debe prestarle su propio equipo de visitante para que termine el trabajo.", options: ["Verdadero", "Falso"], correct: 1, explanation: "El Escalo nunca presta su EPP ni completa el del contratista. Detiene la actividad y exige al contratista que provea el equipo." },
      { id: "m01q3", type: "multiple", text: "Las tres obligaciones permanentes del Escalo en materia de seguridad son:", options: ["Ejecutar, supervisar y reportar.", "Verificar, documentar y escalar.", "Contratar, capacitar y despedir.", "Diseñar, construir y entregar."], correct: 1, explanation: "Las tres obligaciones del Escalo son verificar el cumplimiento del contratista, documentar todo hallazgo y escalar al cliente." },
      { id: "m01q4", type: "multiple", text: "En servicio de Owner's Rep, el Escalo principalmente:", options: ["Subcontrata a especialistas en nombre del cliente.", "Representa al cliente frente al contratista general y audita su cumplimiento.", "Opera grúas y maquinaria.", "Sustituye al contratista cuando falla."], correct: 1, explanation: "En Owner's Rep el Escalo es la voz del cliente en obra: audita al contratista general, no lo sustituye ni subcontrata por su cuenta." },
      { id: "m01q5", type: "truefalse", text: "El consumo de alcohol o narcóticos está prohibido para el Escalo en cualquier sitio de obra.", options: ["Verdadero", "Falso"], correct: 0, explanation: "Cero tolerancia: el Escalo nunca debe ingresar bajo efectos de alcohol o sustancias, sin importar el servicio o el cliente." },
      { id: "m01q6", type: "multiple", text: "En servicio de Monitoreo, el Escalo:", options: ["Permanece tiempo completo en obra como residente.", "Visita el sitio con frecuencia acordada con el cliente, levanta hallazgos y da seguimiento.", "Ejecuta los trabajos detectados como pendientes.", "Solo emite facturas mensuales."], correct: 1, explanation: "En Monitoreo el Escalo visita el sitio con la frecuencia pactada, levanta hallazgos y da seguimiento; no es residente permanente." },
      { id: "m01q7", type: "multiple", text: "¿Quién es responsable de proveer EPP y capacitación al trabajador en obra?", options: ["ESCALA, como administrador del proyecto.", "El cliente final.", "El contratista que lo contrata directamente.", "La autoridad municipal."], correct: 2, explanation: "El EPP y la capacitación son obligación del patrón que emplea al trabajador: el contratista que lo contrata directamente." },
      { id: "m01q8", type: "truefalse", text: "Ante un incumplimiento grave de seguridad, el Escalo puede recomendar la suspensión de actividades del contratista.", options: ["Verdadero", "Falso"], correct: 0, explanation: "Ante riesgo grave el Escalo puede recomendar suspender la actividad del contratista y escalar al cliente para una decisión formal." },
      { id: "m01q9", type: "multiple", text: "¿En qué documento se asientan los hallazgos de seguridad detectados por el Escalo durante una visita?", options: ["En un mensaje verbal al supervisor.", "En la bitácora del proyecto, con fecha, hora, descripción y evidencia.", "En una hoja informal que se descarta al cierre.", "En el celular personal del Escalo, sin respaldo."], correct: 1, explanation: "Los hallazgos se asientan en la bitácora del proyecto con fecha, hora, descripción y evidencia fotográfica. Lo verbal no es trazable." },
      { id: "m01q10", type: "truefalse", text: "El Escalo, aunque sea visitante, debe portar EPP básico (casco, chaleco, lentes, botas) en todo recorrido por sitio activo.", options: ["Verdadero", "Falso"], correct: 0, explanation: "Aunque sea visitante, el Escalo siempre porta casco, lentes, chaleco y botas en todo recorrido por sitio activo. Es no negociable." },
      { id: "m01q11", type: "multiple", text: "¿Qué documento contractual define el alcance específico del servicio de ESCALA en cada proyecto?", options: ["La bitácora de obra del contratista.", "El contrato firmado entre ESCALA y el cliente.", "El reglamento interno del contratista.", "La NOM-031-STPS."], correct: 1, explanation: "El contrato entre ESCALA y el cliente define alcance, entregables, frecuencia de reportes y autoridad del Escalo en sitio." },
      { id: "m01q12", type: "truefalse", text: "El Escalo puede modificar el plan de seguridad del contratista si detecta que es inadecuado.", options: ["Verdadero", "Falso"], correct: 1, explanation: "El Escalo no modifica documentos del contratista. Hace observaciones, exige correcciones por escrito y verifica el cumplimiento." },
      { id: "m01q13", type: "multiple", text: "Si un trabajador del contratista pregunta al Escalo cómo realizar una tarea técnica específica, la respuesta correcta es:", options: ["Indicarle el procedimiento que el Escalo considere mejor.", "Pedirle que consulte a su supervisor directo del contratista.", "Resolver la duda con base en experiencia personal.", "Ignorar la pregunta."], correct: 1, explanation: "El Escalo no instruye directamente a trabajadores del contratista. Toda dirección operativa proviene del supervisor del contratista para no romper la cadena de mando." },
      { id: "m01q14", type: "truefalse", text: "La autoridad del Escalo para detener trabajos inseguros aplica incluso si el contratista alega presión de cronograma.", options: ["Verdadero", "Falso"], correct: 0, explanation: "La presión de cronograma no autoriza el riesgo. El Escalo detiene sin importar la presión y escala al cliente para la decisión formal." },
      { id: "m01q15", type: "multiple", text: "En servicio de Project Cost Controls (PCC), el Escalo se enfoca principalmente en:", options: ["Ejecutar la obra física.", "Verificar presupuesto, avances, certificaciones y desviaciones financieras del proyecto.", "Operar maquinaria pesada.", "Sustituir al contratista en aspectos administrativos."], correct: 1, explanation: "PCC se enfoca en control de costos: presupuesto vs. real, certificaciones de obra, órdenes de cambio y proyección financiera para el cliente." }
    ]
  },

  /* ============================================================
     MÓDULO 02 — Verificación del comité y programa del contratista
     ============================================================ */
  {
    id: "m02",
    number: "02",
    title: "Verificación del <em>comité y programa del contratista</em>",
    lede: "El contratista —no ESCALA— constituye su Comisión Mixta de Seguridad, realiza sus juntas y mantiene su Programa de Prevención de Accidentes. El Escalo audita que exista, que esté vigente y que se aplique. Sin estos elementos, no hay arranque autorizado.",
    objectives: [
      "Verificar que el contratista tenga Comisión Mixta de Seguridad e Higiene constituida según número de trabajadores.",
      "Auditar la realización y minutas de las juntas obligatorias del contratista.",
      "Revisar el Programa de Prevención de Accidentes del contratista y sus elementos mínimos.",
      "Documentar incumplimientos como condición de no-autorización de avance."
    ],
    content: `
      <div class="sector-strip">
        <div class="sector-strip__label">Auditoría documental al contratista</div>
        <div class="sector-strip__tags">
          <span class="sector-tag sector-tag--ind">Industrial</span>
          <span class="sector-tag sector-tag--tur">Turismo</span>
          <span class="sector-tag sector-tag--mix">Usos mixtos</span>
          <span class="sector-tag sector-tag--res">Residencial</span>
        </div>
      </div>

      <h3>Comisión Mixta de Seguridad e Higiene del contratista</h3>
      <p>La NOM-019-STPS obliga a toda empresa con trabajadores en obra a constituir una Comisión Mixta de Seguridad e Higiene (CMSH). El Escalo verifica que el contratista la haya integrado correctamente y que opere.</p>

      <figure class="figure">
        <svg viewBox="0 0 760 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Composición de la Comisión Mixta de Seguridad e Higiene">
          <rect x="0" y="0" width="760" height="240" fill="#FAFAFA"/>
          <text x="380" y="30" font-family="Helvetica Neue, sans-serif" font-size="13" fill="#1D212F" text-anchor="middle" font-weight="700">CMSH DEL CONTRATISTA · COMPOSICIÓN MÍNIMA</text>
          <rect x="80" y="60" width="240" height="120" fill="#1D212F"/>
          <text x="200" y="90" font-family="Helvetica Neue, sans-serif" font-size="13" fill="#fff" text-anchor="middle" font-weight="700">REPRESENTANTES</text>
          <text x="200" y="108" font-family="Helvetica Neue, sans-serif" font-size="13" fill="#fff" text-anchor="middle" font-weight="700">DEL PATRÓN</text>
          <text x="200" y="135" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#fff" text-anchor="middle">· Designados por el contratista</text>
          <text x="200" y="152" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#fff" text-anchor="middle">· Mismo número que trabajadores</text>
          <text x="200" y="169" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#fff" text-anchor="middle">· Conocimiento operativo</text>
          <rect x="440" y="60" width="240" height="120" fill="#DB4426"/>
          <text x="560" y="90" font-family="Helvetica Neue, sans-serif" font-size="13" fill="#fff" text-anchor="middle" font-weight="700">REPRESENTANTES</text>
          <text x="560" y="108" font-family="Helvetica Neue, sans-serif" font-size="13" fill="#fff" text-anchor="middle" font-weight="700">DE LOS TRABAJADORES</text>
          <text x="560" y="135" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#fff" text-anchor="middle">· Elegidos por los trabajadores</text>
          <text x="560" y="152" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#fff" text-anchor="middle">· O por el sindicato</text>
          <text x="560" y="169" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#fff" text-anchor="middle">· Mismo número que patrón</text>
          <line x1="320" y1="120" x2="440" y2="120" stroke="#1D212F" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="380" y="115" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#737373" text-anchor="middle">paridad</text>
          <text x="380" y="210" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#737373" text-anchor="middle">El Escalo verifica el acta de constitución, las firmas y el calendario de juntas.</text>
        </svg>
        <figcaption>La CMSH es paritaria: igual número de representantes del patrón (contratista) y de los trabajadores. El Escalo solicita acta de constitución durante la auditoría inicial.</figcaption>
      </figure>

      <h3>Frecuencia de juntas según número de trabajadores</h3>
      <p>El manual establece la periodicidad mínima de juntas que el contratista debe cumplir. El Escalo verifica que se realicen y que se levante minuta.</p>

      <table class="data-table">
        <thead>
          <tr><th>Trabajadores en obra (contratista)</th><th>Frecuencia de juntas CMSH</th><th>Qué pide el Escalo</th></tr>
        </thead>
        <tbody>
          <tr><td>1 a 14</td><td>Semestral (mínimo 2 al año)</td><td>Acta + minutas firmadas</td></tr>
          <tr><td>15 a 49</td><td>Trimestral</td><td>Acta + minutas + lista de acuerdos</td></tr>
          <tr><td>50 a 99</td><td>Bimestral</td><td>Acta + minutas + seguimiento de acuerdos</td></tr>
          <tr><td>100 o más</td><td>Mensual</td><td>Acta + minutas + indicadores de accidentalidad</td></tr>
        </tbody>
      </table>

      <div class="alert alert--info">
        <div class="alert__icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v4h1"/></svg>
        </div>
        <div class="alert__body">
          <strong>Cómo contar a los trabajadores</strong>
          Si en obra coexisten contratista principal y subcontratistas, cada uno debe tener su propia CMSH según el número de su propio personal. El Escalo verifica las actas de todos los que tengan personal en sitio simultáneamente.
        </div>
      </div>

      <h3>Programa de Prevención de Accidentes (PPA) del contratista</h3>
      <p>El contratista debe presentar al inicio del proyecto un Programa de Prevención de Accidentes específico para la obra. El Escalo no lo redacta: lo revisa, lo aprueba (o rechaza), y verifica su aplicación durante la ejecución.</p>

      <h3>Elementos mínimos del PPA</h3>
      <div class="checklist">
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Análisis de riesgos por actividad</strong> — identificación de peligros en cada fase de la obra y medidas de control.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Procedimientos de trabajo seguro</strong> — escrito para actividades críticas (altura, izaje, espacio confinado, trabajo en caliente).</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Plan de capacitación</strong> — temas, frecuencia y registros de asistencia del personal del contratista.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Matriz de EPP</strong> — por puesto y por actividad, con responsable de entrega y reposición.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Plan de respuesta a emergencias</strong> — rutas de evacuación, brigadas, números de contacto, hospital de referencia.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Protocolo de investigación de accidentes</strong> — plazos, responsables, documentación.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Indicadores de seguimiento</strong> — tasa de accidentalidad, hallazgos cerrados, capacitaciones realizadas.</div></div>
      </div>

      <div class="obra-example">
        <div class="obra-example__tag">Gerencia de Proyectos · Turismo</div>
        <div class="obra-example__title">Inicio de obra en resort en Riviera Maya</div>
        <div class="obra-example__body">ESCALA gerencia un proyecto hotelero con cinco contratistas especializados (cimentación, estructura, fachada, instalaciones, acabados). Como condición previa al inicio de cada paquete, el Escalo coordinador exige a cada contratista: acta de CMSH constituida, calendario de juntas, PPA específico aprobado y firmado, matriz de capacitación con primera ronda completada y matriz de EPP entregada. Sin estos documentos no hay autorización de movilización en sitio.</div>
      </div>

      <h3>Frecuencia de auditoría por el Escalo</h3>
      <p>La cadencia con la que el Escalo verifica al contratista varía según el servicio contratado por el cliente.</p>

      <div class="cards">
        <div class="card card--accent">
          <div class="card__label">Owner's Rep / Gerencia</div>
          <div class="card__title">Diaria + semanal</div>
          <div class="card__body">Recorrido diario con hallazgos en bitácora, junta semanal de seguridad con minuta, revisión documental quincenal.</div>
        </div>
        <div class="card card--accent">
          <div class="card__label">Monitoreo</div>
          <div class="card__title">Por visita programada</div>
          <div class="card__body">Cada visita: recorrido completo, hallazgos documentados con foto, reporte al cliente con seguimiento de hallazgos previos.</div>
        </div>
        <div class="card card--accent">
          <div class="card__label">PCC</div>
          <div class="card__title">Vinculada a avance</div>
          <div class="card__body">Revisión de cumplimiento de seguridad asociada a cada estimación. Incumplimientos materiales detienen el pago hasta corrección.</div>
        </div>
      </div>

      <div class="alert alert--warning">
        <div class="alert__icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>
        </div>
        <div class="alert__body">
          <strong>Si el contratista no tiene CMSH ni PPA</strong>
          El Escalo no inventa documentos por el contratista, no usa los de otro proyecto y no firma cumplimiento. La acción correcta es: documentar la ausencia, no autorizar arranque, notificar al cliente y escalar la decisión contractual a ESCALA.
        </div>
      </div>
    `,
    caso: {
      title: "Una obra con <em>doce trabajadores</em>",
      scenario: "Durante el arranque de una obra en un complejo de usos mixtos en Monterrey, el contratista de instalaciones movilizó a doce trabajadores en sitio. El Escalo solicita el acta de Comisión Mixta de Seguridad e Higiene. El residente del contratista responde que 'como son pocos, no se requiere comité formal, solo platican entre ellos cada semana'.",
      question: "¿Cuál es la actuación correcta del Escalo?",
      options: [
        "Aceptar la práctica informal porque son menos de quince trabajadores.",
        "Constituir el comité por su cuenta para apoyar al contratista.",
        "Documentar la ausencia del acta, no autorizar el inicio de actividades hasta que el contratista presente su CMSH constituida formalmente, y notificar al cliente.",
        "Esperar a la siguiente visita para verificar si lo regularizan."
      ],
      correct: 2,
      feedback: {
        correct: "<strong>Correcto.</strong> Toda empresa con trabajadores debe tener CMSH constituida formalmente (NOM-019-STPS). Para 1 a 14 trabajadores la frecuencia es semestral, pero la constitución es obligatoria desde el primer trabajador. El Escalo no constituye comités ajenos: documenta la ausencia, no autoriza arranque y escala al cliente.",
        incorrect: "<strong>Revisemos.</strong> La CMSH es obligatoria desde el primer trabajador, no solo a partir de cierto número. La frecuencia de juntas cambia con el tamaño (semestral hasta 14, trimestral de 15 a 49, etc.), pero la constitución formal es siempre necesaria. El Escalo verifica, documenta y no autoriza arranque sin el acta."
      }
    },
    mastery: 70,
    questions: [
      { id: "m02q1", type: "multiple", text: "¿Quién constituye la Comisión Mixta de Seguridad e Higiene (CMSH) en una obra?", options: ["ESCALA, en nombre del cliente.", "El cliente, que delega en ESCALA.", "El contratista que ejecuta la obra, integrando representantes del patrón y de los trabajadores.", "El sindicato local."], correct: 2, explanation: "Según NOM-019-STPS, la CMSH la constituye el patrón —el contratista que ejecuta la obra— con representantes del patrón y de los trabajadores." },
      { id: "m02q2", type: "truefalse", text: "Una obra con 10 trabajadores no requiere constituir formalmente una CMSH porque son pocos.", options: ["Verdadero", "Falso"], correct: 1, explanation: "La CMSH se constituye sin importar el tamaño de la obra; cambia el número de integrantes (hasta 15 trabajadores, o más de 15)." },
      { id: "m02q3", type: "multiple", text: "Para un contratista con 60 trabajadores en obra, las juntas de la CMSH deben realizarse al menos:", options: ["Mensualmente.", "Bimestralmente.", "Trimestralmente.", "Semestralmente."], correct: 1, explanation: "Para contratistas con más de 100 trabajadores las juntas son mensuales; con menos, bimestrales. 60 trabajadores caen en bimestrales." },
      { id: "m02q4", type: "truefalse", text: "La CMSH del contratista debe ser paritaria: igual número de representantes del patrón y de los trabajadores.", options: ["Verdadero", "Falso"], correct: 0, explanation: "La CMSH debe ser paritaria por norma: igual número de representantes del patrón y de los trabajadores. Sin paridad no es válida." },
      { id: "m02q5", type: "multiple", text: "Si en una obra coexisten varios subcontratistas con personal propio, ¿cómo se organiza la CMSH?", options: ["Una sola CMSH conjunta del proyecto.", "Cada subcontratista con personal en sitio debe tener su propia CMSH.", "Solo el contratista general necesita CMSH.", "ESCALA constituye una CMSH global."], correct: 1, explanation: "Cada empresa con personal en sitio constituye su propia CMSH. ESCALA no integra ni constituye comités; los verifica." },
      { id: "m02q6", type: "multiple", text: "¿Cuál de los siguientes NO es un elemento mínimo del Programa de Prevención de Accidentes del contratista?", options: ["Análisis de riesgos por actividad.", "Procedimientos de trabajo seguro para actividades críticas.", "Plan de capacitación con registros.", "Currículum laboral de cada Escalo de ESCALA."], correct: 3, explanation: "El currículum del Escalo no forma parte del PPA del contratista. El PPA es un documento del contratista sobre su propia obra." },
      { id: "m02q7", type: "truefalse", text: "El Escalo redacta el Programa de Prevención de Accidentes del contratista cuando este no lo tiene.", options: ["Verdadero", "Falso"], correct: 1, explanation: "El Escalo nunca redacta el PPA del contratista. Lo revisa, exige correcciones y verifica su cumplimiento; redactarlo crearía conflicto de roles." },
      { id: "m02q8", type: "multiple", text: "Si el contratista no presenta acta de CMSH ni PPA antes de iniciar, el Escalo debe:", options: ["Permitir un inicio condicionado para no retrasar el proyecto.", "Documentar la ausencia, no autorizar arranque y notificar al cliente.", "Constituir el comité por cortesía profesional.", "Esperar dos semanas a que el contratista regularice."], correct: 1, explanation: "Sin acta de CMSH ni PPA, el Escalo no autoriza arranque, documenta la ausencia y notifica al cliente para una decisión formal." },
      { id: "m02q9", type: "multiple", text: "En un servicio de Owner's Rep, la cadencia mínima de auditoría de seguridad del Escalo es:", options: ["Mensual.", "Quincenal.", "Diaria, con junta semanal y revisión documental quincenal.", "Solo cuando lo solicita el cliente."], correct: 2, explanation: "En Owner's Rep la cadencia mínima es diaria en sitio, con junta semanal de seguridad y revisión documental al menos quincenal." },
      { id: "m02q10", type: "truefalse", text: "El Plan de respuesta a emergencias debe estar incluido en el PPA del contratista, con rutas, brigadas y hospital de referencia.", options: ["Verdadero", "Falso"], correct: 0, explanation: "El plan de respuesta a emergencias es parte obligatoria del PPA: rutas, brigadas, hospital de referencia y simulacros." },
      { id: "m02q11", type: "multiple", text: "Para una obra con menos de 15 trabajadores, la CMSH se constituye por:", options: ["Un representante del patrón y uno de los trabajadores.", "Dos del patrón y dos de los trabajadores.", "Tres del patrón y tres de los trabajadores.", "No requiere CMSH."], correct: 0, explanation: "NOM-019-STPS establece para obras con hasta 15 trabajadores: un representante del patrón y uno de los trabajadores." },
      { id: "m02q12", type: "truefalse", text: "Las minutas de CMSH deben firmarse el mismo día de la reunión y mantenerse disponibles para auditoría.", options: ["Verdadero", "Falso"], correct: 0, explanation: "Las minutas se firman al cierre de cada sesión, con asistentes, temas, acuerdos y plazos. Sin firma del día no son evidencia válida." },
      { id: "m02q13", type: "multiple", text: "El análisis de riesgos por actividad del PPA debe actualizarse:", options: ["Solo al inicio del proyecto.", "Cada año, sin excepción.", "Cuando cambien las condiciones, los procesos o tras un incidente relevante.", "Solo si lo pide la autoridad."], correct: 2, explanation: "El análisis de riesgos es un documento vivo: se actualiza ante cualquier cambio de condiciones, procesos, equipos o tras un incidente." },
      { id: "m02q14", type: "truefalse", text: "El Escalo puede aprobar formalmente el PPA del contratista en nombre del cliente.", options: ["Verdadero", "Falso"], correct: 1, explanation: "El Escalo revisa y recomienda. La aprobación formal del PPA es decisión del cliente, no del Escalo, para preservar la independencia del rol supervisor." },
      { id: "m02q15", type: "multiple", text: "¿Con qué frecuencia mínima debe el contratista realizar inspecciones internas de seguridad documentadas?", options: ["Anual.", "Semestral.", "Semanal, según práctica común y NOM-031.", "Solo cuando ocurre un incidente."], correct: 2, explanation: "NOM-031-STPS y la práctica habitual exigen inspecciones internas semanales documentadas con hallazgos, responsables y plazos de cierre." }
    ]
  },

  /* ============================================================
     MÓDULO 03 — Primeros auxilios: qué exige el Escalo
     ============================================================ */
  {
    id: "m03",
    number: "03",
    title: "Primeros auxilios — <em>qué exige el Escalo</em>",
    lede: "El contratista debe tener personal capacitado, botiquines accesibles, regaderas de emergencia y lavaojos donde corresponda. El Escalo no provee equipo: verifica criterios técnicos, registros de capacitación y frecuencias de inspección durante cada visita.",
    objectives: [
      "Verificar que el contratista tenga personal capacitado en primeros auxilios y registro vigente.",
      "Auditar botiquines: contenido, ubicación, accesibilidad y bitácora de inspección.",
      "Inspeccionar regaderas de emergencia y lavaojos según riesgos químicos del proyecto.",
      "Identificar incumplimientos que el Escalo documenta y exige corregir antes de autorizar avance."
    ],
    content: `
      <div class="sector-strip">
        <div class="sector-strip__label">Riesgos químicos elevados</div>
        <div class="sector-strip__tags">
          <span class="sector-tag sector-tag--ind">Industrial · ácidos, solventes</span>
          <span class="sector-tag sector-tag--tur">Turismo · piscinas, mantenimiento</span>
          <span class="sector-tag sector-tag--mix">Usos mixtos · estacionamientos</span>
        </div>
      </div>

      <h3>Personal capacitado en primeros auxilios</h3>
      <p>El contratista debe contar con personal entrenado y certificado para responder ante emergencias médicas en obra. El Escalo verifica número, vigencia y disponibilidad por turno.</p>

      <ul>
        <li>Al menos un trabajador capacitado por cada 50 personas en sitio (referencia operativa; verificar contra plan del contratista).</li>
        <li>Capacitación con organismo reconocido: Cruz Roja, Bomberos, instituciones de salud o equivalente.</li>
        <li>Registro vigente (≤ 2 años de antigüedad típicamente).</li>
        <li>Disponibilidad en cada turno de trabajo, incluyendo segundo y tercer turno cuando aplique.</li>
        <li>Identificación visible: brazalete, gafete o chaleco distintivo.</li>
      </ul>

      <div class="alert alert--info">
        <div class="alert__icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v4h1"/></svg>
        </div>
        <div class="alert__body">
          <strong>Qué pide el Escalo en la auditoría documental</strong>
          Constancias de capacitación con nombre, fecha, organismo emisor y vigencia. Lista de personal capacitado por turno, firmada por el residente del contratista. Si la documentación falta o está vencida, el Escalo no la sustituye: la exige.
        </div>
      </div>

      <h3>Botiquines: criterios de aceptación</h3>
      <p>El contratista provee botiquines suficientes y adecuados al tamaño y a los riesgos del proyecto. El Escalo audita ubicación, contenido y mantenimiento.</p>

      <figure class="figure">
        <svg viewBox="0 0 760 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Criterios de inspección de botiquín">
          <rect x="0" y="0" width="760" height="240" fill="#FAFAFA"/>
          <rect x="80" y="60" width="180" height="140" fill="#fff" stroke="#1D212F" stroke-width="2"/>
          <rect x="80" y="60" width="180" height="30" fill="#DB4426"/>
          <line x1="170" y1="100" x2="170" y2="120" stroke="#fff" stroke-width="4"/>
          <line x1="160" y1="110" x2="180" y2="110" stroke="#fff" stroke-width="4"/>
          <rect x="100" y="130" width="60" height="14" fill="#F2F2F2" stroke="#1D212F" stroke-width="1"/>
          <rect x="170" y="130" width="80" height="14" fill="#F2F2F2" stroke="#1D212F" stroke-width="1"/>
          <rect x="100" y="150" width="80" height="14" fill="#F2F2F2" stroke="#1D212F" stroke-width="1"/>
          <rect x="190" y="150" width="60" height="14" fill="#F2F2F2" stroke="#1D212F" stroke-width="1"/>
          <rect x="100" y="170" width="50" height="14" fill="#F2F2F2" stroke="#1D212F" stroke-width="1"/>
          <rect x="160" y="170" width="90" height="14" fill="#F2F2F2" stroke="#1D212F" stroke-width="1"/>
          <text x="170" y="78" font-family="Helvetica Neue, sans-serif" font-size="12" fill="#fff" text-anchor="middle" font-weight="700">BOTIQUÍN</text>
          <g font-family="Helvetica Neue, sans-serif" font-size="12" fill="#1D212F">
            <text x="320" y="80" font-weight="700">Criterios que verifica el Escalo</text>
            <text x="320" y="105">· Ubicación visible y señalizada</text>
            <text x="320" y="125">· Accesible sin llave en horario operativo</text>
            <text x="320" y="145">· A menos de 5 minutos de cualquier frente de trabajo</text>
            <text x="320" y="165">· Contenido completo según matriz del PPA</text>
            <text x="320" y="185">· Bitácora de inspección mensual firmada</text>
            <text x="320" y="205">· Insumos dentro de fecha de caducidad</text>
          </g>
        </svg>
        <figcaption>Auditoría visual de un botiquín. El Escalo levanta hallazgo si alguno de los criterios falla, con foto e indicación del responsable del contratista.</figcaption>
      </figure>

      <h3>Contenido mínimo recomendado</h3>
      <p>El manual y las NOM aplicables establecen el contenido mínimo. El Escalo no compra material para el botiquín del contratista: verifica que lo tenga completo.</p>

      <div class="picto-grid">
        <div class="picto">
          <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="6" y="6" width="68" height="68" fill="#FFFFFF" stroke="#1D212F" stroke-width="2"/>
            <g fill="#DB4426">
              <rect x="33" y="22" width="14" height="36"/>
              <rect x="22" y="33" width="36" height="14"/>
            </g>
          </svg>
          <div class="picto__title">Gasas y vendas</div>
          <div class="picto__body">Estériles. Diversos tamaños.</div>
        </div>
        <div class="picto">
          <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="6" y="6" width="68" height="68" fill="#FFFFFF" stroke="#1D212F" stroke-width="2"/>
            <g fill="#DB4426">
              <path d="M 32 18 L 48 18 L 48 28 L 56 38 L 56 62 Q 56 66 52 66 L 28 66 Q 24 66 24 62 L 24 38 L 32 28 Z"/>
              <rect x="32" y="14" width="16" height="6"/>
            </g>
            <g fill="#FFFFFF">
              <rect x="35" y="44" width="2" height="14"/>
              <rect x="29" y="49" width="14" height="2"/>
            </g>
          </svg>
          <div class="picto__title">Antisépticos</div>
          <div class="picto__body">Solución salina, agua oxigenada, alcohol.</div>
        </div>
        <div class="picto">
          <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="6" y="6" width="68" height="68" fill="#FFFFFF" stroke="#1D212F" stroke-width="2"/>
            <g transform="rotate(-30 40 40)">
              <rect x="18" y="34" width="44" height="14" fill="#FFFFFF" stroke="#1D212F" stroke-width="1.5"/>
              <rect x="34" y="36" width="12" height="10" fill="#DB4426"/>
              <g fill="#FFFFFF">
                <rect x="38.5" y="37" width="3" height="8"/>
                <rect x="35.5" y="40" width="9" height="2"/>
              </g>
            </g>
          </svg>
          <div class="picto__title">Tela adhesiva</div>
          <div class="picto__body">Apósitos, micropore, banditas.</div>
        </div>
        <div class="picto">
          <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="6" y="6" width="68" height="68" fill="#FFFFFF" stroke="#1D212F" stroke-width="2"/>
            <g fill="#DB4426">
              <path d="M 30 22 L 30 16 L 32 16 L 32 22 L 35 22 L 35 14 L 37 14 L 37 22 L 40 22 L 40 14 L 42 14 L 42 22 L 45 22 L 45 16 L 47 16 L 47 22 L 50 22 L 50 18 L 52 18 L 52 22 L 52 56 Q 52 62 46 62 L 36 62 Q 30 62 30 56 Z"/>
            </g>
          </svg>
          <div class="picto__title">Guantes y mascarilla</div>
          <div class="picto__body">Para quien atiende. Desechables.</div>
        </div>
        <div class="picto">
          <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="6" y="6" width="68" height="68" fill="#FFFFFF" stroke="#1D212F" stroke-width="2"/>
            <g fill="#DB4426">
              <rect x="14" y="32" width="52" height="20" rx="2"/>
              <rect x="14" y="34" width="6" height="22"/>
              <rect x="60" y="34" width="6" height="22"/>
            </g>
            <rect x="22" y="36" width="36" height="3" fill="#FFFFFF"/>
            <rect x="22" y="42" width="36" height="3" fill="#FFFFFF"/>
          </svg>
          <div class="picto__title">Camilla rígida</div>
          <div class="picto__body">Tabla larga con sujeciones. Para traslado de lesionados.</div>
        </div>
        <div class="picto">
          <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="6" y="6" width="68" height="68" fill="#FFFFFF" stroke="#1D212F" stroke-width="2"/>
            <g fill="#DB4426">
              <rect x="20" y="20" width="10" height="40" rx="1"/>
              <rect x="35" y="20" width="10" height="40" rx="1"/>
              <rect x="50" y="20" width="10" height="40" rx="1"/>
            </g>
            <g stroke="#FFFFFF" stroke-width="1.5">
              <line x1="22" y1="32" x2="28" y2="32"/>
              <line x1="22" y1="48" x2="28" y2="48"/>
              <line x1="37" y1="32" x2="43" y2="32"/>
              <line x1="37" y1="48" x2="43" y2="48"/>
              <line x1="52" y1="32" x2="58" y2="32"/>
              <line x1="52" y1="48" x2="58" y2="48"/>
            </g>
          </svg>
          <div class="picto__title">Férulas e inmovilizadores</div>
          <div class="picto__body">Rígidas y de vacío. Para fracturas y luxaciones.</div>
        </div>
        <div class="picto">
          <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="6" y="6" width="68" height="68" fill="#FFFFFF" stroke="#1D212F" stroke-width="2"/>
            <g fill="#DB4426">
              <polygon points="20,22 60,22 40,60"/>
            </g>
            <line x1="28" y1="32" x2="52" y2="32" stroke="#FFFFFF" stroke-width="1.5"/>
            <line x1="32" y1="42" x2="48" y2="42" stroke="#FFFFFF" stroke-width="1.5"/>
          </svg>
          <div class="picto__title">Cabestrillos y vendajes</div>
          <div class="picto__body">Triangulares y compresivos. Inmovilización temporal.</div>
        </div>
        <div class="picto">
          <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="6" y="6" width="68" height="68" fill="#FFFFFF" stroke="#1D212F" stroke-width="2"/>
            <g fill="#DB4426">
              <path d="M 24 28 Q 24 22 30 22 L 36 22 Q 38 22 38 24 L 40 32 Q 40 36 36 38 L 34 40 Q 38 48 46 52 L 48 50 Q 50 46 54 46 L 60 48 Q 62 48 62 50 L 62 56 Q 62 62 56 62 Q 38 62 24 28 Z"/>
            </g>
          </svg>
          <div class="picto__title">Lista de teléfonos</div>
          <div class="picto__body">Emergencia local, hospital, IMSS.</div>
        </div>
      </div>

      <div class="alert alert--warning">
        <strong>Importante — sobre medicamentos:</strong> el botiquín no debe contener medicamentos por defecto. Solo se autoriza el almacenamiento y suministro de medicamentos cuando el contratista cuenta con personal de salud certificado en sitio (paramédico, enfermero(a) o médico), bajo receta o criterio profesional documentado. El Escalo verifica esa certificación antes de autorizar la inclusión de medicamentos en el botiquín.
      </div>

      <h3>Regaderas de emergencia y lavaojos</h3>
      <p>Obligatorios donde hay riesgo de exposición a químicos, ácidos, álcalis o partículas. El Escalo verifica criterios técnicos y operación. Normas de referencia: ANSI Z358.1 (especificaciones técnicas) y NOM-005-STPS-1998 (condiciones de seguridad para manejo, transporte y almacenamiento de sustancias químicas peligrosas, que también establece criterios para regaderas y lavaojos).</p>

      <figure class="figure">
        <svg viewBox="0 0 760 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Señales de regadera de emergencia y lavaojos">
          <rect x="0" y="0" width="760" height="360" fill="#FAFAFA"/>

          <g>
            <rect x="100" y="30" width="220" height="220" fill="#DB4426"/>
            <g fill="#FFFFFF">
              <rect x="190" y="60" width="40" height="14"/>
              <line x1="196" y1="76" x2="190" y2="98" stroke="#FFFFFF" stroke-width="2.5"/>
              <line x1="204" y1="76" x2="202" y2="100" stroke="#FFFFFF" stroke-width="2.5"/>
              <line x1="210" y1="76" x2="210" y2="102" stroke="#FFFFFF" stroke-width="2.5"/>
              <line x1="216" y1="76" x2="218" y2="100" stroke="#FFFFFF" stroke-width="2.5"/>
              <line x1="224" y1="76" x2="230" y2="98" stroke="#FFFFFF" stroke-width="2.5"/>
              <circle cx="210" cy="135" r="18"/>
              <rect x="200" y="153" width="20" height="32"/>
              <rect x="186" y="158" width="14" height="6"/>
              <rect x="220" y="158" width="14" height="6"/>
              <rect x="202" y="185" width="6" height="22"/>
              <rect x="212" y="185" width="6" height="22"/>
              <rect x="195" y="207" width="14" height="6"/>
              <rect x="211" y="207" width="14" height="6"/>
              <rect x="150" y="220" width="120" height="3"/>
            </g>
            <text x="210" y="280" font-family="Helvetica Neue, sans-serif" font-size="13" fill="#1D212F" text-anchor="middle" font-weight="700">REGADERA DE EMERGENCIA</text>
            <text x="210" y="305" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#737373" text-anchor="middle">75 L/min · 15 min · Agua tibia 16–38 °C</text>
            <text x="210" y="322" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#737373" text-anchor="middle">Activación &lt; 1 s · Manos libres · Altura 2.10–2.30 m</text>
          </g>

          <g>
            <rect x="440" y="30" width="220" height="220" fill="#DB4426"/>
            <g fill="#FFFFFF">
              <circle cx="530" cy="100" r="22" stroke="#FFFFFF" stroke-width="2" fill="none"/>
              <circle cx="530" cy="100" r="8"/>
              <line x1="522" y1="82" x2="516" y2="70" stroke="#FFFFFF" stroke-width="2"/>
              <line x1="538" y1="82" x2="544" y2="70" stroke="#FFFFFF" stroke-width="2"/>
              <ellipse cx="550" cy="155" rx="55" ry="12"/>
              <circle cx="535" cy="155" r="5" fill="#DB4426"/>
              <circle cx="565" cy="155" r="5" fill="#DB4426"/>
              <path d="M 530 155 Q 525 165 530 175" stroke="#FFFFFF" stroke-width="2.5" fill="none"/>
              <path d="M 570 155 Q 575 165 570 175" stroke="#FFFFFF" stroke-width="2.5" fill="none"/>
              <rect x="545" y="167" width="10" height="55"/>
              <rect x="510" y="220" width="80" height="3"/>
              <rect x="590" y="175" width="30" height="5"/>
              <path d="M 618 172 L 626 177 L 618 182 Z"/>
            </g>
            <text x="550" y="280" font-family="Helvetica Neue, sans-serif" font-size="13" fill="#1D212F" text-anchor="middle" font-weight="700">LAVAOJOS</text>
            <text x="550" y="305" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#737373" text-anchor="middle">1.5 L/min por ojo · 15 min · Doble chorro</text>
            <text x="550" y="322" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#737373" text-anchor="middle">Activación &lt; 1 s · Manos libres · Altura 83–114 cm</text>
          </g>
        </svg>
        <figcaption>Señales de identificación de equipos de emergencia, especificaciones técnicas referencia ANSI Z358.1. El Escalo verifica caudal, temperatura, accesibilidad y prueba semanal documentada por el contratista.</figcaption>
      </figure>

      <h3>Criterios de ubicación e inspección</h3>
      <ul>
        <li><strong>Distancia</strong>: máximo 10 segundos (≈ 15 m) desde el punto de exposición, en ruta libre sin obstáculos ni escaleras.</li>
        <li><strong>Iluminación</strong>: la zona y el equipo deben estar señalizados e iluminados, incluso de noche.</li>
        <li><strong>Prueba operativa</strong>: el contratista debe purgar semanalmente para evitar agua estancada y dejar registro en bitácora.</li>
        <li><strong>Mantenimiento</strong>: revisión anual completa con certificado vigente.</li>
        <li><strong>Capacitación</strong>: todo el personal expuesto debe saber dónde están y cómo activarlos.</li>
      </ul>

      <div class="obra-example">
        <div class="obra-example__tag">Monitoreo · Industrial</div>
        <div class="obra-example__title">Visita a planta de procesos químicos</div>
        <div class="obra-example__body">En una obra de ampliación industrial donde se manejan ácidos para limpieza de superficies metálicas, el Escalo realiza la visita mensual de monitoreo. Recorre el frente de trabajo: identifica que el lavaojos más cercano está a 22 m del área de aplicación de ácido y que la última prueba semanal no está registrada en la bitácora del contratista. Acción del Escalo: documentar ambos hallazgos con foto, exigir al residente del contratista reubicación del equipo o instalación adicional y restablecer pruebas semanales, fijar plazo de 48 horas y notificar al cliente la condición de no-cumplimiento.</div>
      </div>
    `,
    caso: {
      title: "Un derrame en el <em>laboratorio</em>",
      scenario: "Durante el montaje de equipos de laboratorio en una planta farmacéutica que ESCALA gerencia, un trabajador del contratista de instalaciones derrama solución ácida en su antebrazo. El supervisor del contratista le indica que se lave en el lavabo del baño porque 'el lavaojos está en el otro extremo del edificio'.",
      question: "¿Qué incumplimientos identifica el Escalo y cuál es su actuación?",
      options: [
        "Ninguno, mientras el trabajador se lave en el lavabo del baño.",
        "Solo recomendar que para la próxima vez se acerquen al lavaojos.",
        "El equipo de emergencia debió estar a máximo 10 segundos (≈ 15 m) del punto de exposición; el Escalo coordina atención inmediata al trabajador, documenta el hallazgo, exige al contratista reubicación o equipo adicional, notifica al cliente y no autoriza más actividad con ácidos hasta corrección.",
        "Esperar al cierre del turno para discutirlo en la junta semanal."
      ],
      correct: 2,
      feedback: {
        correct: "<strong>Correcto.</strong> El estándar exige equipo de emergencia a máximo 10 segundos del punto de exposición, en ruta libre. El Escalo prioriza la atención al lesionado, documenta el hallazgo, exige corrección al contratista, notifica al cliente y suspende la actividad con químicos hasta que el equipo esté disponible dentro del rango. No es opcional ni postergable.",
        incorrect: "<strong>Revisemos.</strong> La distancia máxima entre el equipo de emergencia y el punto de exposición es de 10 segundos (~15 m), en ruta libre. Un lavabo de baño no sustituye un lavaojos certificado. El Escalo debe coordinar atención inmediata, documentar, exigir corrección al contratista, notificar al cliente y suspender la actividad de riesgo hasta cumplimiento."
      }
    },
    mastery: 70,
    questions: [
      { id: "m03q1", type: "multiple", text: "¿Quién provee y mantiene los botiquines en obra?", options: ["ESCALA, como parte de su servicio.", "El contratista que ejecuta la obra.", "El cliente directamente.", "El IMSS local."], correct: 1, explanation: "Los botiquines son obligación del contratista que ejecuta la obra. El Escalo verifica que estén completos, vigentes y accesibles." },
      { id: "m03q2", type: "truefalse", text: "El Escalo debe comprar insumos faltantes del botiquín del contratista para mantener disponible la atención.", options: ["Verdadero", "Falso"], correct: 1, explanation: "El Escalo nunca compra insumos del contratista. Documenta la falta y exige regularización; comprarlos rompería la cadena de responsabilidad." },
      { id: "m03q3", type: "multiple", text: "¿Cuál es la distancia máxima recomendada entre un equipo de emergencia (regadera/lavaojos) y el punto de exposición a químicos?", options: ["50 m", "30 m", "10 segundos (~15 m) en ruta libre", "Cualquier distancia mientras esté en el mismo edificio"], correct: 2, explanation: "La regadera o lavaojos debe estar a no más de 10 segundos de recorrido (~15 m) en ruta libre desde el punto de exposición." },
      { id: "m03q4", type: "multiple", text: "¿Con qué frecuencia debe el contratista purgar las regaderas de emergencia y lavaojos?", options: ["Anualmente", "Semestralmente", "Mensualmente", "Semanalmente, con registro en bitácora"], correct: 3, explanation: "Las regaderas y lavaojos requieren purga semanal con registro en bitácora para garantizar funcionamiento y calidad del agua." },
      { id: "m03q5", type: "truefalse", text: "Un lavabo de baño común puede sustituir a un lavaojos certificado cuando este último está lejos del área de trabajo.", options: ["Verdadero", "Falso"], correct: 1, explanation: "Un lavabo común no sustituye a un lavaojos certificado: no cumple flujo, presión, tiempo continuo ni operación manos libres." },
      { id: "m03q6", type: "multiple", text: "Si el Escalo detecta que el personal capacitado en primeros auxilios del contratista tiene constancias vencidas, debe:", options: ["Capacitarlos él mismo.", "Documentar el hallazgo en bitácora, exigir renovación al contratista con plazo y notificar al cliente.", "Ignorarlo si tienen experiencia previa.", "Esperar a la auditoría anual."], correct: 1, explanation: "El Escalo documenta la vigencia vencida, exige al contratista renovación con plazo, y notifica al cliente. No imparte capacitación él mismo." },
      { id: "m03q7", type: "truefalse", text: "La capacitación en primeros auxilios debe ser impartida por un organismo reconocido (Cruz Roja, Bomberos, instituciones de salud o equivalente).", options: ["Verdadero", "Falso"], correct: 0, explanation: "La capacitación en primeros auxilios la debe impartir un organismo reconocido (Cruz Roja, Bomberos, instituciones de salud o equivalente)." },
      { id: "m03q8", type: "multiple", text: "¿Qué debe contener un botiquín tipo trauma para obra, según criterios de auditoría del Escalo?", options: ["Solo curitas y antiséptico.", "Gasas, antisépticos, tela adhesiva, guantes desechables, camilla, férulas, cabestrillos y lista de teléfonos de emergencia.", "Medicamentos controlados (Rx) sin importar el personal disponible.", "Inyecciones de cualquier tipo."], correct: 1, explanation: "Un botiquín tipo trauma para obra incluye material de curación, camilla rígida, férulas e inmovilizadores, cabestrillos y vendajes, además de la lista de teléfonos. Los medicamentos solo se incluyen si hay personal de salud certificado en sitio." },
      { id: "m03q9", type: "multiple", text: "Si la obra opera en segundo turno, el contratista debe garantizar:", options: ["Que el primer turno deje preparado el botiquín.", "Personal capacitado en primeros auxilios disponible también en ese turno.", "Solo un número telefónico de emergencia.", "Que ESCALA cubra ese turno."], correct: 1, explanation: "Si hay segundo turno, el contratista debe garantizar personal capacitado en primeros auxilios disponible también en ese turno." },
      { id: "m03q10", type: "truefalse", text: "Las regaderas de emergencia deben suministrar agua tibia (16–38°C) durante mínimo 15 minutos continuos.", options: ["Verdadero", "Falso"], correct: 0, explanation: "Las regaderas de emergencia deben suministrar agua tibia (16–38 °C) durante mínimo 15 minutos continuos, según ANSI Z358.1." },
      { id: "m03q11", type: "multiple", text: "¿Cuál es la temperatura mínima del agua de una regadera de emergencia según ANSI Z358.1?", options: ["10 °C", "16 °C", "25 °C", "38 °C"], correct: 1, explanation: "ANSI Z358.1 establece rango tibio de 16 a 38 °C: muy fría causa shock e impide los 15 minutos continuos; muy caliente abre poros y empeora la exposición." },
      { id: "m03q12", type: "truefalse", text: "Un termo con agua puede sustituir un lavaojos cuando el lavaojos certificado está temporalmente fuera de servicio.", options: ["Verdadero", "Falso"], correct: 1, explanation: "Ningún recipiente improvisado sustituye un lavaojos certificado. Si está fuera de servicio, se suspende el área de exposición hasta su restablecimiento." },
      { id: "m03q13", type: "multiple", text: "¿Quién debe firmar la bitácora de inspección semanal de regaderas y lavaojos?", options: ["El Escalo.", "La persona del contratista designada y capacitada para esa inspección.", "El cliente final.", "Cualquier trabajador del frente."], correct: 1, explanation: "La bitácora la firma la persona del contratista designada y capacitada. El Escalo audita la bitácora, no la firma como ejecutor." },
      { id: "m03q14", type: "truefalse", text: "Tras un evento de uso real de un lavaojos, este debe inspeccionarse y limpiarse antes de ponerlo de nuevo en servicio.", options: ["Verdadero", "Falso"], correct: 0, explanation: "Después de cada uso real, el equipo se inspecciona, limpia y verifica que el flujo, presión y filtros queden operativos antes de su reinstalación." },
      { id: "m03q15", type: "multiple", text: "En obra con riesgo de exposición a ácidos concentrados, los lavaojos deben estar a una distancia máxima de:", options: ["30 m", "20 m", "10 segundos (~15 m)", "Sin distancia específica."], correct: 2, explanation: "ANSI Z358.1 establece máximo 10 segundos de recorrido (~15 m) en ruta libre y sin obstáculos al lavaojos desde el punto de exposición." }
    ]
  },

  /* ============================================================
     MÓDULO 04 — EPP: doble obligación
     ============================================================ */
  {
    id: "m04",
    number: "04",
    title: "EPP — <em>doble obligación</em>",
    lede: "El Escalo usa su propio EPP de visitante en cada visita a sitio. Y verifica que el contratista entregue, exija y reponga el EPP completo a su personal, según la matriz de riesgos por actividad y conforme a la NOM-017-STPS-2024 (Equipo de protección personal). Dos obligaciones distintas, igual de exigibles.",
    objectives: [
      "Identificar el EPP mínimo obligatorio del Escalo al ingresar a cualquier obra.",
      "Auditar la matriz de EPP del contratista por puesto y por actividad.",
      "Verificar entrega, capacitación, reposición y disposición final del EPP del personal del contratista.",
      "Documentar incumplimientos y aplicar criterio de no-autorización por falta de EPP."
    ],
    content: `
      <div class="sector-strip">
        <div class="sector-strip__label">Aplica en cualquier visita a obra</div>
        <div class="sector-strip__tags">
          <span class="sector-tag sector-tag--ind">Industrial</span>
          <span class="sector-tag sector-tag--tur">Turismo</span>
          <span class="sector-tag sector-tag--mix">Usos mixtos</span>
          <span class="sector-tag sector-tag--res">Residencial</span>
        </div>
      </div>

      <h3>Obligación 1 — EPP del Escalo (visitante)</h3>
      <p>El Escalo entra a sitio con EPP propio, provisto por ESCALA, en buen estado y completo. No depende del contratista ni se presta EPP entre Escalos.</p>

      <div class="picto-grid">
        <div class="picto">
          <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="6" y="6" width="68" height="68" fill="#FFFFFF" stroke="#1D212F" stroke-width="2"/>
            <g fill="#DB4426">
              <path d="M 22 48 Q 22 26 40 26 Q 58 26 58 48 L 60 48 L 60 54 L 20 54 L 20 48 Z"/>
              <rect x="38" y="22" width="4" height="4"/>
            </g>
          </svg>
          <div class="picto__title">Casco</div>
          <div class="picto__body">Clase G o E · ANSI Z89.1</div>
        </div>
        <div class="picto">
          <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="6" y="6" width="68" height="68" fill="#FFFFFF" stroke="#1D212F" stroke-width="2"/>
            <g fill="#DB4426">
              <path d="M 14 36 Q 14 28 22 28 L 36 28 Q 38 28 38 30 L 38 46 Q 38 52 30 52 L 22 52 Q 14 52 14 46 Z"/>
              <path d="M 42 36 Q 42 28 50 28 L 64 28 Q 66 28 66 30 L 66 46 Q 66 52 58 52 L 50 52 Q 42 52 42 46 Z"/>
              <rect x="38" y="36" width="4" height="2"/>
            </g>
          </svg>
          <div class="picto__title">Lentes de seguridad</div>
          <div class="picto__body">ANSI Z87.1 · sobre lentes graduados</div>
        </div>
        <div class="picto">
          <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="6" y="6" width="68" height="68" fill="#FFFFFF" stroke="#1D212F" stroke-width="2"/>
            <g fill="#DB4426">
              <path d="M 28 22 L 52 22 L 56 34 L 56 60 L 24 60 L 24 34 Z"/>
            </g>
            <rect x="38" y="22" width="4" height="38" fill="#FFFFFF"/>
            <rect x="24" y="38" width="32" height="3" fill="#FFFFFF"/>
            <rect x="24" y="48" width="32" height="3" fill="#FFFFFF"/>
          </svg>
          <div class="picto__title">Chaleco reflejante</div>
          <div class="picto__body">Alta visibilidad · ANSI/ISEA 107</div>
        </div>
        <div class="picto">
          <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="6" y="6" width="68" height="68" fill="#FFFFFF" stroke="#1D212F" stroke-width="2"/>
            <g fill="#DB4426">
              <path d="M 30 18 L 50 18 L 50 56 L 44 60 L 40 56 L 36 60 L 30 56 Z"/>
            </g>
            <rect x="39" y="20" width="2" height="36" fill="#FFFFFF"/>
          </svg>
          <div class="picto__title">Pantalón largo</div>
          <div class="picto__body">Sin acrílicos · cubre tobillos</div>
        </div>
        <div class="picto">
          <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <rect x="6" y="6" width="68" height="68" fill="#FFFFFF" stroke="#1D212F" stroke-width="2"/>
            <g fill="#DB4426">
              <path d="M 24 28 L 36 28 L 36 48 L 56 48 L 56 56 L 20 56 L 20 36 Z"/>
            </g>
            <rect x="24" y="48" width="32" height="2" fill="#FFFFFF"/>
          </svg>
          <div class="picto__title">Botas</div>
          <div class="picto__body">Casquillo de seguridad · antideslizante</div>
        </div>
      </div>
      <p class="figure-caption">EPP mínimo del Escalo en cualquier visita a obra. Reposiciones por ESCALA a través del responsable interno (no del contratista).</p>

      <p>EPP adicional del Escalo según actividad supervisada:</p>
      <ul>
        <li><strong>Ruido alto</strong>: tapones u orejeras (NRR ≥ 25 dB típicamente).</li>
        <li><strong>Polvo o partículas</strong>: cubrebocas N95 o respirador con filtros.</li>
        <li><strong>Acceso a frente con vapores químicos</strong>: respirador con cartuchos adecuados — pero solo si el Escalo está capacitado y autorizado; de lo contrario, se mantiene fuera del área.</li>
        <li><strong>Visita a frente eléctrico</strong>: ropa sin metales sueltos, calzado dieléctrico si aplica.</li>
      </ul>

      <div class="alert alert--warning">
        <div class="alert__icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>
        </div>
        <div class="alert__body">
          <strong>Si el Escalo no tiene EPP completo, no entra al frente</strong>
          No se solicita EPP prestado al contratista. No se justifica una visita "rápida" sin EPP. El Escalo que ingresa sin EPP completo expone a ESCALA y al cliente a sanciones y, sobre todo, al propio Escalo a lesiones evitables.
        </div>
      </div>

      <h3>Obligación 2 — Auditoría del EPP del contratista</h3>
      <p>El contratista provee el EPP a su personal, capacita en su uso y exige su utilización. El Escalo audita los cinco componentes del proceso.</p>

      <div class="flow">
        <div class="flow__step">
          <div class="flow__num">1</div>
          <div class="flow__title">Matriz</div>
          <div class="flow__body">Por puesto y actividad. Vinculada al análisis de riesgos.</div>
        </div>
        <div class="flow__arrow">→</div>
        <div class="flow__step">
          <div class="flow__num">2</div>
          <div class="flow__title">Entrega</div>
          <div class="flow__body">Vale firmado por el trabajador. Inventario en sitio.</div>
        </div>
        <div class="flow__arrow">→</div>
        <div class="flow__step">
          <div class="flow__num">3</div>
          <div class="flow__title">Capacitación</div>
          <div class="flow__body">Uso correcto, cuidado, almacenamiento. Registro firmado.</div>
        </div>
        <div class="flow__arrow">→</div>
        <div class="flow__step">
          <div class="flow__num">4</div>
          <div class="flow__title">Uso y reposición</div>
          <div class="flow__body">Verificación diaria. Reposición sin costo al trabajador.</div>
        </div>
        <div class="flow__arrow">→</div>
        <div class="flow__step">
          <div class="flow__num">5</div>
          <div class="flow__title">Disposición</div>
          <div class="flow__body">EPP dañado o vencido se retira del inventario.</div>
        </div>
      </div>

      <h3>EPP por parte del cuerpo (referencia NOM-017-STPS-2024)</h3>
      <table class="data-table">
        <thead>
          <tr><th>Región</th><th>EPP típico</th><th>Actividad de obra</th></tr>
        </thead>
        <tbody>
          <tr><td>Cabeza</td><td>Casco clase G, E o C según riesgo eléctrico</td><td>Todas las actividades en sitio</td></tr>
          <tr><td>Ojos y cara</td><td>Lentes ANSI Z87.1, careta, gafas de químicos</td><td>Soldadura, esmerilado, manejo de químicos</td></tr>
          <tr><td>Oído</td><td>Tapones u orejeras NRR adecuado</td><td>Compresores, demolición, equipo pesado</td></tr>
          <tr><td>Vías respiratorias</td><td>Cubrebocas, N95, respirador con cartuchos</td><td>Polvo, vapores, aerosoles</td></tr>
          <tr><td>Manos</td><td>Guantes mecánicos, dieléctricos, químicos, anticorte</td><td>Según el riesgo específico</td></tr>
          <tr><td>Tronco</td><td>Mandil, chaleco reflejante, traje impermeable</td><td>Soldadura, tránsito, intemperie</td></tr>
          <tr><td>Piernas</td><td>Polainas, mandil largo</td><td>Soldadura, químicos</td></tr>
          <tr><td>Pies</td><td>Botas con casquillo, dieléctricas, antiestáticas</td><td>Todas las actividades</td></tr>
          <tr><td>Cuerpo completo</td><td>Arnés con línea de vida y absorbedor</td><td>Altura mayor a 1.80 m</td></tr>
        </tbody>
      </table>

      <h3>Ejemplos de hallazgos típicos en auditoría</h3>
      <div class="compare">
        <div class="compare__col compare__col--no">
          <div class="compare__head">Hallazgos que el Escalo documenta y no autoriza</div>
          <ul style="margin:0; padding-left:18px;">
            <li>Trabajadores sin casco o con casco dañado.</li>
            <li>EPP prestado entre trabajadores sin sanitización.</li>
            <li>Lentes de seguridad rayados o sin certificación visible.</li>
            <li>Botas sin casquillo o con suela desprendida.</li>
            <li>Arnés sin etiqueta de fabricante o con costuras dañadas.</li>
            <li>Filtros de respirador saturados o sin fecha de cambio.</li>
            <li>Trabajadores que no han firmado vale de entrega.</li>
          </ul>
        </div>
        <div class="compare__col compare__col--yes">
          <div class="compare__head">Condiciones que el Escalo verifica como aceptables</div>
          <ul style="margin:0; padding-left:18px;">
            <li>EPP completo, en buen estado, asignado individualmente.</li>
            <li>Vales de entrega firmados, archivados por el contratista.</li>
            <li>Capacitación documentada con registro de asistencia.</li>
            <li>Inventario de reposición disponible en almacén de obra.</li>
            <li>Inspección diaria realizada por el supervisor del contratista.</li>
            <li>Disposición de EPP dañado en bitácora.</li>
            <li>Matriz de EPP visible en oficinas del contratista.</li>
          </ul>
        </div>
      </div>

      <div class="obra-example">
        <div class="obra-example__tag">Owner's Rep · Residencial</div>
        <div class="obra-example__title">Auditoría de EPP en torre residencial</div>
        <div class="obra-example__body">En una torre residencial vertical en construcción en Monterrey, el Escalo residente realiza auditoría sorpresa de EPP en el frente de instalaciones eléctricas. Hallazgo: dos electricistas trabajando con guantes mecánicos comunes en lugar de dieléctricos, y uno sin lentes de seguridad. El Escalo no presta sus propios lentes ni autoriza continuar. Acción: detener la actividad, documentar con foto, exigir al supervisor del contratista entrega inmediata de guantes dieléctricos y lentes, y reportar al cliente la condición de suspensión hasta que se acredite entrega y capacitación específica del personal.</div>
      </div>
    `,
    caso: {
      title: "Lentes con <em>graduación</em>",
      scenario: "Durante una visita a una obra hotelera en Riviera Maya, el Escalo observa que un trabajador del contratista utiliza sus lentes graduados comunes durante actividades de pulido con esmeril. El supervisor del contratista responde que 'el trabajador no puede ver sin sus graduados y los lentes de seguridad de la empresa no caben encima'.",
      question: "¿Cuál es la actuación correcta del Escalo?",
      options: [
        "Aceptar la práctica porque el trabajador requiere su graduación para ver.",
        "Permitir el uso de los graduados con la condición de que el trabajador firme una responsiva.",
        "Exigir al contratista detener la actividad y proveer lentes de seguridad sobreoculares (over-the-glasses) ANSI Z87.1 que se ajusten sobre los graduados, o lentes graduados con certificación de seguridad; documentar el hallazgo y notificar al cliente.",
        "Sugerir al trabajador que se quite los graduados y trabaje sin ellos durante el esmerilado."
      ],
      correct: 2,
      feedback: {
        correct: "<strong>Correcto.</strong> Los lentes graduados comunes no protegen contra impacto, partículas ni esquirlas. El contratista debe proveer lentes sobreoculares ANSI Z87.1 que se usen sobre los graduados, o lentes graduados con certificación de seguridad. El Escalo no autoriza la actividad hasta que el contratista cumpla, documenta el hallazgo y escala al cliente.",
        incorrect: "<strong>Revisemos.</strong> Lentes comunes (incluso graduados) no cumplen ANSI Z87.1 y no protegen contra impactos y partículas del esmerilado. Existen dos soluciones aceptables: lentes sobreoculares de seguridad que se usen sobre los graduados, o lentes graduados con certificación de seguridad. El Escalo exige al contratista una de las dos, no autoriza con lentes comunes ni con responsivas."
      }
    },
    mastery: 70,
    questions: [
      { id: "m04q1", type: "multiple", text: "¿Quién provee el EPP del Escalo durante sus visitas a obra?", options: ["El contratista de la obra que visita.", "El cliente del proyecto.", "ESCALA, a través de su responsable interno.", "El Escalo compra su propio EPP."], correct: 2, explanation: "El EPP del Escalo lo provee ESCALA a través de su responsable interno. No depende del contratista ni del cliente para tenerlo." },
      { id: "m04q2", type: "truefalse", text: "Si el Escalo no tiene EPP completo, puede ingresar al frente de obra pidiendo prestado al contratista.", options: ["Verdadero", "Falso"], correct: 1, explanation: "El Escalo nunca ingresa al frente sin EPP completo. Si no lo trae, no entra; no se pide prestado al contratista." },
      { id: "m04q3", type: "multiple", text: "¿Cuál es el EPP mínimo del Escalo en cualquier visita a obra?", options: ["Solo casco y lentes.", "Casco, lentes de seguridad, chaleco reflejante, pantalón largo y botas con casquillo.", "Únicamente chaleco y casco.", "Casco si la visita es a oficina técnica."], correct: 1, explanation: "EPP mínimo de visitante: casco, lentes de seguridad, chaleco reflejante, pantalón largo y botas con casquillo. Sin excepciones." },
      { id: "m04q4", type: "multiple", text: "¿Quién provee el EPP del personal del contratista?", options: ["ESCALA.", "El cliente.", "El propio contratista, sin costo para el trabajador.", "El trabajador, por descuento de nómina."], correct: 2, explanation: "El EPP del personal del contratista lo provee el contratista, sin costo para el trabajador. La ley prohíbe descontarlo de nómina." },
      { id: "m04q5", type: "truefalse", text: "El contratista debe llevar registro firmado de entrega de EPP a cada trabajador.", options: ["Verdadero", "Falso"], correct: 0, explanation: "El contratista debe llevar registro firmado de entrega de EPP por trabajador: tipo, talla, fecha, vida útil y reposición." },
      { id: "m04q6", type: "multiple", text: "Para trabajos eléctricos, además de EPP general, los guantes deben ser:", options: ["Mecánicos comunes.", "De cuero pesado.", "Dieléctricos con certificación vigente.", "Quirúrgicos."], correct: 2, explanation: "Para trabajos eléctricos se requieren guantes dieléctricos con certificación vigente, no mecánicos ni de cuero comunes." },
      { id: "m04q7", type: "multiple", text: "Un trabajador que requiere lentes graduados para ver, en actividades con riesgo a los ojos, debe usar:", options: ["Sus lentes graduados normales.", "Lentes graduados comunes con una banda elástica.", "Lentes de seguridad sobreoculares (over-the-glasses) ANSI Z87.1, o lentes graduados con certificación de seguridad.", "Ningún lente, para mejor visibilidad."], correct: 2, explanation: "Quien usa lentes graduados debe usar sobreoculares de seguridad ANSI Z87.1 o lentes graduados con certificación de seguridad." },
      { id: "m04q8", type: "truefalse", text: "Los cinco componentes de la auditoría de EPP del contratista son: matriz, entrega, capacitación, uso/reposición y disposición.", options: ["Verdadero", "Falso"], correct: 0, explanation: "Los cinco componentes auditables del programa de EPP son: matriz, entrega, capacitación, uso/reposición y disposición final." },
      { id: "m04q9", type: "multiple", text: "Si el Escalo detecta personal sin EPP adecuado, su actuación correcta es:", options: ["Prestar su propio EPP para que continúen.", "Detener la actividad, documentar en bitácora, exigir al contratista entrega y verificación, y notificar al cliente.", "Reportar al final de la jornada.", "Tolerar la condición si el trabajo es breve."], correct: 1, explanation: "Detener, documentar, exigir al contratista entrega y verificación, y notificar al cliente. Nunca prestar el EPP propio." },
      { id: "m04q10", type: "truefalse", text: "El arnés de cuerpo completo es obligatorio para trabajos a más de 1.80 m de altura.", options: ["Verdadero", "Falso"], correct: 0, explanation: "El arnés de cuerpo completo es obligatorio para todo trabajo a más de 1.80 m de altura sobre el nivel inferior." },
      { id: "m04q11", type: "multiple", text: "La vida útil máxima de un casco de seguridad en condiciones normales de uso es aproximadamente:", options: ["1 año", "3 a 5 años desde la fecha de fabricación.", "10 años sin importar uso.", "Indefinida si no tiene golpes visibles."], correct: 1, explanation: "ANSI Z89.1 y fabricantes establecen vida útil del casco entre 3 y 5 años desde fabricación; tras impacto significativo se reemplaza de inmediato." },
      { id: "m04q12", type: "truefalse", text: "El EPP de protección respiratoria requiere prueba de ajuste (fit test) documentada para cada usuario.", options: ["Verdadero", "Falso"], correct: 0, explanation: "NOM-017-STPS exige prueba de ajuste para respiradores ajustables al rostro; sin fit test documentado el equipo no es funcionalmente eficaz." },
      { id: "m04q13", type: "multiple", text: "Los lentes de seguridad ANSI Z87.1 marcados con \"+\" significan:", options: ["Calidad superior.", "Resistencia a impacto de alta velocidad.", "Validez extendida.", "No tienen significado normativo."], correct: 1, explanation: "El marcado \"+\" en ANSI Z87.1 indica resistencia probada a impacto de alta velocidad (high impact), requisito para construcción y actividades con proyección." },
      { id: "m04q14", type: "truefalse", text: "El chaleco reflejante debe ser ANSI/ISEA 107 clase 2 o 3 para trabajos en obra con tráfico cercano o iluminación variable.", options: ["Verdadero", "Falso"], correct: 0, explanation: "ANSI/ISEA 107 clase 2 o 3 garantiza la cantidad de material reflejante y fluorescente requerida en obra; clase 1 solo aplica para uso muy ligero." },
      { id: "m04q15", type: "multiple", text: "Si un trabajador del contratista insiste en usar zapato deportivo en lugar de bota con casquillo, el Escalo debe:", options: ["Permitirlo si la tarea es de oficina.", "Detener al trabajador, exigir al contratista el EPP correcto y notificar el incumplimiento.", "Prestarle botas propias.", "Aceptarlo si tiene cinta antiderrapante."], correct: 1, explanation: "El calzado de seguridad es no negociable en obra. El Escalo detiene, exige al contratista la entrega del EPP correcto y documenta el incumplimiento." }
    ]
  },

  /* ============================================================
     MÓDULO 05 — HazCom: auditoría documental al contratista
     ============================================================ */
  {
    id: "m05",
    number: "05",
    title: "Comunicación de <em>peligros químicos</em>",
    lede: "El contratista que introduce sustancias químicas a la obra debe tener su programa HazCom: lista química, Fichas de Datos de Seguridad (FDS) disponibles, etiquetado correcto y capacitación documentada. El Escalo audita el programa, no lo redacta.",
    objectives: [
      "Auditar el programa HazCom del contratista: lista, FDS, etiquetado y capacitación.",
      "Verificar que cada sustancia química en obra tenga FDS accesible en idioma español.",
      "Identificar etiquetado conforme al Sistema Globalmente Armonizado (SGA).",
      "Documentar incumplimientos y aplicar criterio de no-autorización de uso."
    ],
    content: `
      <div class="sector-strip">
        <div class="sector-strip__label">Auditoría documental al contratista</div>
        <div class="sector-strip__tags">
          <span class="sector-tag sector-tag--ind">Industrial · solventes, ácidos</span>
          <span class="sector-tag sector-tag--tur">Turismo · limpieza, piscinas</span>
          <span class="sector-tag sector-tag--mix">Usos mixtos · pinturas, selladores</span>
        </div>
      </div>

      <h3>El programa HazCom — responsabilidad del contratista</h3>
      <p>HazCom (Hazard Communication) es el programa que asegura el "derecho a saber" del trabajador: qué químicos maneja, qué riesgos implican y cómo protegerse. La NOM-018-STPS lo armoniza con el Sistema Globalmente Armonizado (SGA). Es responsabilidad del contratista que ejecuta — no de ESCALA.</p>

      <ul>
        <li>Lista actualizada de todas las sustancias químicas en sitio.</li>
        <li>Ficha de Datos de Seguridad (FDS) de cada sustancia, en español.</li>
        <li>Etiquetado SGA en envases originales y secundarios.</li>
        <li>Capacitación a trabajadores en uso, riesgos y emergencia.</li>
        <li>Procedimientos de manejo seguro, almacenamiento y derrames.</li>
        <li>Registro de exposiciones e incidentes.</li>
      </ul>

      <h3>Auditoría documental del Escalo</h3>
      <div class="checklist">
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Lista química actualizada</strong> — Nombre comercial, fabricante, ubicación en obra, cantidad. Vigencia ≤ 6 meses desde última revisión.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>FDS disponible</strong> — Físico o digital, accesible al trabajador sin restricción, en español, con 16 secciones SGA completas.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Etiquetado SGA</strong> — Pictogramas, palabra de advertencia, indicaciones de peligro, consejos de prudencia, identificación del producto, identidad del proveedor.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Etiquetado secundario</strong> — Envases de trasvase también identificados (no se acepta "el de la garrafa azul").</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Capacitación documentada</strong> — Lista de asistencia, contenido del curso, instructor calificado. Refresco anual.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Procedimiento de derrames</strong> — Kit de contención disponible, ruta de notificación, capacitación de brigada.</div></div>
      </div>

      <h3>Los 9 pictogramas SGA</h3>
      <p>El Escalo debe reconocer los 9 pictogramas oficiales del Sistema Globalmente Armonizado para identificar al vuelo qué tipo de riesgo está manejando el contratista. Cada uno es un rombo blanco con borde rojo y un símbolo negro.</p>

      <div class="picto-grid">
        <div class="picto">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <polygon points="50,4 96,50 50,96 4,50" fill="#FFFFFF" stroke="#E30613" stroke-width="6"/>
            <g fill="#000000">
              <circle cx="50" cy="50" r="9"/>
              <polygon points="50,18 47,30 36,22 41,34 28,32 38,42 24,46 40,50 28,60 42,56 36,72 50,62 64,72 58,56 72,60 60,50 76,46 62,42 72,32 59,34 64,22 53,30"/>
              <polygon points="14,82 22,72 28,76 20,86"/>
              <polygon points="86,86 78,76 84,72 90,82"/>
              <polygon points="80,18 84,28 76,30 76,20"/>
              <polygon points="22,30 16,22 12,28 20,32"/>
            </g>
          </svg>
          <div class="picto__title">GHS01 — Explosivo</div>
          <div class="picto__body">Explosivos, autorreactivos y peróxidos orgánicos.</div>
        </div>
        <div class="picto">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <polygon points="50,4 96,50 50,96 4,50" fill="#FFFFFF" stroke="#E30613" stroke-width="6"/>
            <rect x="22" y="82" width="56" height="4" fill="#000000"/>
            <path d="M 50 22 C 44 30 50 36 50 36 C 50 30 56 26 56 32 C 58 38 50 40 52 46 C 56 40 64 40 62 50 C 66 46 70 54 66 60 C 70 58 72 66 66 72 C 60 78 50 80 50 80 C 50 80 40 78 34 72 C 28 66 30 58 34 60 C 30 54 34 46 38 50 C 36 40 44 40 48 46 C 50 40 42 38 44 32 C 44 26 50 30 50 36 C 56 36 56 30 50 22 Z" fill="#000000"/>
          </svg>
          <div class="picto__title">GHS02 — Inflamable</div>
          <div class="picto__body">Líquidos, gases o sólidos inflamables.</div>
        </div>
        <div class="picto">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <polygon points="50,4 96,50 50,96 4,50" fill="#FFFFFF" stroke="#E30613" stroke-width="6"/>
            <circle cx="50" cy="64" r="22" fill="none" stroke="#000000" stroke-width="3"/>
            <line x1="26" y1="64" x2="74" y2="64" stroke="#000000" stroke-width="3"/>
            <path d="M 50 16 C 44 26 50 32 50 32 C 50 26 56 22 56 28 C 58 34 50 36 52 42 C 56 36 64 36 62 46 C 66 42 70 50 66 56 C 70 54 72 62 66 66 C 60 70 50 70 50 70 C 50 70 40 70 34 66 C 28 62 30 54 34 56 C 30 50 34 42 38 46 C 36 36 44 36 48 42 C 50 36 42 34 44 28 C 44 22 50 26 50 32 C 56 32 56 26 50 16 Z" fill="#000000"/>
          </svg>
          <div class="picto__title">GHS03 — Comburente</div>
          <div class="picto__body">Sustancias oxidantes (intensifican el fuego).</div>
        </div>
        <div class="picto">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <polygon points="50,4 96,50 50,96 4,50" fill="#FFFFFF" stroke="#E30613" stroke-width="6"/>
            <g fill="#000000">
              <rect x="42" y="18" width="16" height="4"/>
              <rect x="44" y="22" width="12" height="3"/>
              <rect x="38" y="25" width="24" height="55" rx="3"/>
            </g>
          </svg>
          <div class="picto__title">GHS04 — Gas a presión</div>
          <div class="picto__body">Gases comprimidos, licuados, disueltos o refrigerados.</div>
        </div>
        <div class="picto">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <polygon points="50,4 96,50 50,96 4,50" fill="#FFFFFF" stroke="#E30613" stroke-width="6"/>
            <g fill="#000000">
              <path d="M 14 70 L 50 70 L 50 76 L 14 76 Z"/>
              <path d="M 22 52 L 28 60 L 34 52 L 34 70 L 22 70 Z"/>
              <path d="M 22 46 Q 28 40 34 44 L 36 50 L 34 52 Q 28 48 22 52 Z"/>
              <line x1="24" y1="56" x2="22" y2="64" stroke="#000000" stroke-width="1.5"/>
              <line x1="28" y1="58" x2="28" y2="66" stroke="#000000" stroke-width="1.5"/>
              <line x1="32" y1="56" x2="34" y2="64" stroke="#000000" stroke-width="1.5"/>
              <path d="M 56 64 L 92 64 L 92 70 L 56 70 Z"/>
              <path d="M 60 38 L 74 48 L 88 38 L 88 56 L 60 56 Z" stroke="#000000" stroke-width="1.5" fill="none"/>
              <path d="M 64 56 L 84 56 L 80 64 L 68 64 Z"/>
              <line x1="68" y1="28" x2="68" y2="36" stroke="#000000" stroke-width="2"/>
              <line x1="74" y1="26" x2="74" y2="36" stroke="#000000" stroke-width="2"/>
              <line x1="80" y1="28" x2="80" y2="36" stroke="#000000" stroke-width="2"/>
            </g>
          </svg>
          <div class="picto__title">GHS05 — Corrosivo</div>
          <div class="picto__body">Quemaduras a piel, ojos y daño a metales.</div>
        </div>
        <div class="picto">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <polygon points="50,4 96,50 50,96 4,50" fill="#FFFFFF" stroke="#E30613" stroke-width="6"/>
            <g fill="#000000">
              <path d="M 50 20 C 35 20 26 32 26 46 C 26 54 30 60 34 64 C 34 64 33 68 33 70 L 36 72 L 36 76 L 40 76 L 40 80 L 44 80 L 44 76 L 56 76 L 56 80 L 60 80 L 60 76 L 64 76 L 64 72 L 67 70 C 67 68 66 64 66 64 C 70 60 74 54 74 46 C 74 32 65 20 50 20 Z"/>
            </g>
            <g fill="#FFFFFF">
              <circle cx="40" cy="44" r="6"/>
              <circle cx="60" cy="44" r="6"/>
            </g>
            <g stroke="#000000" stroke-width="2.5" stroke-linecap="round">
              <line x1="35" y1="39" x2="45" y2="49"/>
              <line x1="45" y1="39" x2="35" y2="49"/>
              <line x1="55" y1="39" x2="65" y2="49"/>
              <line x1="65" y1="39" x2="55" y2="49"/>
            </g>
            <g fill="#FFFFFF">
              <rect x="42" y="56" width="3" height="6"/>
              <rect x="48" y="56" width="3" height="6"/>
              <rect x="54" y="56" width="3" height="6"/>
            </g>
            <path d="M 38 64 Q 50 70 62 64 L 60 68 Q 50 72 40 68 Z" fill="#000000"/>
            <g stroke="#000000" stroke-width="3" stroke-linecap="round">
              <line x1="22" y1="74" x2="34" y2="86"/>
              <line x1="34" y1="74" x2="22" y2="86"/>
              <line x1="66" y1="74" x2="78" y2="86"/>
              <line x1="78" y1="74" x2="66" y2="86"/>
            </g>
          </svg>
          <div class="picto__title">GHS06 — Tóxico</div>
          <div class="picto__body">Riesgo de muerte o lesión grave por exposición aguda.</div>
        </div>
        <div class="picto">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <polygon points="50,4 96,50 50,96 4,50" fill="#FFFFFF" stroke="#E30613" stroke-width="6"/>
            <rect x="44" y="22" width="12" height="44" fill="#000000"/>
            <circle cx="50" cy="76" r="6" fill="#000000"/>
          </svg>
          <div class="picto__title">GHS07 — Irritante</div>
          <div class="picto__body">Irritación cutánea u ocular, sensibilización, toxicidad aguda menor.</div>
        </div>
        <div class="picto">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <polygon points="50,4 96,50 50,96 4,50" fill="#FFFFFF" stroke="#E30613" stroke-width="6"/>
            <g fill="#000000">
              <ellipse cx="50" cy="30" rx="9" ry="11"/>
              <path d="M 32 50 C 32 44 38 38 50 38 C 62 38 68 44 68 50 L 68 82 L 32 82 Z"/>
            </g>
            <polygon points="50,46 46,56 36,56 44,62 41,72 50,67 59,72 56,62 64,56 54,56" fill="#FFFFFF"/>
          </svg>
          <div class="picto__title">GHS08 — Peligro para la salud</div>
          <div class="picto__body">Cancerígeno, mutágeno, daño a órganos, toxicidad a largo plazo.</div>
        </div>
        <div class="picto">
          <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <polygon points="50,4 96,50 50,96 4,50" fill="#FFFFFF" stroke="#E30613" stroke-width="6"/>
            <g fill="#000000">
              <rect x="18" y="72" width="64" height="3"/>
              <path d="M 18 68 Q 22 64 28 68 Q 34 72 40 68 Q 46 64 52 68 Q 58 72 64 68 Q 70 64 76 68 Q 80 72 82 70 L 82 74 L 18 74 Z"/>
              <path d="M 28 38 C 26 32 32 26 38 30 C 36 22 46 22 46 30 L 48 30 C 52 26 56 32 50 36 L 50 50 L 46 50 L 46 36 C 56 38 58 46 50 50 L 32 50 C 24 50 22 42 28 38 Z"/>
              <rect x="44" y="50" width="2.5" height="14"/>
              <rect x="40" y="46" width="3" height="14" transform="rotate(20 41 53)"/>
              <path d="M 58 60 L 70 54 L 82 58 L 80 64 L 60 64 Z"/>
              <polygon points="82,54 88,60 82,62"/>
            </g>
          </svg>
          <div class="picto__title">GHS09 — Peligro ambiental</div>
          <div class="picto__body">Tóxico para vida acuática o medio ambiente.</div>
        </div>
      </div>

      <h3>Anatomía de una etiqueta SGA</h3>
      <p>Toda etiqueta SGA, además de los pictogramas, debe tener: nombre del producto, palabra de advertencia (<em>Peligro</em> o <em>Atención</em>), frases H (peligro), consejos P (prudencia) y datos del proveedor. Si el contratista usa envases secundarios (trasvase a botella sin etiqueta), el Escalo lo documenta como hallazgo crítico.</p>

      <figure class="figure">
        <svg viewBox="0 0 760 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ejemplo compacto de etiqueta SGA">
          <rect x="0" y="0" width="760" height="200" fill="#FAFAFA"/>
          <rect x="40" y="20" width="680" height="160" fill="#FFFFFF" stroke="#1D212F" stroke-width="2"/>
          <rect x="40" y="20" width="680" height="30" fill="#1D212F"/>
          <text x="56" y="40" font-family="Helvetica Neue, sans-serif" font-size="13" font-weight="700" fill="#FFFFFF">ÁCIDO CLORHÍDRICO 32 %</text>
          <g transform="translate(56, 64)">
            <polygon points="22,0 44,22 22,44 0,22" fill="#FFFFFF" stroke="#DB4426" stroke-width="3"/>
            <text x="22" y="30" font-family="Helvetica Neue, sans-serif" font-size="18" font-weight="700" fill="#1D212F" text-anchor="middle">!</text>
          </g>
          <g transform="translate(112, 64)">
            <polygon points="22,0 44,22 22,44 0,22" fill="#FFFFFF" stroke="#DB4426" stroke-width="3"/>
            <path d="M 8 16 L 18 14 L 28 18 L 32 14 Q 34 20 32 24 L 28 26 L 20 24 L 12 28 Q 8 22 8 16 Z" fill="none" stroke="#1D212F" stroke-width="2"/>
          </g>
          <g transform="translate(168, 64)">
            <polygon points="22,0 44,22 22,44 0,22" fill="#FFFFFF" stroke="#DB4426" stroke-width="3"/>
            <ellipse cx="22" cy="24" rx="10" ry="6" fill="#1D212F"/>
            <rect x="20" y="12" width="4" height="12" fill="#1D212F"/>
          </g>
          <text x="240" y="92" font-family="Helvetica Neue, sans-serif" font-size="20" font-weight="700" fill="#DB4426">PELIGRO</text>
          <line x1="240" y1="102" x2="700" y2="102" stroke="#E5E5E5" stroke-width="1"/>
          <text x="240" y="120" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#1D212F" font-weight="600">H314 Provoca quemaduras graves piel/ojos</text>
          <text x="490" y="120" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#1D212F" font-weight="600">H335 Irrita vías respiratorias</text>
          <text x="240" y="138" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#737373">P280 Usar EPP</text>
          <text x="350" y="138" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#737373">P305 Enjuagar ojos 15 min</text>
          <line x1="56" y1="148" x2="700" y2="148" stroke="#E5E5E5" stroke-width="1"/>
          <text x="56" y="166" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#737373">Químicos del Norte S.A. de C.V. · Tel. +52 81 0000 0000 · Lote QC-2024-0815</text>
        </svg>
        <figcaption>Ejemplo de etiqueta SGA con los 6 elementos obligatorios: identificación, pictogramas, palabra de advertencia, frases H, consejos P y datos del proveedor.</figcaption>
      </figure>

      <h3>Las 16 secciones de la FDS (SGA)</h3>
      <p>El Escalo no memoriza las 16 secciones, pero debe poder confirmar que la FDS está completa. Las secciones críticas para uso operativo son la 4 (primeros auxilios), 5 (lucha contra incendios), 6 (medidas en derrames), 7 (manipulación y almacenamiento) y 8 (control de exposición / EPP).</p>

      <div class="cards">
        <div class="card card--accent">
          <div class="card__label">Sección 4</div>
          <div class="card__title">Primeros auxilios</div>
          <div class="card__body">Acciones inmediatas por contacto, ingestión, inhalación y ojos. El Escalo verifica que esta sección esté completa antes de autorizar el uso.</div>
        </div>
        <div class="card card--accent">
          <div class="card__label">Sección 6</div>
          <div class="card__title">Medidas en derrames</div>
          <div class="card__body">Contención, neutralización, EPP del personal de respuesta. Debe coincidir con el kit de derrames disponible en sitio.</div>
        </div>
        <div class="card card--accent">
          <div class="card__label">Sección 8</div>
          <div class="card__title">Control de exposición</div>
          <div class="card__body">EPP específico, límites de exposición, ventilación. Determina el EPP que el contratista debe entregar al personal expuesto.</div>
        </div>
      </div>

      <div class="alert alert--info">
        <div class="alert__icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v4h1"/></svg>
        </div>
        <div class="alert__body">
          <strong>Idioma de las FDS</strong>
          En México las FDS deben estar en español, incluso si el producto es importado. Una FDS solo en inglés es hallazgo: el Escalo exige la traducción oficial del proveedor antes de autorizar el uso.
        </div>
      </div>

      <h3>Hallazgos típicos durante visitas</h3>
      <div class="compare">
        <div class="compare__col compare__col--no">
          <div class="compare__head">Hallazgos a documentar y no autorizar</div>
          <ul style="margin:0; padding-left:18px;">
            <li>Garrafa sin etiqueta original ni etiqueta SGA.</li>
            <li>FDS solo en inglés sin traducción.</li>
            <li>FDS desactualizada (más de 5 años).</li>
            <li>Trabajadores sin capacitación documentada.</li>
            <li>Kit de derrames vacío o ausente.</li>
            <li>Almacenamiento de incompatibles (ácidos junto a bases).</li>
            <li>EPP usado no coincide con sección 8 de la FDS.</li>
          </ul>
        </div>
        <div class="compare__col compare__col--yes">
          <div class="compare__head">Condiciones verificadas como aceptables</div>
          <ul style="margin:0; padding-left:18px;">
            <li>Lista química actualizada y firmada por el residente.</li>
            <li>Carpeta de FDS accesible al trabajador, en español.</li>
            <li>Envases originales y secundarios etiquetados SGA.</li>
            <li>Capacitación documentada con asistencia firmada.</li>
            <li>Kit de derrames completo, inspección al día.</li>
            <li>Almacén segregado por compatibilidad.</li>
            <li>EPP en uso coincide con sección 8 de cada FDS.</li>
          </ul>
        </div>
      </div>

      <div class="obra-example">
        <div class="obra-example__tag">Gerencia de Proyectos · Industrial</div>
        <div class="obra-example__title">Aplicación de epóxicos en planta automotriz</div>
        <div class="obra-example__body">En una nave industrial automotriz en Apodaca donde ESCALA gerencia, el contratista de pisos industriales planea aplicar recubrimiento epóxico. Antes de autorizar la actividad, el Escalo coordinador exige: FDS de los tres componentes (resina, endurecedor y solvente) en español, lista química actualizada, etiquetado SGA en envases secundarios, capacitación documentada de los aplicadores, kit de derrames específico para epóxicos, ventilación mecánica forzada y EPP completo (respirador con cartuchos orgánicos, guantes de nitrilo, lentes de químicos). Solo después de verificar los seis puntos en sitio se autoriza el inicio.</div>
      </div>
    `,
    caso: {
      title: "Una etiqueta en <em>inglés</em>",
      scenario: "Durante una visita de monitoreo a una obra de usos mixtos, el Escalo encuentra una garrafa de solvente con etiqueta original solo en inglés, recién importada por el contratista. El supervisor del contratista responde que 'la FDS sí está en español, la etiqueta no es necesaria traducirla porque ya tienen las indicaciones en la ficha'.",
      question: "¿Es correcta esta práctica según la auditoría del Escalo?",
      options: [
        "Sí, si la FDS está en español es suficiente.",
        "Sí, mientras el trabajador hable algo de inglés.",
        "No: el etiquetado SGA en envases (originales y secundarios) debe estar en español; el Escalo documenta el hallazgo, exige etiquetado en español al contratista, no autoriza el uso hasta corrección y notifica al cliente.",
        "Sí, solo aplica para sustancias muy peligrosas."
      ],
      correct: 2,
      feedback: {
        correct: "<strong>Correcto.</strong> NOM-018-STPS (SGA-México) requiere que el etiquetado de envases —originales y secundarios— esté en español. La FDS en español no sustituye la etiqueta: el trabajador debe poder identificar el peligro en el envase mismo. El Escalo documenta, exige corrección y no autoriza uso hasta cumplimiento.",
        incorrect: "<strong>Revisemos.</strong> El SGA-México (NOM-018-STPS) exige etiquetado en español en todos los envases, originales y secundarios. La FDS en español es necesaria pero no suficiente: el trabajador identifica el peligro en la etiqueta del envase que tiene en la mano. El Escalo no autoriza el uso hasta que el contratista corrija."
      }
    },
    mastery: 70,
    questions: [
      { id: "m05q1", type: "multiple", text: "¿Quién es responsable de implementar el programa HazCom en obra?", options: ["ESCALA, como gerente del proyecto.", "El cliente del proyecto.", "El contratista que introduce y utiliza las sustancias químicas.", "El IMSS local."], correct: 2, explanation: "El programa HazCom lo implementa el contratista que introduce y usa los químicos. ESCALA verifica su existencia y cumplimiento." },
      { id: "m05q2", type: "truefalse", text: "Las FDS de sustancias importadas pueden permanecer solo en inglés si el supervisor del contratista habla ese idioma.", options: ["Verdadero", "Falso"], correct: 1, explanation: "Las FDS deben estar en español y accesibles a todo trabajador expuesto. El idioma del supervisor no exime esa obligación." },
      { id: "m05q3", type: "multiple", text: "¿Cuántas secciones tiene una FDS según el SGA?", options: ["8", "12", "16", "20"], correct: 2, explanation: "La FDS tiene 16 secciones obligatorias según NOM-018-STPS armonizada con el SGA (Sistema Globalmente Armonizado)." },
      { id: "m05q4", type: "multiple", text: "Si un trabajador trasvasa un químico a un envase secundario (botella sin etiqueta), el Escalo debe:", options: ["Ignorarlo si es un envase pequeño.", "Documentar el hallazgo, exigir etiquetado SGA del envase secundario y no autorizar uso hasta corrección.", "Aceptarlo si dura solo unas horas.", "Etiquetarlo él mismo."], correct: 1, explanation: "Todo envase secundario debe etiquetarse SGA. El Escalo documenta, exige etiquetado y no autoriza uso hasta corrección." },
      { id: "m05q5", type: "truefalse", text: "La etiqueta SGA debe incluir 6 elementos: producto, pictogramas, palabra de advertencia, indicaciones H, consejos P y datos del proveedor.", options: ["Verdadero", "Falso"], correct: 0, explanation: "La etiqueta SGA incluye 6 elementos: producto, pictogramas, palabra de advertencia, frases H, consejos P y datos del proveedor." },
      { id: "m05q6", type: "multiple", text: "¿Cuál sección de la FDS determina el EPP específico que el contratista debe entregar al personal expuesto?", options: ["Sección 1 (identificación)", "Sección 4 (primeros auxilios)", "Sección 8 (control de exposición / EPP)", "Sección 14 (transporte)"], correct: 2, explanation: "La sección 8 de la FDS define el control de exposición y el EPP específico para manejo del químico." },
      { id: "m05q7", type: "truefalse", text: "La capacitación HazCom a los trabajadores debe refrescarse al menos anualmente.", options: ["Verdadero", "Falso"], correct: 0, explanation: "La capacitación HazCom debe refrescarse al menos anualmente, y cada vez que cambie un químico o procedimiento." },
      { id: "m05q8", type: "multiple", text: "Si el contratista no tiene FDS de una sustancia en sitio, el Escalo debe:", options: ["Descargarla de internet él mismo.", "Permitir el uso si el trabajador es experimentado.", "Documentar el hallazgo, exigir al contratista la FDS oficial en español y no autorizar uso hasta tenerla disponible.", "Aceptar una FDS de un producto similar."], correct: 2, explanation: "Sin FDS oficial en español el químico no se usa. El Escalo no la descarga de internet ni acepta sustitutos similares." },
      { id: "m05q9", type: "multiple", text: "El almacenamiento de químicos en obra debe:", options: ["Estar en el lugar más conveniente del sitio.", "Segregarse por compatibilidad química (ácidos separados de bases, oxidantes de combustibles).", "Mantenerse en el mismo cuarto que el comedor del personal.", "Estar bajo llave con un único responsable que sea Escalo."], correct: 1, explanation: "Los químicos se segregan por compatibilidad: ácidos separados de bases, oxidantes de combustibles, con contención y ventilación." },
      { id: "m05q10", type: "truefalse", text: "Si la FDS tiene más de 5 años, el Escalo debe exigir al contratista una versión actualizada del fabricante.", options: ["Verdadero", "Falso"], correct: 0, explanation: "Las FDS tienen vigencia de 5 años. Después se exige al contratista una versión actualizada del fabricante." },
      { id: "m05q11", type: "multiple", text: "En la etiqueta SGA, la palabra de advertencia \"Atención\" indica:", options: ["Mayor peligro que \"Peligro\".", "Riesgo menor o moderado.", "Información meramente referencial.", "Solo aplica a transporte."], correct: 1, explanation: "En SGA, \"Peligro\" señala riesgo mayor y \"Atención\" riesgo menor o moderado. Son palabras estandarizadas con jerarquía definida." },
      { id: "m05q12", type: "truefalse", text: "Las pruebas de calidad química del producto entregado son responsabilidad del Escalo.", options: ["Verdadero", "Falso"], correct: 1, explanation: "Las pruebas de calidad son responsabilidad del contratista y, en su caso, del fabricante. El Escalo verifica documentación, no realiza ensayos." },
      { id: "m05q13", type: "multiple", text: "¿Qué pictograma SGA indica una sustancia tóxica aguda?", options: ["Llama.", "Calavera y huesos cruzados.", "Signo de exclamación.", "Árbol y pez."], correct: 1, explanation: "La calavera y huesos cruzados es el pictograma SGA para toxicidad aguda categorías 1, 2 y 3, con riesgo de muerte o lesión grave por exposición." },
      { id: "m05q14", type: "truefalse", text: "El contratista puede entregar las FDS como archivos digitales en un dispositivo común, siempre que sean accesibles a los trabajadores expuestos.", options: ["Verdadero", "Falso"], correct: 0, explanation: "NOM-018-STPS permite FDS digitales mientras sean accesibles, legibles y vigentes. El Escalo verifica acceso real, no solo existencia del archivo." },
      { id: "m05q15", type: "multiple", text: "La sección 14 de la FDS contiene información sobre:", options: ["Composición.", "Primeros auxilios.", "Transporte.", "Datos del proveedor."], correct: 2, explanation: "La sección 14 de la FDS detalla información de transporte: número UN, clase de peligro, grupo de embalaje y precauciones especiales." }
    ]
  },

  /* ============================================================
     MÓDULO 06 — Condiciones del sitio: lo que el Escalo no autoriza
     ============================================================ */
  {
    id: "m06",
    number: "06",
    title: "Condiciones del sitio — <em>lo que el Escalo no autoriza</em>",
    lede: "Iluminación insuficiente, almacenamiento inseguro, sanitarios escasos, áreas de comer en zonas contaminadas. Son condiciones que el Escalo levanta durante visitas y que, sin corrección, son motivo de no-autorización de avance. La NOM-006-STPS-2023 (Manejo y almacenamiento de materiales) es el marco principal aplicable.",
    objectives: [
      "Verificar iluminación general y de tareas específicas según norma.",
      "Inspeccionar almacenamiento de materiales: apilamiento, estabilidad, pasillos.",
      "Auditar servicios sanitarios, agua potable y áreas de comer del personal del contratista.",
      "Identificar condiciones de no-autorización y documentar plan de corrección."
    ],
    content: `
      <div class="sector-strip">
        <div class="sector-strip__label">Condiciones de bienestar y orden</div>
        <div class="sector-strip__tags">
          <span class="sector-tag sector-tag--ind">Industrial</span>
          <span class="sector-tag sector-tag--tur">Turismo</span>
          <span class="sector-tag sector-tag--mix">Usos mixtos</span>
          <span class="sector-tag sector-tag--res">Residencial</span>
        </div>
      </div>

      <h3>Iluminación — niveles mínimos (NOM-025-STPS)</h3>
      <p>El contratista debe proveer iluminación adecuada al tipo de tarea. El Escalo verifica con luxómetro durante visitas si la tarea lo requiere, o por inspección visual cuando la deficiencia es evidente.</p>

      <table class="data-table">
        <thead>
          <tr><th>Tarea</th><th>Lux mínimo</th><th>Ejemplo de obra</th></tr>
        </thead>
        <tbody>
          <tr><td>Áreas de tránsito, accesos</td><td>20</td><td>Pasillos, escaleras de servicio</td></tr>
          <tr><td>Trabajos rudos intermitentes</td><td>50</td><td>Carga y descarga, acarreo</td></tr>
          <tr><td>Trabajos continuos no precisos</td><td>200</td><td>Albañilería, instalaciones generales</td></tr>
          <tr><td>Trabajos de precisión moderada</td><td>300</td><td>Acabados, recubrimientos finos</td></tr>
          <tr><td>Trabajos de alta precisión</td><td>500</td><td>Soldadura de precisión, instalaciones electrónicas</td></tr>
          <tr><td>Iluminación de emergencia</td><td>50 lux durante 60 min mínimo</td><td>Salidas de evacuación, pasillos críticos</td></tr>
        </tbody>
      </table>

      <h3>Almacenamiento de materiales</h3>
      <p>El contratista almacena. El Escalo audita estabilidad, accesibilidad y orden. Una pila inestable es causa directa de aplastamientos y golpes.</p>

      <figure class="figure">
        <svg viewBox="0 0 760 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparativo técnico de apilamiento correcto e incorrecto">
          <rect x="0" y="0" width="760" height="320" fill="#FAFAFA"/>

          <g>
            <text x="160" y="30" font-family="Helvetica Neue, sans-serif" font-size="12" font-weight="700" fill="#1D212F" text-anchor="middle">APILAMIENTO CORRECTO</text>

            <line x1="45" y1="70" x2="45" y2="270" stroke="#737373" stroke-width="0.6"/>
            <line x1="40" y1="70" x2="50" y2="70" stroke="#737373" stroke-width="0.6"/>
            <line x1="40" y1="270" x2="50" y2="270" stroke="#737373" stroke-width="0.6"/>
            <text x="28" y="175" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#1D212F" transform="rotate(-90 28 175)" text-anchor="middle">H ≤ 3 × b</text>

            <g stroke="#1D212F" stroke-width="1.5" fill="#FFFFFF">
              <rect x="90" y="225" width="140" height="45"/>
              <rect x="105" y="180" width="110" height="45"/>
              <rect x="120" y="135" width="80" height="45"/>
              <rect x="135" y="90" width="50" height="45"/>
            </g>
            <line x1="160" y1="75" x2="160" y2="270" stroke="#737373" stroke-width="0.6" stroke-dasharray="3 2"/>

            <line x1="90" y1="285" x2="230" y2="285" stroke="#1D212F" stroke-width="0.8"/>
            <line x1="90" y1="281" x2="90" y2="289" stroke="#1D212F" stroke-width="0.8"/>
            <line x1="230" y1="281" x2="230" y2="289" stroke="#1D212F" stroke-width="0.8"/>
            <text x="160" y="300" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#1D212F" text-anchor="middle">base b</text>

            <line x1="30" y1="275" x2="295" y2="275" stroke="#1D212F" stroke-width="1.5"/>

            <g transform="translate(275, 85)">
              <circle cx="0" cy="0" r="14" fill="#1B7F3A"/>
              <path d="M -6 0 L -1 5 L 7 -5" stroke="#FFFFFF" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            </g>

            <g font-family="Helvetica Neue, sans-serif" font-size="10" fill="#1B7F3A">
              <line x1="185" y1="112" x2="270" y2="125" stroke="#1B7F3A" stroke-width="0.5"/>
              <text x="275" y="128">Centro bajo</text>
              <line x1="230" y1="247" x2="270" y2="195" stroke="#1B7F3A" stroke-width="0.5"/>
              <text x="275" y="198">Base amplia</text>
            </g>
          </g>

          <line x1="370" y1="50" x2="370" y2="300" stroke="#E0E0E0" stroke-width="1"/>

          <g transform="translate(380, 0)">
            <text x="160" y="30" font-family="Helvetica Neue, sans-serif" font-size="12" font-weight="700" fill="#1D212F" text-anchor="middle">APILAMIENTO INCORRECTO</text>

            <g stroke="#1D212F" stroke-width="1.5" fill="#FFFFFF">
              <rect x="130" y="230" width="70" height="40"/>
              <rect x="105" y="195" width="120" height="35" transform="rotate(-3 165 212)"/>
              <rect x="140" y="160" width="55" height="35" transform="rotate(5 167 177)"/>
              <rect x="110" y="125" width="115" height="35" transform="rotate(-6 167 142)"/>
              <rect x="145" y="90" width="45" height="35" transform="rotate(8 167 107)"/>
              <rect x="125" y="55" width="85" height="35" transform="rotate(-4 167 72)"/>
            </g>
            <line x1="150" y1="50" x2="180" y2="270" stroke="#DB4426" stroke-width="1" stroke-dasharray="4 2"/>

            <line x1="30" y1="275" x2="295" y2="275" stroke="#1D212F" stroke-width="1.5"/>

            <g transform="translate(290, 85)">
              <circle cx="0" cy="0" r="14" fill="#DB4426"/>
              <path d="M -6 -6 L 6 6 M 6 -6 L -6 6" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
            </g>

            <g font-family="Helvetica Neue, sans-serif" font-size="10" fill="#DB4426">
              <line x1="220" y1="105" x2="280" y2="130" stroke="#DB4426" stroke-width="0.5"/>
              <text x="285" y="133">Altura excesiva</text>
              <line x1="225" y1="175" x2="280" y2="180" stroke="#DB4426" stroke-width="0.5"/>
              <text x="285" y="183">Material mezclado</text>
              <line x1="200" y1="265" x2="280" y2="230" stroke="#DB4426" stroke-width="0.5"/>
              <text x="285" y="233">Base inestable</text>
            </g>
          </g>
        </svg>
        <figcaption>El Escalo no reapila materiales: documenta el hallazgo, exige al contratista corrección con plazo, y suspende uso del área hasta cumplimiento.</figcaption>
      </figure>

      <ul>
        <li>Altura de pila ≤ 3 veces la dimensión menor de la base, salvo sistema de estanterías certificado.</li>
        <li>Material homogéneo: no mezclar tamaños o pesos en una misma pila.</li>
        <li>Pasillos libres ≥ 80 cm; pasillos para montacargas ≥ 1.20 m.</li>
        <li>Distancia mínima 45 cm de sprinklers y luminarias.</li>
        <li>No apilar contra muros divisorios sin verificar capacidad estructural.</li>
        <li>Identificación visible: lote, fecha, contenido (especialmente químicos).</li>
      </ul>

      <h3>Servicios sanitarios, agua y áreas de comer</h3>
      <p>El contratista provee instalaciones para su personal. El Escalo verifica suficiencia, higiene y separación de áreas contaminadas.</p>

      <div class="cards">
        <div class="card card--accent">
          <div class="card__label">Servicios sanitarios</div>
          <div class="card__title">1 por cada 15 personas</div>
          <div class="card__body">Mínimo. Separados por sexo cuando coexistan trabajadores hombres y mujeres. Limpieza diaria documentada. Iluminados.</div>
        </div>
        <div class="card card--accent">
          <div class="card__label">Agua potable</div>
          <div class="card__title">Acceso libre</div>
          <div class="card__body">Identificada como potable. Vasos individuales o bebederos higiénicos. No es aceptable usar el mismo recipiente comunal.</div>
        </div>
        <div class="card card--accent">
          <div class="card__label">Áreas de comer</div>
          <div class="card__title">Separadas de obra</div>
          <div class="card__body">Lejos de químicos, polvo, humo. Mesas, asientos, lavado de manos disponible. No se come en frentes activos.</div>
        </div>
        <div class="card card--accent">
          <div class="card__label">Vestidores</div>
          <div class="card__title">Donde aplique</div>
          <div class="card__body">En obras con ropa de trabajo o contaminación química: vestidores separados de áreas de comer.</div>
        </div>
      </div>

      <div class="alert alert--warning">
        <div class="alert__icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>
        </div>
        <div class="alert__body">
          <strong>Humo de tabaco</strong>
          Prohibido fumar en frentes con materiales inflamables, almacenes de químicos, áreas confinadas y áreas de comer. El contratista define zonas autorizadas (si las hay) y el Escalo verifica cumplimiento durante recorridos.
        </div>
      </div>

      <h3>Orden y limpieza — housekeeping</h3>
      <p>Una obra ordenada reduce caídas, golpes y tropiezos. El Escalo levanta hallazgos de housekeeping en cada visita y exige plan de corrección.</p>

      <div class="checklist">
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Pasillos libres</strong> — sin materiales, herramientas ni residuos.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Cables y mangueras ordenados</strong> — fuera del paso, en canaletas o suspendidos.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Residuos clasificados</strong> — escombro, metal, peligrosos en contenedores identificados.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Pisos sin derrames</strong> — agua, aceite o químicos atendidos de inmediato.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Iluminación operativa</strong> — luminarias dañadas reemplazadas con prontitud.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Señalización vigente</strong> — letreros legibles, sin deterioro.</div></div>
      </div>

      <div class="obra-example">
        <div class="obra-example__tag">Owner's Rep · Turismo</div>
        <div class="obra-example__title">Visita matutina en obra hotelera</div>
        <div class="obra-example__body">En un complejo hotelero en construcción en la costa del Pacífico, el Escalo residente realiza recorrido temprano. Hallazgos del día: dos pasillos con materiales acumulados, un derrame de aceite hidráulico sin atender, los sanitarios del personal sin agua desde el día anterior, y el área de comedor sin separación del frente de pintura. Acción del Escalo: documenta los cuatro hallazgos en bitácora con foto, fija plazo de corrección antes del cierre del turno, exige al residente del contratista plan de mantenimiento sanitario diario y reubicación del comedor. Notifica al cliente la calificación del recorrido como "deficiente" y solicita reunión correctiva si el patrón se repite.</div>
      </div>
    `,
    caso: {
      title: "Apilado en el <em>almacén</em>",
      scenario: "Durante una visita a una obra industrial en Apodaca, el Escalo encuentra que el contratista apiló sacos de cemento (20 kg cada uno) a 2.5 m de altura sobre tarimas de madera. La base de la pila mide 60 cm × 60 cm. La pila está adyacente al pasillo principal de circulación de personal. El residente del contratista dice que 'siempre se ha apilado así'.",
      question: "¿Cuál es la actuación correcta del Escalo?",
      options: [
        "Aceptar la práctica si los trabajadores la conocen.",
        "Reacomodar él mismo los sacos para reducir la altura.",
        "Documentar el hallazgo: altura excesiva (2.5 m > 3× la base menor de 60 cm = 1.8 m máximo), exigir al contratista reapilar a altura segura, mover lejos del pasillo de circulación o usar estanterías; suspender uso del área hasta corrección.",
        "Pedir al cliente que decida si se permite."
      ],
      correct: 2,
      feedback: {
        correct: "<strong>Correcto.</strong> Regla práctica: altura ≤ 3× dimensión menor de la base. Con base de 60 cm, la altura máxima es 1.80 m. Adicionalmente, apilar adyacente al pasillo de circulación es factor de riesgo. El Escalo documenta, exige corrección, no reapila por su cuenta y suspende uso hasta cumplimiento.",
        incorrect: "<strong>Revisemos.</strong> La altura segura de apilamiento es ≤ 3× la dimensión menor de la base; con base de 60 cm el máximo es 1.80 m. Adicionalmente, apilar junto a pasillo de circulación incrementa el riesgo de aplastamiento. La acción correcta es documentar el hallazgo, exigir corrección al contratista y suspender uso hasta cumplimiento — no reapilar personalmente."
      }
    },
    mastery: 70,
    questions: [
      { id: "m06q1", type: "multiple", text: "¿Cuál es el nivel mínimo de iluminación (lux) para áreas de tránsito en obra según la NOM-025?", options: ["10 lux", "20 lux", "50 lux", "100 lux"], correct: 1, explanation: "NOM-025-STPS establece 20 lux como mínimo para áreas de tránsito eventual y vigilancia. Tareas regulares requieren más." },
      { id: "m06q2", type: "multiple", text: "Para trabajos continuos de precisión moderada (acabados finos), el nivel mínimo es:", options: ["50 lux", "100 lux", "200 lux", "300 lux"], correct: 3, explanation: "Para tareas con precisión moderada como acabados finos, el nivel mínimo es 300 lux según NOM-025-STPS." },
      { id: "m06q3", type: "truefalse", text: "La iluminación de emergencia debe operar al menos 60 minutos con un mínimo de 50 lux.", options: ["Verdadero", "Falso"], correct: 0, explanation: "La iluminación de emergencia debe operar al menos 60 minutos continuos manteniendo mínimo 50 lux en rutas de salida." },
      { id: "m06q4", type: "multiple", text: "Regla práctica para altura de pilas de material homogéneo:", options: ["Sin límite si el material es estable.", "≤ 1.5 m siempre.", "≤ 3 veces la dimensión menor de la base.", "Igual a la altura del operador más cercano."], correct: 2, explanation: "Regla práctica de apilado: altura ≤ 3 veces la dimensión menor de la base, para mantener estabilidad ante empujes laterales." },
      { id: "m06q5", type: "multiple", text: "El número mínimo de servicios sanitarios que el contratista debe proveer:", options: ["1 por cada 50 personas.", "1 por cada 25 personas.", "1 por cada 15 personas, separados por sexo cuando aplique.", "1 por obra."], correct: 2, explanation: "Como referencia mínima, un sanitario por cada 15 personas, separados por sexo cuando aplique, con mantenimiento diario." },
      { id: "m06q6", type: "truefalse", text: "El área de comer del personal debe estar separada de frentes con químicos, polvo o humo.", options: ["Verdadero", "Falso"], correct: 0, explanation: "El área de comer debe estar separada de frentes con químicos, polvo o humos, para evitar contaminación cruzada." },
      { id: "m06q7", type: "multiple", text: "Si el Escalo detecta materiales apilados de forma inestable adyacentes a un pasillo, debe:", options: ["Reapilarlos personalmente.", "Esperar al siguiente recorrido.", "Documentar el hallazgo, exigir corrección al contratista, suspender uso del área hasta cumplimiento.", "Permitirlo si el contratista promete reacomodar después."], correct: 2, explanation: "El Escalo no reapila personalmente. Documenta el hallazgo, exige corrección al contratista y suspende uso del área hasta cumplimiento." },
      { id: "m06q8", type: "multiple", text: "Distancia mínima de pilas de material a sprinklers o luminarias del techo:", options: ["10 cm", "20 cm", "45 cm", "1 m"], correct: 2, explanation: "Las pilas deben mantenerse al menos 45 cm por debajo de sprinklers o luminarias para no obstruir su funcionamiento." },
      { id: "m06q9", type: "truefalse", text: "Se permite fumar en almacenes de químicos si el contratista lo autoriza por escrito.", options: ["Verdadero", "Falso"], correct: 1, explanation: "Fumar en almacenes de químicos está prohibido sin excepción. Ninguna autorización del contratista lo legaliza." },
      { id: "m06q10", type: "multiple", text: "El agua potable para el personal del contratista debe:", options: ["Servirse en un recipiente comunal único.", "Estar identificada como potable, con acceso libre y vasos individuales o bebederos higiénicos.", "Ser embotellada y comprada por el trabajador.", "Solo estar disponible al inicio del turno."], correct: 1, explanation: "El agua potable debe identificarse como tal, con acceso libre y vasos individuales o bebederos higiénicos." },
      { id: "m06q11", type: "multiple", text: "La iluminación mínima recomendada para áreas de almacenamiento general en obra es:", options: ["20 lux", "50 lux", "100 lux", "300 lux"], correct: 2, explanation: "NOM-025-STPS establece 100 lux como mínimo para áreas de almacenamiento general donde se realiza identificación visual y tránsito frecuente." },
      { id: "m06q12", type: "truefalse", text: "El contratista puede usar un mismo espacio como comedor y vestidor si lo limpia entre usos.", options: ["Verdadero", "Falso"], correct: 1, explanation: "Las áreas de servicio (comedor, vestidor, sanitarios) deben mantenerse físicamente separadas por higiene y por NOM-001-STPS." },
      { id: "m06q13", type: "multiple", text: "El número mínimo de sanitarios separados por sexo, cuando hay 30 trabajadores en obra (15 hombres y 15 mujeres), es:", options: ["1 unisex.", "2 (1 hombres + 1 mujeres) como mínimo.", "4 (2 + 2).", "No requiere separación si hay menos de 50."], correct: 1, explanation: "Como referencia mínima: 1 sanitario por cada 15 personas, separados por sexo. En este caso, 1 para hombres y 1 para mujeres como mínimo." },
      { id: "m06q14", type: "truefalse", text: "Las áreas de tránsito deben mantenerse libres de obstáculos en todo momento, no solo durante recorridos del Escalo.", options: ["Verdadero", "Falso"], correct: 0, explanation: "Las áreas de tránsito son permanentes: deben estar libres siempre, sea visita o no. Una obstrucción en cualquier momento es hallazgo documentable." },
      { id: "m06q15", type: "multiple", text: "Si el Escalo detecta agua potable contaminada en el dispensador del contratista, la actuación correcta es:", options: ["Permitir su uso hasta el final de la jornada.", "Detener el consumo, exigir al contratista reposición inmediata, documentar y notificar al cliente.", "Cambiar él mismo el dispensador.", "Esperar al siguiente recorrido para verificar."], correct: 1, explanation: "El agua contaminada es hallazgo crítico de salud. El Escalo detiene el consumo, exige reposición, documenta y notifica al cliente sin esperar siguiente turno." }
    ]
  },

  /* ============================================================
     MÓDULO 07 — Escaleras, aberturas y estructura
     ============================================================ */
  {
    id: "m07",
    number: "07",
    title: "Escaleras, aberturas y <em>estructura</em>",
    lede: "Una abertura sin proteger, un barandal mal modulado, un piso con sobrecarga: tres formas de provocar un accidente sin que nadie cometa un acto de mala fe. El manual define los límites; el Escalo verifica que el contratista los cumpla antes de autorizar avance.",
    objectives: [
      "Verificar requisitos de escaleras fijas, barandales y pasamanos según ancho.",
      "Auditar protección de aberturas y huecos en pisos durante visitas.",
      "Identificar límites de carga estructural publicados por el contratista.",
      "Reconocer condiciones seguras en andamios y aplicar lista de no-arranque."
    ],
    content: `
      <div class="sector-strip">
        <div class="sector-strip__label">Lista de no-arranque · verificación visual</div>
        <div class="sector-strip__tags">
          <span class="sector-tag sector-tag--ind">Industrial</span>
          <span class="sector-tag sector-tag--tur">Turismo</span>
          <span class="sector-tag sector-tag--mix">Usos mixtos</span>
          <span class="sector-tag sector-tag--res">Residencial</span>
        </div>
      </div>

      <h3>Escaleras fijas y barandales</h3>
      <p>El contratista construye e instala. El Escalo verifica configuración según ancho durante visitas.</p>

      <p>Las escaleras con 4 o más escalones requieren:</p>
      <ul>
        <li><strong>Barandales</strong> en los lados abiertos.</li>
        <li><strong>Pasamanos</strong> en escaleras cerradas (preferentemente del lado derecho al descender).</li>
        <li>Peldaños antiderrapantes.</li>
        <li>Descanso si una puerta abre directamente sobre la escalera; el giro no debe reducir el ancho efectivo del descanso a menos de 50 cm.</li>
      </ul>

      <figure class="figure">
        <svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Configuración de pasamanos y barandales por ancho de escalera, vista en corte transversal">
          <rect x="0" y="0" width="760" height="280" fill="#FAFAFA"/>

          <g>
            <text x="125" y="30" font-family="Helvetica Neue, sans-serif" font-size="13" font-weight="700" fill="#1D212F" text-anchor="middle">Ancho &lt; 1.10 m</text>
            <line x1="55" y1="200" x2="195" y2="200" stroke="#1D212F" stroke-width="2"/>
            <g fill="#737373">
              <circle cx="125" cy="100" r="10"/>
              <rect x="118" y="110" width="14" height="50"/>
              <rect x="118" y="160" width="6" height="40"/>
              <rect x="126" y="160" width="6" height="40"/>
            </g>
            <line x1="185" y1="105" x2="185" y2="200" stroke="#DB4426" stroke-width="3"/>
            <circle cx="185" cy="105" r="5" fill="#DB4426"/>
            <line x1="55" y1="225" x2="195" y2="225" stroke="#1D212F" stroke-width="0.8"/>
            <line x1="55" y1="220" x2="55" y2="230" stroke="#1D212F" stroke-width="0.8"/>
            <line x1="195" y1="220" x2="195" y2="230" stroke="#1D212F" stroke-width="0.8"/>
            <text x="125" y="244" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#1D212F" text-anchor="middle">&lt; 1.10 m</text>
            <text x="125" y="262" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#737373" text-anchor="middle">1 pasamanos o barandal</text>
          </g>

          <g transform="translate(245, 0)">
            <text x="125" y="30" font-family="Helvetica Neue, sans-serif" font-size="13" font-weight="700" fill="#1D212F" text-anchor="middle">Ancho 1.10 – 2.20 m</text>
            <line x1="55" y1="200" x2="195" y2="200" stroke="#1D212F" stroke-width="2"/>
            <g fill="#737373">
              <circle cx="100" cy="100" r="10"/>
              <rect x="93" y="110" width="14" height="50"/>
              <rect x="93" y="160" width="6" height="40"/>
              <rect x="101" y="160" width="6" height="40"/>
              <circle cx="150" cy="100" r="10"/>
              <rect x="143" y="110" width="14" height="50"/>
              <rect x="143" y="160" width="6" height="40"/>
              <rect x="151" y="160" width="6" height="40"/>
            </g>
            <line x1="65" y1="105" x2="65" y2="200" stroke="#DB4426" stroke-width="3"/>
            <line x1="185" y1="105" x2="185" y2="200" stroke="#DB4426" stroke-width="3"/>
            <circle cx="65" cy="105" r="5" fill="#DB4426"/>
            <circle cx="185" cy="105" r="5" fill="#DB4426"/>
            <line x1="55" y1="225" x2="195" y2="225" stroke="#1D212F" stroke-width="0.8"/>
            <line x1="55" y1="220" x2="55" y2="230" stroke="#1D212F" stroke-width="0.8"/>
            <line x1="195" y1="220" x2="195" y2="230" stroke="#1D212F" stroke-width="0.8"/>
            <text x="125" y="244" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#1D212F" text-anchor="middle">1.10 – 2.20 m</text>
            <text x="125" y="262" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#737373" text-anchor="middle">2 pasamanos (uno cada lado)</text>
          </g>

          <g transform="translate(490, 0)">
            <text x="125" y="30" font-family="Helvetica Neue, sans-serif" font-size="13" font-weight="700" fill="#1D212F" text-anchor="middle">Ancho &gt; 2.20 m</text>
            <line x1="35" y1="200" x2="215" y2="200" stroke="#1D212F" stroke-width="2"/>
            <g fill="#737373">
              <circle cx="80" cy="100" r="10"/>
              <rect x="73" y="110" width="14" height="50"/>
              <rect x="73" y="160" width="6" height="40"/>
              <rect x="81" y="160" width="6" height="40"/>
              <circle cx="170" cy="100" r="10"/>
              <rect x="163" y="110" width="14" height="50"/>
              <rect x="163" y="160" width="6" height="40"/>
              <rect x="171" y="160" width="6" height="40"/>
            </g>
            <line x1="45" y1="105" x2="45" y2="200" stroke="#DB4426" stroke-width="3"/>
            <line x1="125" y1="105" x2="125" y2="200" stroke="#DB4426" stroke-width="3"/>
            <line x1="205" y1="105" x2="205" y2="200" stroke="#DB4426" stroke-width="3"/>
            <circle cx="45" cy="105" r="5" fill="#DB4426"/>
            <circle cx="125" cy="105" r="5" fill="#DB4426"/>
            <circle cx="205" cy="105" r="5" fill="#DB4426"/>
            <line x1="35" y1="225" x2="215" y2="225" stroke="#1D212F" stroke-width="0.8"/>
            <line x1="35" y1="220" x2="35" y2="230" stroke="#1D212F" stroke-width="0.8"/>
            <line x1="215" y1="220" x2="215" y2="230" stroke="#1D212F" stroke-width="0.8"/>
            <text x="125" y="244" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#1D212F" text-anchor="middle">&gt; 2.20 m</text>
            <text x="125" y="262" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#737373" text-anchor="middle">2 laterales + 1 intermedio</text>
          </g>
        </svg>
        <figcaption>Configuración por ancho de escalera (corte transversal con personas para escala). El Escalo verifica visualmente y documenta hallazgos si la configuración no cumple.</figcaption>
      </figure>

      <h3>Aberturas y huecos en piso</h3>
      <p>El contratista protege todas las aberturas. El Escalo verifica permanentemente durante recorridos.</p>

      <ul>
        <li><strong>Altura mínima del barandal superior</strong>: 90 cm desde el piso, según NOM-001-STPS, NOM-009-STPS y NOM-031-STPS. Debe complementarse con barandal intermedio y rodapié.</li>
        <li><strong>Abertura</strong>: dimensión mínima 30 cm en su lado más corto. Por ella puede caer una persona. Requiere barandal o cubierta capaz de soportar 4 veces la carga aplicada, con lados biselados si sobresale.</li>
        <li><strong>Hueco</strong>: entre 2.5 cm y 30 cm. Por él pueden caer materiales o herramientas, pero no personas. Requiere cubierta o malla.</li>
        <li>Aberturas para escaleras: barandal en todos los lados excepto el acceso.</li>
        <li>Pisos abiertos a más de 1.20 m sobre el piso adyacente requieren barandal. Sobre equipo peligroso, sin importar la altura.</li>
      </ul>

      <div class="alert alert--warning">
        <div class="alert__icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>
        </div>
        <div class="alert__body">
          <strong>El "triplay con calcomanía" no es protección</strong>
          Una abertura en losa cubierta con una lámina sin certificar, sin asegurar al piso y sin marca visible es hallazgo crítico. El Escalo documenta con foto, exige cubierta certificada o barandal, y suspende cualquier actividad cercana hasta corrección.
        </div>
      </div>

      <h3>Integridad estructural</h3>
      <ul>
        <li>No sobrecargar pisos ni techos con peso mayor al aprobado por el oficial de construcción del proyecto.</li>
        <li>Diseño y construcción con factor de seguridad de 4 veces la tensión máxima impuesta.</li>
        <li>Pisos para equipo con desplazamiento o vibración: mínimo 7 cm de material (5 cm si tiene placa metálica).</li>
        <li>Publicar límites de carga en letrero metálico durable, en lugar visible. Si se daña, reemplazar.</li>
      </ul>

      <h3>Andamios — lista de no-arranque del Escalo</h3>
      <p>Antes de autorizar el uso de un andamio, el Escalo verifica cada uno de estos puntos. La ausencia de cualquiera genera no-autorización hasta corrección.</p>

      <div class="checklist">
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Bases firmes</strong> — placas distribuidoras de carga, niveladas, sobre superficie estable.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Componentes íntegros</strong> — sin partes dañadas, oxidadas críticamente o reemplazadas por improvisaciones.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Entablado completo</strong> — sin huecos, tablones asegurados, sin sobresalir más de 30 cm del soporte.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Barandales y rodapié</strong> — en todos los niveles de trabajo a más de 1.80 m de altura.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Acceso seguro</strong> — escalera integrada o auxiliar, no se trepa por la estructura.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Distancia a líneas eléctricas</strong> — más de 3 metros, ajustado por voltaje (ver Módulo 08).</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Certificación de la persona competente</strong> — inspección documentada antes del primer uso y después de cada modificación.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Sin alturas improvisadas</strong> — cero cajas o escaleras sobre la plataforma para ganar altura.</div></div>
      </div>

      <div class="obra-example">
        <div class="obra-example__tag">Owner's Rep · Usos mixtos</div>
        <div class="obra-example__title">Andamio en fachada de torre comercial</div>
        <div class="obra-example__body">En una torre de usos mixtos en Monterrey, el contratista de fachadas instala andamio multidireccional perimetral. El Escalo, antes de autorizar el inicio de trabajos a más de 5 m, exige al contratista: cálculo estructural firmado por persona competente, certificado de inspección inicial, plan de armado, registro de capacitación del personal armador, EPC obligatorio para todos los operarios. Recorrido día 1: verifica entablado completo, barandales y rodapié en cada nivel, distancia a línea aérea ≥ 3.75 m (115 kV), accesos asegurados. Solo entonces firma la autorización en bitácora.</div>
      </div>
    `,
    caso: {
      title: "Una abertura en <em>el segundo nivel</em>",
      scenario: "Durante una visita de monitoreo a una torre residencial en Monterrey, el Escalo identifica que el contratista abrió un hueco de 45 cm × 50 cm en la losa del segundo nivel para instalación de ductos. La instalación se posterga al día siguiente. El supervisor del contratista cubre el hueco con un pedazo de triplay de 12 mm y le pega una calcomanía que dice 'Hueco abajo'.",
      question: "¿Cuál es la actuación correcta del Escalo?",
      options: [
        "Aceptar la protección mientras la calcomanía sea visible y el triplay no se mueva.",
        "Permitir la condición si el contratista promete instalar barandal mañana.",
        "Documentar como abertura (>30 cm), exigir al contratista cubierta certificada capaz de soportar 4 veces la carga aplicada, asegurada al piso y con lados biselados —o barandal en todos los lados—; suspender actividades cercanas hasta corrección y notificar al cliente.",
        "Pintar el triplay de color naranja para que sea más visible."
      ],
      correct: 2,
      feedback: {
        correct: "<strong>Correcto.</strong> Con 45 cm en su dimensión más corta, el hueco es 'abertura' (>30 cm), por la que puede caer una persona. Requiere barandal en todos los lados o cubierta certificada que soporte 4 veces la carga aplicada, asegurada al piso y con lados biselados si sobresale más de 2.5 cm. Triplay sin certificar más calcomanía no cumple. El Escalo exige al contratista, suspende y escala.",
        incorrect: "<strong>Revisemos.</strong> Una dimensión >30 cm convierte el hueco en abertura por la que puede caer una persona. La protección debe ser barandal en todos los lados abiertos o cubierta certificada capaz de soportar 4 veces la carga aplicada, asegurada al piso y biselada si sobresale. El Escalo no autoriza con triplay sin certificar; documenta, exige corrección al contratista y suspende uso del área hasta cumplimiento."
      }
    },
    mastery: 70,
    questions: [
      { id: "m07q1", type: "multiple", text: "¿A partir de cuántos escalones una escalera requiere barandales o pasamanos?", options: ["1", "2", "3", "4"], correct: 3, explanation: "A partir de 4 escalones la escalera requiere pasamanos o barandal, según prácticas de NOM-001-STPS." },
      { id: "m07q2", type: "truefalse", text: "Una abertura en piso de 35 cm × 60 cm se considera abertura por la que puede caer una persona.", options: ["Verdadero", "Falso"], correct: 0, explanation: "Una abertura de más de 30 cm en cualquier dirección puede dejar caer a una persona y debe protegerse con barandal, cubierta o red." },
      { id: "m07q3", type: "multiple", text: "¿Qué requieren los pisos abiertos a más de 1.20 m sobre el piso adyacente?", options: ["Marcas de pintura amarilla únicamente.", "Barandal de protección.", "Letrero de 'precaución'.", "Iluminación adicional."], correct: 1, explanation: "Pisos abiertos a más de 1.20 m de altura requieren barandal de protección. Pintura o letrero no son sustitutos válidos." },
      { id: "m07q4", type: "multiple", text: "¿Qué factor de seguridad debe soportar una cubierta de abertura en piso?", options: ["Igual a la carga aplicada.", "Dos veces la carga aplicada.", "Cuatro veces la carga aplicada.", "Diez veces la carga aplicada."], correct: 2, explanation: "La cubierta de una abertura en piso debe soportar al menos cuatro veces la carga aplicada para considerarse segura." },
      { id: "m07q5", type: "truefalse", text: "El Escalo puede autorizar un andamio armado a menos de 3 metros de líneas eléctricas si el personal del contratista usa guantes dieléctricos.", options: ["Verdadero", "Falso"], correct: 1, explanation: "El Escalo nunca autoriza andamios cerca de líneas eléctricas confiando en guantes dieléctricos. Aplica la distancia de seguridad por voltaje, sin excepciones." },
      { id: "m07q6", type: "multiple", text: "¿Cuántos pasamanos/barandales requiere una escalera de 1.50 m de ancho con ambos lados cerrados?", options: ["Ninguno.", "Uno, del lado derecho descendiendo.", "Un pasamanos en cada lado.", "Tres pasamanos: dos laterales y uno central."], correct: 2, explanation: "Escaleras de 1.10 a 2.20 m de ancho requieren un pasamanos en cada lado, según NOM-001-STPS." },
      { id: "m07q7", type: "truefalse", text: "El Escalo puede autorizar al contratista improvisar altura sobre un andamio con cajas o escaleras adicionales si el trabajo es puntual.", options: ["Verdadero", "Falso"], correct: 1, explanation: "El Escalo nunca autoriza extender la altura de un andamio con cajas, tarimas o escaleras adicionales. Es causa inmediata de detención." },
      { id: "m07q8", type: "multiple", text: "¿Cuál es el grosor mínimo de piso para soportar equipo que se desplaza o vibra (sin placa metálica)?", options: ["3 cm", "5 cm", "7 cm", "12 cm"], correct: 2, explanation: "El grosor mínimo del piso para equipos que se desplazan o vibran sin placa metálica es 7 cm para evitar punzonamiento." },
      { id: "m07q9", type: "multiple", text: "Los límites de carga aprobados para pisos de uso industrial o de almacenaje deben publicarse mediante:", options: ["Una nota verbal al supervisor.", "Un letrero metálico durable colocado en lugar visible.", "Una hoja impresa en la carpeta administrativa.", "Mensaje interno por correo."], correct: 1, explanation: "Los límites de carga del piso se publican mediante letrero metálico durable en lugar visible. Notas verbales o impresas no aplican." },
      { id: "m07q10", type: "truefalse", text: "Antes de autorizar el uso de un andamio, el Escalo verifica que exista certificación de inspección firmada por persona competente del contratista.", options: ["Verdadero", "Falso"], correct: 0, explanation: "Antes de autorizar uso, el Escalo verifica certificación de inspección del andamio firmada por persona competente del contratista." },
      { id: "m07q11", type: "multiple", text: "La altura mínima de un barandal de protección en piso elevado es:", options: ["80 cm", "90 cm", "1.10 m", "1.50 m"], correct: 1, explanation: "Según NOM-001-STPS, NOM-009-STPS y NOM-031-STPS, la altura mínima de un barandal superior de protección es 90 cm, complementado con barandal intermedio y rodapié." },
      { id: "m07q12", type: "truefalse", text: "Un andamio modificado en obra puede usarse temporalmente si la modificación se hizo con criterio profesional.", options: ["Verdadero", "Falso"], correct: 1, explanation: "Un andamio modificado pierde su certificación. Se sella, se documenta, y solo persona competente certificada puede recertificarlo." },
      { id: "m07q13", type: "multiple", text: "El acceso a una plataforma de andamio debe realizarse mediante:", options: ["Subiendo por la estructura lateral.", "Escalera interior o exterior dedicada con descansos cada 9 m.", "Cuerdas de servicio.", "Por cualquier lado seguro."], correct: 1, explanation: "El acceso seguro es por escalera dedicada interna o externa con descansos cada 9 m. Trepar la estructura lateral es causa inmediata de detención." },
      { id: "m07q14", type: "truefalse", text: "Una abertura en piso de 28 cm × 28 cm puede dejarse sin protección por ser menor a 30 cm.", options: ["Verdadero", "Falso"], correct: 1, explanation: "Aunque la regla común habla de 30 cm, cualquier abertura por la que pueda caer parte de una persona (pie, herramienta) requiere protección o señalización mínima." },
      { id: "m07q15", type: "multiple", text: "La carga viva mínima de diseño que debe soportar una plataforma de andamio para servicio ligero es:", options: ["25 kg/m²", "75 kg/m²", "120 kg/m²", "500 kg/m²"], correct: 2, explanation: "Para servicio ligero la plataforma debe soportar al menos 120 kg/m². Servicio medio 240 kg/m² y servicio pesado 360 kg/m² o superior." }
    ]
  },

  /* ============================================================
     MÓDULO 08 — Altura, profundidad y grúas
     ============================================================ */
  {
    id: "m08",
    number: "08",
    title: "Trabajos en <em>altura, profundidad y grúas</em>",
    lede: "Tres actividades de alto riesgo donde el accidente, cuando ocurre, casi nunca es leve. El contratista presenta plan, permiso y personal capacitado; el Escalo no autoriza arranque sin verificar los tres elementos en sitio. Normas de referencia: NOM-009-STPS-2011 (Trabajos en altura), NOM-031-STPS-2011 (Construcción), NOM-006-STPS-2023 (Manejo y almacenamiento de materiales).",
    objectives: [
      "Verificar plan de trabajo en altura del contratista antes de autorizar la maniobra.",
      "Identificar distancias mínimas de seguridad a líneas eléctricas por nivel de voltaje.",
      "Auditar requisitos de excavación: taludes, sistemas de protección, atmósfera.",
      "Revisar permisos de izaje, plan de maniobra y certificaciones del personal del contratista."
    ],
    content: `
      <div class="sector-strip">
        <div class="sector-strip__label">Actividades críticas · permiso previo del contratista</div>
        <div class="sector-strip__tags">
          <span class="sector-tag sector-tag--ind">Industrial · estructura, ductos</span>
          <span class="sector-tag sector-tag--tur">Turismo · fachadas, techos</span>
          <span class="sector-tag sector-tag--mix">Usos mixtos · torres</span>
        </div>
      </div>

      <h3>Trabajo en altura — plan, permiso y supervisión</h3>
      <p>Se considera trabajo en altura toda actividad realizada a 1.80 m o más sobre nivel inferior, donde existe riesgo de caída. El contratista presenta plan y permiso por jornada. El Escalo verifica en sitio.</p>

      <h3>Documentos previos del contratista</h3>
      <ul>
        <li><strong>Plan de trabajo en altura</strong> — alcance, riesgos, EPC (sistemas colectivos), EPP, personal autorizado, plan de rescate.</li>
        <li><strong>Permiso de trabajo</strong> — firmado por persona competente del contratista, válido por jornada, registrado por hora.</li>
        <li><strong>Constancias de capacitación</strong> — DC-3 o equivalente para cada trabajador en altura.</li>
        <li><strong>Certificación del equipo</strong> — arnés, líneas de vida, absorbedores con etiqueta vigente.</li>
        <li><strong>Plan de rescate</strong> — escrito, con personal entrenado disponible durante toda la jornada.</li>
      </ul>

      <h3>EPC antes que EPP</h3>
      <p>El manual y las buenas prácticas establecen jerarquía: primero Equipo de Protección Colectiva (barandales, mallas, plataformas, andamios protegidos), luego Equipo de Protección Personal (arnés). El EPP no sustituye al EPC.</p>

      <div class="flow">
        <div class="flow__step">
          <div class="flow__num">1</div>
          <div class="flow__title">Eliminar</div>
          <div class="flow__body">¿Puede hacerse al nivel del suelo? Premontaje, prearmado.</div>
        </div>
        <div class="flow__arrow">→</div>
        <div class="flow__step">
          <div class="flow__num">2</div>
          <div class="flow__title">Sustituir</div>
          <div class="flow__body">Plataforma elevadora en vez de escalera. Andamio en vez de arnés solo.</div>
        </div>
        <div class="flow__arrow">→</div>
        <div class="flow__step">
          <div class="flow__num">3</div>
          <div class="flow__title">EPC</div>
          <div class="flow__body">Barandales, mallas, redes anticaída. Protege a todos en el área.</div>
        </div>
        <div class="flow__arrow">→</div>
        <div class="flow__step">
          <div class="flow__num">4</div>
          <div class="flow__title">EPP</div>
          <div class="flow__body">Arnés, línea de vida, absorbedor. Última línea de defensa.</div>
        </div>
      </div>

      <div class="alert alert--info">
        <div class="alert__icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="9"/><path d="M12 8v.01M11 12h1v4h1"/></svg>
        </div>
        <div class="alert__body">
          <strong>Punto de anclaje del arnés</strong>
          Debe resistir 2,270 kg por trabajador anclado (5,000 lb), por encima de los hombros del trabajador siempre que sea posible. El Escalo verifica que el plan del contratista identifique anclajes específicos y que estén certificados.
        </div>
      </div>

      <h3>Distancias mínimas a líneas eléctricas aéreas</h3>
      <p>Cualquier maniobra (grúas, andamios, plataformas, transporte de material largo) cerca de líneas eléctricas requiere mantener distancia mínima por nivel de voltaje. El Escalo verifica voltaje con el cliente o CFE local antes de autorizar.</p>

      <figure class="figure">
        <svg viewBox="0 0 760 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Anillos de exclusión alrededor de línea eléctrica por nivel de voltaje, vista en planta">
          <rect x="0" y="0" width="760" height="360" fill="#FAFAFA"/>
          <g transform="translate(380, 180)">
            <circle cx="0" cy="0" r="160" fill="#FAE9E3" stroke="#DB4426" stroke-width="1" stroke-dasharray="4 3"/>
            <circle cx="0" cy="0" r="130" fill="#F4D2C5" stroke="#DB4426" stroke-width="1" stroke-dasharray="4 3"/>
            <circle cx="0" cy="0" r="100" fill="#EDB8A2" stroke="#DB4426" stroke-width="1" stroke-dasharray="4 3"/>
            <circle cx="0" cy="0" r="75" fill="#E59A82" stroke="#DB4426" stroke-width="1" stroke-dasharray="4 3"/>
            <circle cx="0" cy="0" r="55" fill="#DB7F65" stroke="#DB4426" stroke-width="1" stroke-dasharray="4 3"/>
            <circle cx="0" cy="0" r="40" fill="#DB4426"/>

            <g fill="#FFFFFF" stroke="#FFFFFF" stroke-width="0.8">
              <polygon points="0,-25 -18,15 18,15"/>
              <rect x="-3" y="-25" width="6" height="40"/>
              <line x1="-15" y1="-5" x2="15" y2="-5"/>
              <line x1="-18" y1="10" x2="18" y2="10"/>
            </g>

            <g font-family="Helvetica Neue, sans-serif" font-size="10" font-weight="600" fill="#1D212F">
              <line x1="0" y1="-40" x2="0" y2="-55" stroke="#1D212F" stroke-width="0.5"/>
              <line x1="0" y1="-55" x2="55" y2="-55" stroke="#1D212F" stroke-width="0.5"/>
              <text x="60" y="-52" font-size="9" fill="#737373">≤ 50 kV</text>
              <text x="60" y="-40" font-weight="700" fill="#DB4426">3.10 m</text>

              <line x1="-50" y1="0" x2="-90" y2="0" stroke="#1D212F" stroke-width="0.5"/>
              <text x="-95" y="-3" text-anchor="end" font-size="9" fill="#737373">51–200 kV</text>
              <text x="-95" y="9" text-anchor="end" font-weight="700" fill="#DB4426">3.33 m</text>

              <line x1="50" y1="40" x2="115" y2="65" stroke="#1D212F" stroke-width="0.5"/>
              <text x="120" y="62" font-size="9" fill="#737373">201–350 kV</text>
              <text x="120" y="74" font-weight="700" fill="#DB4426">3.75 m</text>

              <line x1="-50" y1="55" x2="-100" y2="90" stroke="#1D212F" stroke-width="0.5"/>
              <text x="-105" y="87" text-anchor="end" font-size="9" fill="#737373">351–500 kV</text>
              <text x="-105" y="99" text-anchor="end" font-weight="700" fill="#DB4426">4.90 m</text>

              <line x1="80" y1="-80" x2="140" y2="-115" stroke="#1D212F" stroke-width="0.5"/>
              <text x="145" y="-118" font-size="9" fill="#737373">501–750 kV</text>
              <text x="145" y="-106" font-weight="700" fill="#DB4426">6.60 m</text>

              <line x1="-90" y1="-100" x2="-155" y2="-140" stroke="#1D212F" stroke-width="0.5"/>
              <text x="-160" y="-143" text-anchor="end" font-size="9" fill="#737373">751–1000 kV</text>
              <text x="-160" y="-131" text-anchor="end" font-weight="700" fill="#DB4426">8.60 m</text>
            </g>
          </g>
          <text x="380" y="340" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#737373" text-anchor="middle">Anillos de exclusión alrededor de la línea eléctrica — vista en planta superior</text>
        </svg>
        <figcaption>Distancias mínimas equipo–línea por nivel de voltaje. Si se desconoce el voltaje, se toma la mayor distancia aplicable. El Escalo no autoriza maniobra sin confirmar voltaje.</figcaption>
      </figure>

      <h3>Excavaciones y zanjas</h3>
      <p>El contratista ejecuta. El Escalo audita estudios previos, sistema de protección y atmósfera antes de autorizar entrada de personal.</p>

      <table class="data-table">
        <thead>
          <tr>
            <th>Tipo de suelo</th>
            <th>Talud máximo (H : V)</th>
            <th>Ángulo aproximado</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Tipo A — cohesivo firme (arcilla compacta)</td><td>0.75 : 1</td><td>53°</td></tr>
          <tr><td>Tipo B — cohesivo medio</td><td>1 : 1</td><td>45°</td></tr>
          <tr><td>Tipo C — granular, arenoso o sumergido</td><td>1.5 : 1</td><td>34°</td></tr>
          <tr><td>Roca estable</td><td>Vertical</td><td>90°</td></tr>
        </tbody>
      </table>

      <p>Para excavaciones a más de 1.20 m de profundidad, el contratista debe proveer:</p>
      <ul>
        <li>Estudio del suelo o clasificación por persona competente.</li>
        <li>Talud, entibado o caja de protección según tipo de suelo y profundidad.</li>
        <li>Acceso seguro: escalera a máximo 7.50 m del punto más lejano de trabajo, sobresaliendo 90 cm del borde.</li>
        <li>Material excavado depositado a más de 60 cm del borde.</li>
        <li>Pruebas de atmósfera (oxígeno, gases, vapores) si la profundidad lo amerita o hay sospecha de fugas.</li>
        <li>Inspección diaria documentada antes de cada turno y después de lluvia, deshielo o sismo.</li>
      </ul>

      <h3>Maniobras de izaje y grúas</h3>
      <p>El contratista presenta plan; el Escalo verifica antes de autorizar.</p>

      <div class="checklist">
        <div class="checklist__item">
          <div class="checklist__check">✓</div>
          <div class="checklist__body"><strong>Plan de izaje firmado</strong> — peso, radio, configuración, contrapesos, capacidad y porcentaje de uso. Firmado por persona competente del contratista.</div>
        </div>
        <div class="checklist__item">
          <div class="checklist__check">✓</div>
          <div class="checklist__body"><strong>Operador certificado</strong> — DC-3 vigente, examen médico y operativo del año en curso.</div>
        </div>
        <div class="checklist__item">
          <div class="checklist__check">✓</div>
          <div class="checklist__body"><strong>Señalero (rigger) identificado</strong> — uno y solo uno, con chaleco distintivo, capacitado, único responsable de comunicar señales al operador.</div>
        </div>
        <div class="checklist__item">
          <div class="checklist__check">✓</div>
          <div class="checklist__body"><strong>Inspección diaria de la grúa</strong> — bitácora del operador, cables, ganchos con seguro, controles, fugas.</div>
        </div>
        <div class="checklist__item">
          <div class="checklist__check">✓</div>
          <div class="checklist__body"><strong>Cables y accesorios certificados</strong> — eslingas con etiqueta de capacidad, ganchos con seguro, sin cables doblados, deshilachados o con corrosión crítica.</div>
        </div>
        <div class="checklist__item">
          <div class="checklist__check">✓</div>
          <div class="checklist__body"><strong>Distancia a líneas eléctricas verificada</strong> — según tabla por voltaje. Si no se cumple, observador dedicado o suspensión de maniobra.</div>
        </div>
        <div class="checklist__item">
          <div class="checklist__check">✓</div>
          <div class="checklist__body"><strong>Zona de exclusión</strong> — perímetro acordonado bajo la maniobra. Nadie debajo de la carga.</div>
        </div>
        <div class="checklist__item">
          <div class="checklist__check">✓</div>
          <div class="checklist__body"><strong>Condiciones meteorológicas</strong> — viento por debajo del límite del fabricante, generalmente 32 km/h para izajes estándar. Suspender con tormenta eléctrica.</div>
        </div>
      </div>

      <div class="obra-example">
        <div class="obra-example__tag">Owner's Rep · Industrial</div>
        <div class="obra-example__title">Izaje de equipo en planta industrial</div>
        <div class="obra-example__body">En una ampliación industrial en Apodaca, el contratista programa izaje de un transformador de 8 toneladas con grúa móvil. Antes del izaje, el Escalo residente exige: plan de izaje firmado (peso, radio, porcentaje de uso = 78%), DC-3 vigente del operador, identificación del único señalero, inspección diaria del día con bitácora firmada, etiquetas de eslingas, verificación de distancia a línea de 115 kV cercana (mínimo 3.33 m), zona de exclusión acordonada, y reporte meteorológico (viento ≤ 25 km/h). Día del izaje: recorrido pre-maniobra, foto de cada elemento, firma de autorización en bitácora. Si cualquier punto falla, suspende y notifica al cliente.</div>
      </div>
    `,
    caso: {
      title: "Grúa cerca de una <em>línea aérea</em>",
      scenario: "Durante una maniobra de izaje en una obra industrial automotriz, el Escalo nota que la pluma de la grúa del contratista quedará, según el plan, a 2.80 m de una línea aérea identificada como de 115 kV. El operador del contratista comenta que 'siempre se trabaja así de cerca' y el señalero confirma que 'lo controla bien con la mirada'.",
      question: "¿Cuál es la actuación correcta del Escalo?",
      options: [
        "Autorizar la maniobra porque el operador tiene experiencia.",
        "Permitir la maniobra si el señalero se mantiene atento.",
        "Suspender la maniobra: con 115 kV la distancia mínima es 3.33 m, no 2.80 m; exigir reubicación de la grúa, replanteo del radio, observador dedicado a la línea o desenergizado coordinado con CFE; documentar y notificar al cliente.",
        "Autorizar la maniobra con guantes dieléctricos para todo el personal."
      ],
      correct: 2,
      feedback: {
        correct: "<strong>Correcto.</strong> Para 51–200 kV la distancia mínima de cualquier parte del equipo a la línea es 3.33 m. A 2.80 m la maniobra está en zona de riesgo de arco eléctrico. El Escalo suspende, exige al contratista reubicación, observador dedicado a la línea o desenergizado formal coordinado con CFE, documenta y notifica al cliente. La experiencia del operador no compensa una distancia insuficiente.",
        incorrect: "<strong>Revisemos.</strong> Para líneas de 51–200 kV la distancia mínima del equipo a la línea es 3.33 m, y a 115 kV no se acepta 2.80 m. El arco eléctrico no requiere contacto. La acción correcta es suspender, exigir reubicación o medidas adicionales documentadas (observador dedicado a la línea, desenergizado con CFE), y notificar al cliente. Guantes dieléctricos no protegen de un arco a varios metros."
      }
    },
    mastery: 70,
    questions: [
      { id: "m08q1", type: "multiple", text: "¿A partir de qué altura se considera trabajo en altura según el manual?", options: ["0.50 m", "1.20 m", "1.80 m", "3.00 m"], correct: 2, explanation: "Según NOM-009-STPS, trabajo en altura es toda actividad a más de 1.80 m sobre el nivel inferior; requiere arnés, línea de vida y anclaje." },
      { id: "m08q2", type: "truefalse", text: "Un punto de anclaje para arnés debe resistir como mínimo 2,270 kg (5,000 lb) por trabajador anclado.", options: ["Verdadero", "Falso"], correct: 0, explanation: "Por norma, todo punto de anclaje para arnés debe resistir al menos 2,270 kg (5,000 lb) por trabajador anclado, sin deformación." },
      { id: "m08q3", type: "multiple", text: "La jerarquía correcta de control de riesgos en altura es:", options: ["EPP, EPC, sustitución, eliminación.", "Eliminación, sustitución, EPC, EPP.", "EPC, eliminación, EPP, sustitución.", "EPP únicamente si está certificado."], correct: 1, explanation: "La jerarquía correcta de control de riesgos es: eliminación, sustitución, controles de ingeniería (EPC) y, al final, EPP." },
      { id: "m08q4", type: "multiple", text: "Distancia mínima de seguridad de cualquier parte de un equipo a una línea aérea de 115 kV (rango 51–200 kV):", options: ["1 m", "3.10 m", "3.33 m", "6 m"], correct: 2, explanation: "Para líneas aéreas de 51–200 kV (115 kV cae en este rango) la distancia mínima de seguridad es 3.33 m, según NOM-029-STPS." },
      { id: "m08q5", type: "multiple", text: "Para un suelo Tipo C (granular o sumergido), el talud máximo (H : V) es:", options: ["0.5 : 1", "0.75 : 1", "1 : 1", "1.5 : 1 (≈ 34°)"], correct: 3, explanation: "Para suelo Tipo C (granular o sumergido), el talud máximo es 1.5 H : 1 V, equivalente a aproximadamente 34° de inclinación." },
      { id: "m08q6", type: "multiple", text: "A partir de qué profundidad de excavación se exige sistema de protección (talud, entibado o caja):", options: ["0.5 m", "1.20 m", "2 m", "3 m"], correct: 1, explanation: "A partir de 1.20 m de profundidad se exige sistema de protección: talud, entibado o caja. Sin sistema, no se permite entrada." },
      { id: "m08q7", type: "truefalse", text: "En una excavación, el material excavado debe depositarse a menos de 30 cm del borde para mantenerlo accesible.", options: ["Verdadero", "Falso"], correct: 1, explanation: "El material excavado debe depositarse al menos a 60 cm del borde para no sobrecargar la pared ni rodar hacia la excavación." },
      { id: "m08q8", type: "multiple", text: "En toda maniobra de izaje, el número correcto de señaleros (riggers) es:", options: ["Cero, el operador decide.", "Uno y solo uno, identificado y capacitado.", "Dos, uno a cada lado de la pluma.", "Cualquier trabajador disponible."], correct: 1, explanation: "Por seguridad, una sola persona da señales al operador. Múltiples señaleros generan ambigüedad y son causa frecuente de accidentes." },
      { id: "m08q9", type: "truefalse", text: "El Escalo puede autorizar una maniobra de izaje sin plan firmado si la pieza es pequeña y el operador es experimentado.", options: ["Verdadero", "Falso"], correct: 1, explanation: "El plan de izaje firmado es obligatorio sin importar el tamaño o la experiencia del operador. Sin plan, no hay maniobra." },
      { id: "m08q10", type: "multiple", text: "Una excavación profunda con sospecha de gases requiere antes de la entrada del personal:", options: ["Solo ventilación natural.", "Pruebas de atmósfera (oxígeno, gases, vapores) y monitoreo durante la jornada.", "Que el primer trabajador baje y reporte.", "Encender una vela para verificar oxígeno."], correct: 1, explanation: "Antes de entrar a excavación profunda con sospecha de gases se realizan pruebas atmosféricas (O₂, gases, vapores) y monitoreo continuo." },
      { id: "m08q11", type: "multiple", text: "En trabajo en altura, el factor de caída ideal del sistema personal es:", options: ["Factor 0 (anclaje arriba del usuario, línea tensa).", "Factor 1.", "Factor 2.", "No es relevante."], correct: 0, explanation: "Factor de caída 0 (anclaje sobre la cabeza, línea tensa) minimiza la distancia y fuerza de impacto. Factor 2 es el peor escenario y debe evitarse." },
      { id: "m08q12", type: "truefalse", text: "Una línea de vida horizontal puede usarse por más de una persona si el fabricante lo certifica.", options: ["Verdadero", "Falso"], correct: 0, explanation: "Una línea de vida horizontal puede ser certificada para múltiples usuarios simultáneos. Cada modelo tiene su capacidad: nunca exceder el número certificado." },
      { id: "m08q13", type: "multiple", text: "En una excavación de más de 1.20 m con suelo tipo B (cohesivo), el ángulo máximo del talud es aproximadamente:", options: ["25°", "34°", "45°", "90°"], correct: 2, explanation: "Para suelo tipo B (cohesivo) el ángulo máximo del talud es 45° (1:1). Tipo A: 53° (3/4:1), tipo C (granular): 34° (1.5:1)." },
      { id: "m08q14", type: "truefalse", text: "El plan de rescate en altura debe practicarse en simulacro al menos una vez al año.", options: ["Verdadero", "Falso"], correct: 0, explanation: "El plan de rescate debe practicarse en simulacro al menos anualmente. Sin simulacro documentado el plan es papel sin validación operativa." },
      { id: "m08q15", type: "multiple", text: "En izaje de carga, la zona de exclusión bajo la carga debe estar:", options: ["Señalizada con cinta amarilla.", "Acordonada físicamente y vigilada; sin personal dentro durante la maniobra.", "Permitida solo con permiso del rigger.", "Acordonada solo si la pieza pesa más de 1 tonelada."], correct: 1, explanation: "La zona de exclusión bajo carga se acordona físicamente y se vigila. Cero personal dentro durante toda la maniobra, sin excepciones de peso." }
    ]
  },

  /* ============================================================
     MÓDULO 09 — Eléctrico e incendios: rondas de inspección
     ============================================================ */
  {
    id: "m09",
    number: "09",
    title: "Seguridad <em>eléctrica y contra incendios</em>",
    lede: "Durante cada visita el Escalo recorre instalaciones eléctricas, extintores y rutas de salida. La mayoría de incendios y electrocuciones en obra se previenen con observación disciplinada y la disposición a detener un trabajo que no debe continuar así. Normas de referencia: NOM-002-STPS-2010 (Prevención y protección contra incendios), NOM-029-STPS-2011 (Mantenimiento eléctrico seguro), NOM-031-STPS-2011 (Construcción).",
    objectives: [
      "Identificar hallazgos típicos en instalaciones eléctricas temporales del contratista.",
      "Verificar tipo, ubicación, distancia y mantenimiento de extintores en obra.",
      "Auditar rutas de salida, anchos mínimos, señalización y obstrucciones.",
      "Aplicar criterio de detención inmediata ante riesgo eléctrico o de incendio."
    ],
    content: `
      <div class="sector-strip">
        <div class="sector-strip__label">Rondas de inspección · hallazgos visuales</div>
        <div class="sector-strip__tags">
          <span class="sector-tag sector-tag--ind">Industrial</span>
          <span class="sector-tag sector-tag--tur">Turismo</span>
          <span class="sector-tag sector-tag--mix">Usos mixtos</span>
          <span class="sector-tag sector-tag--res">Residencial</span>
        </div>
      </div>

      <h3>Instalaciones eléctricas temporales</h3>
      <p>Mientras dura la obra, el contratista opera instalaciones temporales: tableros, extensiones, herramientas eléctricas. El Escalo audita durante recorridos, no manipula.</p>

      <ul>
        <li><strong>Tableros temporales</strong> con interruptor termomagnético, conexión a tierra, identificación de circuitos y protección contra lluvia si están al exterior.</li>
        <li><strong>Extensiones</strong> con calibre adecuado a la carga, conector aterrizado, sin empalmes con cinta, longitud máxima razonable.</li>
        <li><strong>Herramientas eléctricas</strong> con clavija aterrizada o doble aislamiento, cables íntegros, sin reparaciones improvisadas.</li>
        <li><strong>Bloqueo y etiquetado (LOTO)</strong> al intervenir un circuito energizado: el contratista presenta procedimiento, el Escalo verifica candados y tarjetas.</li>
        <li>Trabajos a menos de 3 m de líneas energizadas: aplica tabla del Módulo 08.</li>
      </ul>

      <h3>Usos comunes de extensiones — qué sí y qué no</h3>
      <div class="compare">
        <div class="compare__col compare__col--yes">
          <div class="compare__head">Uso aceptable</div>
          <ul style="margin:0; padding-left:18px;">
            <li>Extensión de obra calibre adecuado, una sola pieza.</li>
            <li>Conector aterrizado, sin pasta ni golpes en clavija.</li>
            <li>Suspendida o canalizada, no pisada.</li>
            <li>Desconectada al terminar la jornada o en lluvia.</li>
            <li>Sin alargar con cinta otra extensión.</li>
            <li>Interruptor termomagnético en origen del circuito.</li>
          </ul>
        </div>
        <div class="compare__col compare__col--no">
          <div class="compare__head">Hallazgos que el Escalo detiene</div>
          <ul style="margin:0; padding-left:18px;">
            <li>Extensión pasando bajo alfombra o tapete.</li>
            <li>Empalmes con cinta de aislar entre dos extensiones.</li>
            <li>Clavija sin polo de tierra ("amputada").</li>
            <li>Cable con cubierta cortada o vista expuesta.</li>
            <li>Extensión expuesta a charco o lluvia.</li>
            <li>Multicontacto sobrecargado en cascada.</li>
          </ul>
        </div>
      </div>

      <div class="alert alert--warning">
        <div class="alert__icon">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>
        </div>
        <div class="alert__body">
          <strong>Extensión bajo alfombra</strong>
          Hallazgo típico en oficinas de obra. El cable se calienta sin disipación y la cubierta se daña sin que nadie lo vea. Es causa común de incendios. El Escalo detiene, retira el cable de la trayectoria, documenta y exige al contratista canalización adecuada antes de reanudar.
        </div>
      </div>

      <h3>Extintores — tabla referencia</h3>
      <p>El contratista provee, ubica, señaliza y mantiene los extintores. El Escalo verifica clase, distancia y vigencia en cada visita.</p>

      <table class="data-table">
        <thead>
          <tr><th>Clase</th><th>Riesgo a combatir</th><th>Distancia máxima</th></tr>
        </thead>
        <tbody>
          <tr><td>A</td><td>Sólidos comunes (madera, papel, tela)</td><td>23 m</td></tr>
          <tr><td>B</td><td>Líquidos inflamables y gases</td><td>15 m</td></tr>
          <tr><td>C</td><td>Equipos eléctricos energizados</td><td>15 m (coincide con clase B en obra)</td></tr>
          <tr><td>D</td><td>Metales combustibles (magnesio, titanio)</td><td>23 m</td></tr>
          <tr><td>K</td><td>Aceites y grasas de cocina</td><td>9 m (cocinas, comedores)</td></tr>
        </tbody>
      </table>

      <h3>Inspección visual del extintor</h3>
      <div class="checklist">
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Manómetro en zona verde</strong> — presión adecuada, no descargado.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Seguro y precinto íntegros</strong> — pasador sin retirar, precinto sin romper.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Etiqueta vigente</strong> — recarga al día (típicamente 1 año), prueba hidrostática (5 años) vigente.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Ubicación accesible</strong> — a 1.50 m sobre nivel de piso al manómetro, sin obstrucciones.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Señalización visible</strong> — letrero o pintura que indique ubicación, visible desde lejos.</div></div>
        <div class="checklist__item"><div class="checklist__check">✓</div><div class="checklist__body"><strong>Cuerpo sin daños</strong> — sin abolladuras críticas, sin corrosión, manguera sin cuarteaduras.</div></div>
      </div>

      <h3>Rutas de salida</h3>
      <p>El contratista mantiene rutas de evacuación operativas durante toda la obra. El Escalo verifica anchos, señalización, iluminación de emergencia y ausencia de obstrucciones.</p>

      <figure class="figure">
        <svg viewBox="0 0 760 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dimensiones mínimas de ruta de salida">
          <rect x="0" y="0" width="760" height="240" fill="#FAFAFA"/>
          <!-- Pasillo -->
          <rect x="100" y="80" width="560" height="100" fill="#fff" stroke="#1D212F" stroke-width="2"/>
          <text x="380" y="135" font-family="Helvetica Neue, sans-serif" font-size="14" fill="#737373" text-anchor="middle">RUTA DE SALIDA</text>
          <!-- Cotas -->
          <line x1="80" y1="80" x2="80" y2="180" stroke="#DB4426" stroke-width="1"/>
          <line x1="75" y1="80" x2="85" y2="80" stroke="#DB4426" stroke-width="1"/>
          <line x1="75" y1="180" x2="85" y2="180" stroke="#DB4426" stroke-width="1"/>
          <text x="55" y="135" font-family="Helvetica Neue, sans-serif" font-size="12" fill="#DB4426" text-anchor="middle" font-weight="700" transform="rotate(-90 55 135)">2.30 m</text>
          <line x1="100" y1="200" x2="660" y2="200" stroke="#DB4426" stroke-width="1"/>
          <line x1="100" y1="195" x2="100" y2="205" stroke="#DB4426" stroke-width="1"/>
          <line x1="660" y1="195" x2="660" y2="205" stroke="#DB4426" stroke-width="1"/>
          <text x="380" y="220" font-family="Helvetica Neue, sans-serif" font-size="12" fill="#DB4426" text-anchor="middle" font-weight="700">Ancho mínimo 70 cm · libre de obstáculos</text>
          <!-- Señalización salida -->
          <rect x="600" y="40" width="80" height="32" fill="#16A34A"/>
          <text x="640" y="60" font-family="Helvetica Neue, sans-serif" font-size="12" fill="#fff" text-anchor="middle" font-weight="700">SALIDA</text>
          <polygon points="640,72 632,68 648,68" fill="#16A34A"/>
          <text x="20" y="40" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#1D212F" font-weight="700">Mínimos verificados por el Escalo</text>
          <text x="20" y="58" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#737373">Ancho ≥ 70 cm  ·  Altura ≥ 2.30 m  ·  Sin obstáculos  ·  Señalización iluminada</text>
        </svg>
        <figcaption>Una ruta de salida obstruida es hallazgo crítico. El Escalo no espera al siguiente recorrido: detiene, exige despeje, documenta.</figcaption>
      </figure>

      <ul>
        <li>Ancho libre mínimo 70 cm; altura libre mínimo 2.30 m.</li>
        <li>Puertas de salida abren en sentido de la evacuación, sin candado por dentro.</li>
        <li>Señalización fotoluminiscente o con iluminación de emergencia.</li>
        <li>Sin almacenamiento, mobiliario ni materiales en la ruta.</li>
        <li>Rutas alternas señalizadas cuando la obra altere la principal.</li>
      </ul>

      <div class="obra-example">
        <div class="obra-example__tag">Owner's Rep · Usos mixtos</div>
        <div class="obra-example__title">Ronda eléctrica e incendios en torre comercial</div>
        <div class="obra-example__body">El Escalo residente realiza la ronda semanal en una torre de usos mixtos en construcción. Hallazgos del recorrido: extensión sobrecargada con tres herramientas conectadas a un multicontacto, extintor en piso de mezzanine descargado (manómetro en rojo), ruta de salida de planta baja obstruida con sacos de yeso, señalización de salida apagada en el nivel 4. Acción: detiene de inmediato el uso de la extensión y la desconecta el operador del contratista en su presencia, documenta los cuatro hallazgos en bitácora con foto, fija plazo de 24 horas, exige reposición del extintor por el contratista, despeje de la ruta y reparación de la señalización; notifica al cliente con calificación "deficiente" de la ronda.</div>
      </div>
    `,
    caso: {
      title: "Extensión bajo la <em>alfombra</em>",
      scenario: "Durante una visita a la oficina de obra del contratista en un complejo de usos mixtos, el Escalo nota que una extensión eléctrica conectada a la impresora y a dos monitores pasa bajo el tapete del pasillo. El supervisor del contratista comenta que 'así no se ve y nadie tropieza, además el cable es de obra y aguanta'.",
      question: "¿Cuál es la actuación correcta del Escalo?",
      options: [
        "Aceptar la práctica porque resuelve el riesgo de tropiezo.",
        "Permitir el uso hasta el cierre de la obra, ya que es temporal.",
        "Detener el uso de la extensión bajo la alfombra: el cable se calienta sin disipación y la cubierta se daña sin detección; exigir al contratista canalización adecuada (canaleta sobre piso, suspendida o cableado fijo), documentar en bitácora con foto y notificar al cliente.",
        "Pedir al contratista que pegue cinta sobre la alfombra para asegurar el cable."
      ],
      correct: 2,
      feedback: {
        correct: "<strong>Correcto.</strong> Una extensión bajo alfombra acumula calor sin disipar y el aislamiento se degrada por aplastamiento y abrasión sin que nadie lo vea. Es causa común de incendios en oficinas y obras. El Escalo detiene, exige al contratista canalización adecuada (canaleta sobre piso, cable suspendido o instalación fija) y documenta. No se acepta como solución temporal.",
        incorrect: "<strong>Revisemos.</strong> El cable bajo alfombra acumula calor sin disipar, el aislamiento se daña por aplastamiento y la falla no es visible hasta que se manifiesta como incendio. Es un riesgo conocido y prohibido. El Escalo detiene, exige al contratista canalizar con canaleta sobre piso, suspender el cable o realizar instalación fija; no se resuelve con cinta sobre la alfombra."
      }
    },
    mastery: 70,
    questions: [
      { id: "m09q1", type: "multiple", text: "Distancia máxima recorrida desde cualquier punto a un extintor Clase A en obra:", options: ["10 m", "15 m", "23 m", "50 m"], correct: 2, explanation: "La distancia máxima recorrida desde cualquier punto al extintor más cercano de Clase A es 23 m, según NOM-002-STPS." },
      { id: "m09q2", type: "multiple", text: "Distancia máxima a un extintor Clase B (líquidos inflamables):", options: ["10 m", "15 m", "23 m", "30 m"], correct: 1, explanation: "Para extintores Clase B (líquidos inflamables) el recorrido máximo se reduce a 15 m por la mayor velocidad de propagación." },
      { id: "m09q3", type: "multiple", text: "¿Cuál es el ancho mínimo libre de una ruta de salida en obra?", options: ["40 cm", "50 cm", "70 cm", "90 cm"], correct: 2, explanation: "El ancho mínimo libre de una ruta de salida en obra es 70 cm para permitir paso libre y evacuación segura." },
      { id: "m09q4", type: "truefalse", text: "La altura libre mínima de una ruta de salida es 2.30 m.", options: ["Verdadero", "Falso"], correct: 0, explanation: "La altura libre mínima en ruta de salida es 2.30 m. Por debajo, las cabezas chocan o el casco golpea la estructura." },
      { id: "m09q5", type: "multiple", text: "Si el Escalo encuentra una extensión bajo alfombra alimentando equipos de oficina, su actuación correcta es:", options: ["Aceptarla mientras dure la obra.", "Pegar cinta encima para mayor seguridad.", "Detener el uso, exigir al contratista canalización adecuada (canaleta, cable suspendido o instalación fija) y documentar.", "Sugerir que solo se use por las mañanas."], correct: 2, explanation: "Una extensión bajo alfombra es doble riesgo (eléctrico y de tropiezo). Se detiene el uso y se exige canalización formal." },
      { id: "m09q6", type: "truefalse", text: "Un extintor con manómetro en zona roja debe seguir disponible mientras se programa su recarga.", options: ["Verdadero", "Falso"], correct: 1, explanation: "Un extintor con manómetro en zona roja está fuera de servicio. Se retira de inmediato y se reemplaza por uno operativo." },
      { id: "m09q7", type: "multiple", text: "La altura recomendada del manómetro del extintor sobre el nivel de piso es aproximadamente:", options: ["0.50 m", "1.00 m", "1.50 m", "2.50 m"], correct: 2, explanation: "El manómetro del extintor debe quedar a una altura aproximada de 1.50 m del piso para inspección visual rápida." },
      { id: "m09q8", type: "multiple", text: "¿Qué procedimiento exige el Escalo cuando el contratista interviene un circuito energizado?", options: ["Confiar en la experiencia del electricista.", "Procedimiento de bloqueo y etiquetado (LOTO) con candados y tarjetas, presentado por el contratista y verificado por el Escalo.", "Apagar el interruptor general de toda la obra sin avisar.", "Cortar el cable directamente."], correct: 1, explanation: "Toda intervención en circuito energizado requiere procedimiento LOTO con candados y tarjetas del contratista, verificado por el Escalo." },
      { id: "m09q9", type: "truefalse", text: "Las puertas de salida deben abrir en sentido de la evacuación y no deben tener candado por dentro.", options: ["Verdadero", "Falso"], correct: 0, explanation: "Las puertas de salida abren en sentido de la evacuación y no deben tener candado por dentro. Una puerta bloqueada vale una vida." },
      { id: "m09q10", type: "multiple", text: "Una ruta de salida obstruida con material almacenado es:", options: ["Aceptable si es temporal.", "Hallazgo crítico: el Escalo detiene la causa, exige despeje inmediato y documenta.", "Responsabilidad exclusiva del último que pasó.", "Solo problema si se acerca la entrega del proyecto."], correct: 1, explanation: "Una ruta de salida obstruida es hallazgo crítico: el Escalo detiene la causa, exige despeje inmediato y documenta en bitácora." },
      { id: "m09q11", type: "multiple", text: "¿Cuántos candados se requieren en un procedimiento LOTO cuando dos personas intervienen un mismo equipo?", options: ["Uno, compartido.", "Dos, uno por cada persona, con su tarjeta.", "Uno colectivo del contratista.", "Ninguno, basta con etiqueta."], correct: 1, explanation: "LOTO exige un candado por cada persona que interviene. Cada quien lo retira solo cuando termina su parte; nunca se comparten candados." },
      { id: "m09q12", type: "truefalse", text: "Un extintor Tipo K es específico para fuegos de aceites y grasas de cocina.", options: ["Verdadero", "Falso"], correct: 0, explanation: "NFPA 10 define la Clase K para fuegos de aceites y grasas vegetales o animales en cocinas comerciales. Otros agentes no extinguen este tipo." },
      { id: "m09q13", type: "multiple", text: "La distancia máxima de recorrido a un extintor Clase K en cocina industrial es:", options: ["5 m", "9 m (~30 pies)", "15 m", "23 m"], correct: 1, explanation: "NFPA 10 establece para Clase K (cocina) un máximo de 9 m (30 pies) de recorrido al extintor más cercano, dada la rapidez del fuego de aceites." },
      { id: "m09q14", type: "truefalse", text: "Las salidas de emergencia pueden cerrarse con candado durante la jornada si el contratista lo justifica por seguridad.", options: ["Verdadero", "Falso"], correct: 1, explanation: "Las salidas de emergencia jamás se cierran con candado durante la jornada. Hay alternativas: cerraduras antipánico o barras de pánico que abren al empujar." },
      { id: "m09q15", type: "multiple", text: "En un panel eléctrico provisional, la protección mínima exigible es:", options: ["Solo fusible.", "Interruptor termomagnético y conexión a tierra física verificable.", "Cinta aislante en conexiones expuestas.", "Ninguna si es temporal."], correct: 1, explanation: "Los paneles eléctricos provisionales exigen interruptor termomagnético, conexión a tierra física verificable y protección contra contactos directos." }
    ]
  },
  {
    id: "m10",
    number: "10",
    title: "Acceso, accidentes y normatividad — cadena de notificación",
    lede: "El control de acceso, el reporte de accidentes y la trazabilidad documental no son trámite: son lo que permite al cliente responder ante autoridad, aseguradora y comunidad. El Escalo verifica que el contratista lo opere, y notifica al cliente.",
    objectives: [
      "Verificar control de acceso del contratista al sitio (24/7 cuando aplica) y registros de personal, visitantes y vehículos.",
      "Conocer y aplicar el protocolo de reporte de accidentes: quién reporta, en qué orden, en qué plazo.",
      "Identificar marco normativo aplicable (NOM, OSHA, LEED v4 Safety First) y mantener trazabilidad documental para el cliente."
    ],
    content: `
      <section class="card">
        <h2>Control de acceso del sitio</h2>
        <p>El contratista general es responsable del perímetro y del control de acceso de la obra. El Escalo verifica que opere y deja registro de cualquier falla.</p>
        <div class="picto-grid">
          <div class="picto">
            <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect x="6" y="6" width="68" height="68" fill="#FFFFFF" stroke="#1D212F" stroke-width="2"/>
              <g fill="#DB4426">
                <rect x="20" y="30" width="40" height="35"/>
                <polygon points="20,30 40,18 60,30"/>
              </g>
              <rect x="34" y="42" width="12" height="20" fill="#FFFFFF"/>
            </svg>
            <div class="picto__title">Caseta de vigilancia</div>
            <div class="picto__body">Personal capacitado · operación 24/7.</div>
          </div>
          <div class="picto">
            <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect x="6" y="6" width="68" height="68" fill="#FFFFFF" stroke="#1D212F" stroke-width="2"/>
              <g fill="#DB4426">
                <rect x="22" y="20" width="8" height="44"/>
                <rect x="50" y="20" width="8" height="44"/>
                <rect x="30" y="38" width="20" height="6"/>
              </g>
            </svg>
            <div class="picto__title">Control de acceso</div>
            <div class="picto__body">Torniquete con lector biométrico o tarjeta.</div>
          </div>
          <div class="picto">
            <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect x="6" y="6" width="68" height="68" fill="#FFFFFF" stroke="#1D212F" stroke-width="2"/>
              <g fill="#DB4426">
                <rect x="20" y="36" width="34" height="18"/>
                <polygon points="54,38 64,32 64,58 54,52"/>
              </g>
              <circle cx="30" cy="45" r="3" fill="#FFFFFF"/>
            </svg>
            <div class="picto__title">CCTV operativo</div>
            <div class="picto__body">Cobertura de accesos y puntos críticos.</div>
          </div>
          <div class="picto">
            <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect x="6" y="6" width="68" height="68" fill="#FFFFFF" stroke="#1D212F" stroke-width="2"/>
              <rect x="22" y="22" width="36" height="40" rx="2" fill="#DB4426"/>
              <rect x="26" y="28" width="28" height="3" fill="#FFFFFF"/>
              <rect x="26" y="35" width="28" height="3" fill="#FFFFFF"/>
              <rect x="26" y="42" width="28" height="3" fill="#FFFFFF"/>
              <rect x="26" y="49" width="20" height="3" fill="#FFFFFF"/>
            </svg>
            <div class="picto__title">Registro vigente</div>
            <div class="picto__body">Personal con foto · visitantes · vehículos · resguardo &gt; 5 años.</div>
          </div>
          <div class="picto">
            <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect x="6" y="6" width="68" height="68" fill="#FFFFFF" stroke="#1D212F" stroke-width="2"/>
              <g fill="#DB4426">
                <polygon points="40,18 16,58 64,58"/>
              </g>
              <rect x="38" y="32" width="4" height="14" fill="#FFFFFF"/>
              <rect x="38" y="50" width="4" height="4" fill="#FFFFFF"/>
            </svg>
            <div class="picto__title">Señalética visible</div>
            <div class="picto__body">EPP obligatorio · velocidad máxima · ruta de visitantes.</div>
          </div>
          <div class="picto">
            <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect x="6" y="6" width="68" height="68" fill="#FFFFFF" stroke="#1D212F" stroke-width="2"/>
              <g fill="#DB4426">
                <rect x="18" y="44" width="44" height="14"/>
                <polygon points="18,44 26,32 54,32 62,44"/>
              </g>
              <circle cx="28" cy="58" r="4" fill="#1D212F"/>
              <circle cx="52" cy="58" r="4" fill="#1D212F"/>
            </svg>
            <div class="picto__title">Control vehicular</div>
            <div class="picto__body">Placas registradas · acceso autorizado.</div>
          </div>
        </div>
        <p>El Escalo verifica que existan: caseta con personal capacitado, control de acceso (torniquete, lector o registro), CCTV operativo en accesos y puntos críticos, registro vigente de personal y visitantes, y señalética visible. Cualquier ausencia es hallazgo documentable.</p>
      </section>

      <section class="card">
        <h2>Cadena de notificación de accidentes</h2>
        <p>Cuando ocurre un accidente, la cadena es estricta. El contratista reporta primero; el Escalo verifica que se haya reportado y notifica al cliente. El plazo formal para informar al IMSS un accidente de trabajo es de <strong>72 horas</strong>; el Escalo notifica al cliente en <strong>menos de 8 horas</strong>, sin esperar el cierre del expediente.</p>
        <div class="figure">
          <figcaption class="figure-caption">Flujo de notificación: contratista, Escalo, cliente, autoridad</figcaption>
          <svg viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diagrama de flujo del protocolo de reporte de accidentes">
            <rect x="0" y="0" width="760" height="280" fill="#F2F2F2"/>
            <g>
              <rect x="20" y="40" width="160" height="60" fill="#DB4426"/>
              <text x="100" y="65" font-family="Helvetica Neue, sans-serif" font-size="12" fill="#FFFFFF" text-anchor="middle" font-weight="700">1. ACCIDENTE</text>
              <text x="100" y="82" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#FFFFFF" text-anchor="middle">Atención inmediata</text>
            </g>
            <polygon points="180,70 210,70 210,65 220,70 210,75 210,70" fill="#1D212F"/>
            <line x1="180" y1="70" x2="210" y2="70" stroke="#1D212F" stroke-width="2"/>
            <g>
              <rect x="220" y="40" width="170" height="60" fill="#FFFFFF" stroke="#1D212F" stroke-width="2"/>
              <text x="305" y="62" font-family="Helvetica Neue, sans-serif" font-size="12" fill="#1D212F" text-anchor="middle" font-weight="700">2. CONTRATISTA</text>
              <text x="305" y="80" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#1D212F" text-anchor="middle">Reporta a residente</text>
              <text x="305" y="92" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#1D212F" text-anchor="middle">y a su corporativo</text>
            </g>
            <polygon points="390,70 420,70 420,65 430,70 420,75 420,70" fill="#1D212F"/>
            <line x1="390" y1="70" x2="420" y2="70" stroke="#1D212F" stroke-width="2"/>
            <g>
              <rect x="430" y="40" width="160" height="60" fill="#FFFFFF" stroke="#1D212F" stroke-width="2"/>
              <text x="510" y="62" font-family="Helvetica Neue, sans-serif" font-size="12" fill="#1D212F" text-anchor="middle" font-weight="700">3. ESCALO</text>
              <text x="510" y="80" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#1D212F" text-anchor="middle">Verifica reporte,</text>
              <text x="510" y="92" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#1D212F" text-anchor="middle">documenta y eleva</text>
            </g>
            <polygon points="590,70 620,70 620,65 630,70 620,75 620,70" fill="#1D212F"/>
            <line x1="590" y1="70" x2="620" y2="70" stroke="#1D212F" stroke-width="2"/>
            <g>
              <rect x="630" y="40" width="110" height="60" fill="#1D212F"/>
              <text x="685" y="65" font-family="Helvetica Neue, sans-serif" font-size="12" fill="#FFFFFF" text-anchor="middle" font-weight="700">4. CLIENTE</text>
              <text x="685" y="82" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#FFFFFF" text-anchor="middle">&lt; 8 horas</text>
            </g>

            <g>
              <line x1="305" y1="100" x2="305" y2="160" stroke="#737373" stroke-width="2" stroke-dasharray="6 4"/>
              <polygon points="305,160 300,150 310,150" fill="#737373"/>
              <rect x="200" y="160" width="210" height="50" fill="#FFFFFF" stroke="#737373" stroke-width="1"/>
              <text x="305" y="180" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#1D212F" text-anchor="middle" font-weight="700">Aviso IMSS</text>
              <text x="305" y="198" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#737373" text-anchor="middle">Formato ST-7 · 72 h máx · responsable: contratista</text>
            </g>
            <g>
              <line x1="510" y1="100" x2="510" y2="160" stroke="#737373" stroke-width="2" stroke-dasharray="6 4"/>
              <polygon points="510,160 505,150 515,150" fill="#737373"/>
              <rect x="430" y="160" width="220" height="50" fill="#FFFFFF" stroke="#737373" stroke-width="1"/>
              <text x="540" y="180" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#1D212F" text-anchor="middle" font-weight="700">Bitácora ESCALA</text>
              <text x="540" y="198" font-family="Helvetica Neue, sans-serif" font-size="10" fill="#737373" text-anchor="middle">Hora, lugar, lesionado, testigos, fotos, causa raíz</text>
            </g>

            <g>
              <rect x="20" y="230" width="720" height="40" fill="#FFFFFF" stroke="#DB4426" stroke-width="2"/>
              <text x="380" y="246" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#1D212F" text-anchor="middle" font-weight="700">Regla del Escalo:</text>
              <text x="380" y="262" font-family="Helvetica Neue, sans-serif" font-size="11" fill="#1D212F" text-anchor="middle">primero atención médica · luego asegurar la escena · luego documentar · cero modificación del lugar antes de la verificación</text>
            </g>
          </svg>
        </div>
        <p>El Escalo no sustituye al contratista en el aviso al IMSS, pero verifica que el contratista lo presente y conserva copia. Si el contratista omite el reporte, el Escalo lo escala al cliente y deja constancia. Para un fatal o de alto impacto, la notificación al cliente es inmediata por la vía más rápida disponible, no se espera la siguiente visita.</p>
      </section>

      <section class="card">
        <h2>Marco normativo de referencia</h2>
        <p>El Escalo no es perito normativo, pero debe reconocer el marco aplicable para exigirlo al contratista y orientar al cliente. Estos son los principales:</p>
        <div class="grid grid-3">
          <div class="card-inset">
            <h3>Mexicano</h3>
            <p>Reglamento Federal de Seguridad y Salud en el Trabajo (STPS). Normas Oficiales Mexicanas serie NOM-STPS aplicables: 001 (edificios), 002 (incendios), 004 (maquinaria), 009 (altura), 017 (EPP), 018 (HazCom-SGA), 019 (CMSH), 020 (recipientes), 026 (colores y señales), 029 (mantenimiento eléctrico), 030 (servicios preventivos), 031 (construcción), entre otras. Ley del Seguro Social, art. 51 (aviso ST-7 al IMSS).</p>
          </div>
          <div class="card-inset">
            <h3>Internacional</h3>
            <p>OSHA 29 CFR 1926 (construcción) y 1910 (industria), referencia frecuente en proyectos con cliente extranjero. ANSI/ASSP A10 (construcción) y Z87.1 (protección ocular). NFPA 70E (eléctrico), NFPA 10 (extintores). ISO 45001 (sistemas de gestión SST), aplicable cuando el contratista o el cliente lo certifican.</p>
          </div>
          <div class="card-inset">
            <h3>LEED v4 — Safety First</h3>
            <p>La certificación LEED v4 incluye prerrequisitos de seguridad durante construcción (Safety First Pilot Credits). Cuando el proyecto persigue LEED, el Escalo verifica además: plan de seguridad escrito por el contratista, capacitación documentada por contratista, indicadores TRIR/LTIR mensuales, registro fotográfico de actos y condiciones, y socialización con el cliente.</p>
          </div>
        </div>
      </section>

      <section class="card">
        <h2>Trazabilidad documental — entregables del Escalo</h2>
        <p>Al cierre del proyecto, el Escalo debe poder entregar al cliente, en carpeta única:</p>
        <ul>
          <li>Constancia de constitución de CMSH del contratista y minutas de juntas durante la obra.</li>
          <li>Programa de Prevención de Accidentes del contratista, con sus actualizaciones fechadas.</li>
          <li>Matriz de capacitación: trabajadores, temas, fechas, instructor, vigencias.</li>
          <li>Permisos de trabajo de alto riesgo: altura, caliente, espacios confinados, energizados, izajes.</li>
          <li>Bitácora ESCALA del proyecto, con todos los hallazgos de seguridad, evidencia fotográfica y cierre.</li>
          <li>Reportes de incidentes y cuasi-accidentes, con causa raíz y acciones correctivas.</li>
          <li>Avisos ST-7 al IMSS (cuando aplique) y comprobantes de atención médica.</li>
          <li>Inventario y bitácoras de equipos de emergencia (extintores, regaderas, lavaojos, botiquines).</li>
        </ul>
        <p>Esta carpeta es la herramienta que el cliente usa frente a autoridad, aseguradora y comunidad. El Escalo es quien la conforma día con día, no al final.</p>
      </section>
    `,
    caso: {
      title: "Caída en el <em>segundo turno</em>",
      scenario: "A las 23:40 del jueves, en un proyecto industrial automotriz en Apodaca operando con doble turno, un trabajador del contratista cae desde 3.20 m al perder el equilibrio en una plataforma de andamio. Es trasladado por el contratista a hospital con fractura de tobillo. El viernes a las 8:00, el Escalo residente llega y un supervisor del contratista le menciona el evento 'de pasada' y comenta que 'no fue grave, ya está atendido, no hace falta movilizar al cliente'.",
      question: "¿Cuál es la actuación correcta del Escalo?",
      options: [
        "Aceptar el criterio del supervisor del contratista y no notificar al cliente, ya que la atención ya ocurrió.",
        "Esperar al siguiente reporte semanal para incluir el accidente como un párrafo más.",
        "Asegurar la escena (si aún es relevante), exigir al contratista el reporte formal con hora, lugar, causa raíz, testigos y evidencia; verificar trámite del aviso ST-7 al IMSS dentro de 72 horas; notificar al cliente el mismo viernes en menos de 8 horas desde su conocimiento; documentar en bitácora ESCALA y dar seguimiento a acciones correctivas.",
        "Cubrir el incidente para evitar fricción con el contratista, dado que ya fue atendido médicamente."
      ],
      correct: 2,
      feedback: {
        correct: "<strong>Correcto.</strong> Un accidente con lesión que requiere atención médica externa es un evento reportable, sin excepción. El Escalo no decide si avisa al cliente: avisa. Verifica que el contratista haya hecho lo que le corresponde (atención, escena, aviso al IMSS) y arma su propio expediente en la bitácora ESCALA. La regla operativa es: cliente notificado en menos de 8 horas desde que el Escalo se entera, aunque el evento haya ocurrido la noche previa.",
        incorrect: "<strong>Revisemos.</strong> Cualquier accidente con lesión que requiera atención médica es reportable al cliente sin esperar al ciclo semanal. El Escalo no juzga gravedad para decidir si notifica; notifica y deja que el cliente tome decisiones con información completa. La cadena es: atención médica → escena → reporte del contratista → aviso ST-7 al IMSS dentro de 72 horas (responsabilidad del contratista) → notificación al cliente en menos de 8 horas (responsabilidad del Escalo) → bitácora ESCALA y seguimiento de causa raíz."
      }
    },
    mastery: 70,
    questions: [
      { id: "m10q1", type: "multiple", text: "¿Quién es responsable directo del control de acceso al sitio?", options: ["ESCALA, como administrador del proyecto.", "El cliente final.", "El contratista general que ejecuta la obra.", "La autoridad municipal."], correct: 2, explanation: "El control de acceso al sitio es responsabilidad directa del contratista general. El Escalo verifica que opere correctamente." },
      { id: "m10q2", type: "truefalse", text: "El Escalo debe verificar que el contratista mantenga registro de visitantes con entrada y salida.", options: ["Verdadero", "Falso"], correct: 0, explanation: "El registro de visitantes con entrada y salida es obligatorio. Sin registro no hay trazabilidad ante autoridad o aseguradora." },
      { id: "m10q3", type: "multiple", text: "El plazo formal para que el contratista presente el aviso ST-7 al IMSS por un accidente de trabajo es:", options: ["8 horas", "24 horas", "72 horas", "30 días"], correct: 2, explanation: "El aviso ST-7 al IMSS por accidente de trabajo debe presentarlo el contratista en un plazo máximo de 72 horas." },
      { id: "m10q4", type: "multiple", text: "El plazo en que el Escalo debe notificar al cliente un accidente con lesión es:", options: ["Menos de 8 horas desde que el Escalo se entera.", "En el siguiente reporte semanal.", "Solo si el accidente es fatal.", "Cuando lo solicite el cliente."], correct: 0, explanation: "El Escalo notifica al cliente cualquier accidente con lesión en menos de 8 horas desde que se entera, no en el ciclo semanal." },
      { id: "m10q5", type: "truefalse", text: "Si el accidente ya fue atendido médicamente, el Escalo puede omitir la notificación al cliente para no preocuparlo.", options: ["Verdadero", "Falso"], correct: 1, explanation: "Un accidente con atención médica siempre se reporta al cliente. El Escalo no juzga gravedad para decidir si notifica." },
      { id: "m10q6", type: "multiple", text: "Si el contratista omite presentar el aviso ST-7 al IMSS, el Escalo debe:", options: ["Presentarlo él mismo en nombre del contratista.", "Documentarlo, exigir al contratista la regularización y notificar al cliente.", "Esperar a la auditoría anual.", "Ignorarlo si el accidente fue leve."], correct: 1, explanation: "Si el contratista omite el aviso ST-7, el Escalo lo documenta, exige regularización y escala al cliente. Nunca lo presenta él mismo." },
      { id: "m10q7", type: "multiple", text: "¿Cuál de los siguientes documentos debe estar en la carpeta de entrega al cliente al cierre del proyecto?", options: ["Solo facturas del contratista.", "Solo el contrato firmado.", "CMSH, PPA, matriz de capacitación, permisos de alto riesgo, bitácora ESCALA, reportes de incidentes y avisos ST-7.", "Solo planos as-built."], correct: 2, explanation: "La carpeta de cierre incluye CMSH, PPA, capacitación, permisos de alto riesgo, bitácora ESCALA, reportes de incidentes y avisos ST-7." },
      { id: "m10q8", type: "truefalse", text: "Cuando el proyecto persigue certificación LEED v4, los indicadores TRIR/LTIR del contratista deben reportarse mensualmente.", options: ["Verdadero", "Falso"], correct: 0, explanation: "En proyectos LEED v4 Safety First los indicadores TRIR y LTIR del contratista se reportan mensualmente con evidencia documental." },
      { id: "m10q9", type: "multiple", text: "Ante un accidente grave o fatal, la notificación al cliente debe hacerse:", options: ["En el siguiente correo de seguimiento.", "Inmediatamente, por la vía más rápida disponible.", "Al cierre del turno.", "Solo si lo solicita el contratista."], correct: 1, explanation: "Un accidente grave o fatal se notifica de inmediato por la vía más rápida disponible; no espera correo ni reporte programado." },
      { id: "m10q10", type: "truefalse", text: "La bitácora ESCALA del proyecto debe conformarse día con día, no al cierre de la obra.", options: ["Verdadero", "Falso"], correct: 0, explanation: "La bitácora ESCALA se construye día con día. Reconstruirla al cierre del proyecto invalida su valor como evidencia legal." },
      { id: "m10q11", type: "multiple", text: "El aviso ST-7 al IMSS por accidente de trabajo es responsabilidad de:", options: ["ESCALA como gerente del proyecto.", "El contratista que emplea al trabajador accidentado.", "El cliente final.", "El Escalo residente."], correct: 1, explanation: "El aviso ST-7 al IMSS lo presenta el patrón del trabajador accidentado, es decir, el contratista. El Escalo verifica y escala si no se presenta." },
      { id: "m10q12", type: "truefalse", text: "El indicador TRIR mide la tasa total de incidentes registrables por cada 200,000 horas-hombre trabajadas.", options: ["Verdadero", "Falso"], correct: 0, explanation: "TRIR (Total Recordable Incident Rate) se calcula como (incidentes registrables × 200,000) / horas-hombre trabajadas. Es el estándar internacional." },
      { id: "m10q13", type: "multiple", text: "Si un contratista subcontrata a otra empresa, la responsabilidad del aviso ST-7 ante el IMSS recae en:", options: ["ESCALA.", "El contratista general.", "El subcontratista que emplea directamente al trabajador.", "El cliente."], correct: 2, explanation: "El aviso ST-7 lo presenta el patrón directo del trabajador accidentado, que es el subcontratista que lo emplea, no el contratista general." },
      { id: "m10q14", type: "truefalse", text: "El cliente puede ser sancionado por accidente del contratista si la autoridad determina solidaridad patronal.", options: ["Verdadero", "Falso"], correct: 0, explanation: "Por solidaridad patronal, el cliente puede ser sancionado si la autoridad determina corresponsabilidad. Por eso la trazabilidad documental ESCALA es crítica." },
      { id: "m10q15", type: "multiple", text: "¿Cuál es el documento que el Escalo entrega al cliente al cierre de cada proyecto como evidencia de gestión de seguridad?", options: ["Solo el contrato firmado.", "Carpeta integral SST con CMSH, PPA, capacitaciones, permisos, bitácoras, reportes y avisos ST-7.", "Solo facturas del contratista.", "Solo planos as-built."], correct: 1, explanation: "La carpeta integral SST es el producto final del rol Escalo en materia de seguridad: evidencia ante autoridad, aseguradora y comunidad." }
    ]
  }
];
