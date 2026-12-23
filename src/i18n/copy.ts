export type Locale = "es" | "en" | "gl";

export type Copy = {
  socialImage: {
    location: string;
  };
  mentors: {
    label: string;
    meta: string;
    title: string;
    intro: string;
    cta: string;
    context: string;
    roleTitle: string;
    roleBody: string;
    roleNote: string;
    photoAlt: string;
    tasks: [string, string][];
    whyTitle: string;
    reasons: [string, string][];
    faqTitle: string;
    faq: [string, string][];
    contactTitle: string;
    contactBody: string;
    contact: string;
  };
  brand: {
    whoTitle: string;
    whoIntro: string;
    whoBody: string;
    title: string;
    intro: string;
    download: string;
    logos: string;
    formats: string;
    shapes: [string, string][];
    colorVariants: [string, string][];
    backgrounds: [string, string][];
    logoColor: string;
    previewBackground: string;
    shapeDescriptions: [string, string][];
    get: string;
    usage: string;
    rules: [string, string][];
    colors: string;
    colorIntro: string;
    mixTitle: string;
    mixBody: string;
    mixCss: string;
    recipes: [string, string][];
    alternativeTitle: string;
    alternativeIntro: string;
    alternatives: [string, string][];
    colorNames: string[];
    type: string;
    fonts: [string, string][];
    voice: string;
    voiceBody: string;
    access: string;
    accessBody: string;
  };

  legalContents: string;
  homeDescription: string;
  primaryPhotoAlt: string;
  organizationIntro: string;
  organizationFaq: [string, string][];
  errorTitle: string;
  errorDescription: string;
  mlhBadgeAlt: string;
  ogImageAlt: string;
  nav: string[];
  edition: string;
  gullLabel: string;
  title: string;
  eventDates: string;
  signup: string;
  login: string;
  signupShort: string;
  sponsor: string;
  marquee: string;
  // Seagull alert dialog shown once per session on the home page.
  seagullAlert: {
    eyebrow: string;
    title: string;
    body: string;
    cta: string;
    dismiss: string;
    imageAlt: string;
  };
  aboutLabel: string;
  aboutTitle: string;
  // Split around the GPUL link, which the component renders.
  aboutBody: [string, string];
  aboutDetail: string;
  statsTitle: string;
  stats: [string, string][];
  experienceTitle: string;
  aftermovie: string;
  videoCta: string;
  videoPlay: string;
  videoSound: string;
  videoPause: string;
  // `{count}` is the number of projects submitted to Devpost.
  projectsEyebrow: string;
  projectsTitle: string;
  projectsIntro: string;
  projectsList: string;
  projectsTeam: string;
  projectsCode: string;
  projectsAll: string;
  stepsTitle: string;
  steps: [string, string, string][];
  sponsorsTitle: string;
  sponsorCta: string;
  sponsorWindow: string;
  sponsorVisit: string;
  sponsorExtras: string;
  sponsorCollaborators: string;
  sponsorTiers: [string, string][];
  sponsorPackageSummaries: [string, string][];
  sponsorPackageHighlights: [
    string,
    (
      | [string, string]
      | [string, string, string]
      | [string, string, string, string]
    ),
  ][];
  sponsorCopyEmail: string;
  sponsorEmailCopied: string;
  sponsorWriteEmail: string;
  sponsorDetails: string;
  sponsorDetailsSummary: string;
  sponsorDetailsCaption: string;
  sponsorContactTitle: string;
  sponsorContactBody: string;
  faqTitle: string;
  faq: [string, string][];
  galleryTitle: string;
  galleryPrevious: string;
  galleryNext: string;
  galleryPause: string;
  galleryPlay: string;
  galleryPhotos: [string, string][];
  emiliaEasterEgg: {
    trigger: string;
    title: string;
    dismiss: string;
  };
  previousEditions: string;
  footer: string;
  developedBy: string;
  manifestoCta: string;
  backToTop: string;
  terms: string;
  privacy: string;
  conduct: string;
  backHome: string;
  backHomeShort: string;
};

export const copy: Record<Locale, Copy> = {
  es: {
    socialImage: { location: "A Coruña · Galicia" },
    mentors: {
      label: "Mentores",
      meta: "Ayuda a los equipos de HackUDC 2027 como mentor o mentora, del 26 al 28 de febrero en A Coruña. Horario flexible y comidas incluidas.",
      title: "Ayuda a 500 hackers a sacar adelante su proyecto.",
      intro:
        "Buscamos mentores y mentoras que echen una mano a los equipos cuando se atasquen. El horario es flexible: tú nos dices cuándo puedes venir.",
      cta: "Inscribirme como mentor",
      context: "26–28 de febrero de 2027 · Facultad de Informática · A Coruña",
      roleTitle: "Resuelves dudas y ayudas a priorizar.",
      roleBody:
        "El proyecto lo hace el equipo. Tú le ayudas a entender qué falla y a decidir por dónde seguir.",
      roleNote:
        "No hace falta que sepas de todo. Nos sirve que controles un tema, ya sea desarrollo, diseño, datos, hardware o producto.",
      photoAlt: "Participantes de HackUDC conversando durante el evento",
      tasks: [
        [
          "Buscáis el fallo juntos",
          "Puede estar en el código, en una API o en una herramienta. Explicas cómo se arregla para que el equipo pueda seguir por su cuenta.",
        ],
        [
          "Recortáis la idea para que dé tiempo",
          "En 36 horas no cabe todo. Ayudas a elegir qué se construye primero y qué se queda fuera.",
        ],
        [
          "Preparáis la presentación",
          "Escuchas cómo cuentan el proyecto y les dices qué no se entiende.",
        ],
      ],
      whyTitle: "La comida y la camiseta corren de nuestra cuenta.",
      reasons: [
        [
          "Todas las comidas del evento",
          "Comes con los participantes, el resto de mentores y la organización.",
        ],
        [
          "Camiseta y kit de bienvenida",
          "La camiseta es la de la edición de 2027.",
        ],
        [
          "Unas 600 personas en la facultad",
          "Además de los equipos, vas a conocer a otros mentores, a patrocinadores y a la organización.",
        ],
      ],
      faqTitle: "Dudas sobre horario e inscripción",
      faq: [
        [
          "¿Cuánto tiempo tengo que dedicar?",
          "El que puedas. Nos dices en qué ratos vienes y lo organizamos contigo.",
        ],
        [
          "¿Está pagado?",
          "No, la colaboración es voluntaria. Nosotros ponemos todas las comidas, la camiseta y el kit de bienvenida.",
        ],
        [
          "¿Cómo me apunto?",
          "Crea una cuenta en hackOS, o entra con la tuya, y rellena la solicitud de mentores.",
        ],
      ],
      contactTitle: "Apúntate como mentor o mentora",
      contactBody: "Cuéntanos de qué sabes y cuándo puedes venir.",
      contact: "Tengo una duda",
    },
    brand: {
      logoColor: "Color del logo",
      previewBackground: "Fondo de la vista previa",
      shapeDescriptions: [
        ["horizontal", "La versión de uso general."],
        [
          "compact",
          "Úsalo cuando ajustar el nombre en horizontal al espacio disponible haga que el texto quede demasiado pequeño.",
        ],
        [
          "vertical",
          "Para superficies estrechas, como botellas u otros artículos de merchandising. Si cabe, utiliza el horizontal compacto.",
        ],
      ],
      backgrounds: [
        ["blue", "Fondo azul claro"],
        ["cream", "Fondo blanco"],
        ["ink", "Fondo azul marino"],
        ["black", "Fondo negro"],
      ],
      shapes: [
        ["horizontal", "Horizontal"],
        ["compact", "Horizontal compacto"],
        ["vertical", "Vertical"],
      ],
      colorVariants: [
        ["navy", "Azul marino · Opción habitual. Sobre blanco o azul claro."],
        ["cream", "Crema · Sobre azul marino o negro."],
        [
          "blue",
          "Azul cielo · Sobre azul marino. En otros fondos oscuros, comprueba que se lea bien.",
        ],
        [
          "red",
          "Rojo · Preferiblemente sobre blanco. También sobre azul claro.",
        ],
        [
          "black",
          "Negro · Sobre blanco. Solo si el azul marino desentona, por ejemplo junto a otras marcas negras.",
        ],
      ],
      title: "Guía de marca",
      intro: "Logos y pautas de uso para publicar sobre HackUDC 2027.",
      download: "Descargar todos los logos",
      logos: "Logotipos",
      formats:
        "SVG para impresión y diseño; PNG para presentaciones y redes. Descarga el logo sin fondo. Los círculos cambian solo el fondo de la vista previa.",
      get: "Descargar",
      usage: "Uso del logotipo",
      rules: [
        ["Deja margen", "Separa el logo de textos, bordes y otras marcas."],
        [
          "No modifiques el logo",
          "Mantén las proporciones y usa los colores de estos archivos. No lo recortes, gires ni añadas sombras.",
        ],
        [
          "Comprueba el fondo",
          "Usa las combinaciones indicadas. Si lo colocas sobre una fotografía, busca una zona uniforme donde se lea completo.",
        ],
      ],
      colors: "Colores",
      colorIntro:
        "Usa azul marino para texto. Blanco y azul cielo pueden usarse como fondos, pero evita abusar del azul cielo. El rojo sirve para destacar y el amarillo para pequeños detalles. Reserva el negro para los casos en que el azul marino no encaje.",
      colorNames: [
        "Azul marino",
        "Crema",
        "Azul cielo",
        "Rojo",
        "Amarillo",
        "Negro",
      ],
      type: "Tipografía",
      fonts: [
        ["Arvo", "Para títulos. No la uses en párrafos ni textos pequeños."],
        ["Inter", "Para párrafos, botones y etiquetas."],
      ],
      voice: "Cómo escribir sobre HackUDC",
      voiceBody:
        "Escribe HackUDC, con esta capitalización. Explica qué puede hacer la gente y cómo participar. «Forma un equipo de hasta cuatro personas» dice más que «vive una experiencia única».",
      access: "Una marca para todo el mundo",
      accessBody:
        "HackUDC es un evento para todo el mundo. Su marca también debe serlo. Usa texto que se lea bien, con suficiente contraste y sin depender solo del color. Revisa el diseño en móvil y añade texto alternativo a las imágenes informativas. En medios digitales, permite navegar con teclado y respeta las preferencias de movimiento reducido.",
      whoTitle: "Quiénes somos",
      whoIntro:
        "HackUDC es un hackathon organizado por la comunidad de GPUL y hecho posible gracias a sus patrocinadores. Se celebra en los espacios cedidos por la Facultad de Informática de la Universidade da Coruña. Después de participar en hackathones fuera y ver lo que otras personas construían, sentimos que Galicia necesitaba un lugar así. Aquí hay mucho talento esperando una oportunidad para mostrar lo que puede hacer.",
      whoBody:
        "Queremos que HackUDC ayude a aprender, construir los primeros proyectos y abrirse camino profesionalmente. GPUL es una asociación de software libre, y creemos que se avanza mejor en comunidad. Por eso los proyectos se publican como software libre: para compartir lo aprendido y que otras personas puedan continuar el trabajo. Lo que empieza aquí puede llevar a una comunidad, un primer trabajo o algo propio, desde Galicia.",
      alternativeTitle: "Variaciones de color",
      alternativeIntro:
        "Los tonos más claros pueden usarse como fondos; las variaciones de navy y rojo, en interfaces. Mantén los colores originales en los logos.",
      alternatives: [
        ["Azul cielo · 35%", "Para controles y zonas seleccionadas."],
        ["Azul cielo · 15%", "Para fondos secundarios."],
        ["Azul cielo · 12%", "Para fondos de página."],
        ["Navy · 72%", "Para texto secundario sobre fondos claros."],
        [
          "Navy · 65% + azul cielo",
          "Para iconos y textos informativos sobre fondos claros.",
        ],
        ["Rojo · 45%", "Para avisos y acciones sobre fondos oscuros."],
      ],
      mixTitle: "Cómo mezclarlos",
      mixBody:
        "Mezcla los dos colores en las proporciones indicadas o usa el HEX con opacidad al 100%. Ajusta la proporción para otros tonos y comprueba el contraste. Mantén los colores de los logos.",
      mixCss: "Ejemplo CSS",
      recipes: [
        ["Azul cielo", "35% azul cielo + 65% crema"],
        ["Azul cielo", "15% azul cielo + 85% crema"],
        ["Azul cielo", "12% azul cielo + 88% crema"],
        ["Navy", "72% navy + 28% crema"],
        ["Navy + azul cielo", "65% navy + 35% azul cielo"],
        ["Rojo", "45% rojo + 55% crema"],
      ],
    },
    legalContents: "En esta página",
    homeDescription:
      "HackUDC: hackathon de software libre de 36 horas en A Coruña, organizado por GPUL y hecho posible gracias a sus patrocinadores. Del 26 al 28 de febrero de 2027. Inscripciones y lista de espera cerradas.",
    primaryPhotoAlt:
      "Foto de grupo de participantes y organización de HackUDC 2026 en el auditorio de la FIC.",
    organizationIntro:
      "HackUDC lo organiza el voluntariado de GPUL (Grupo de Programadores e Usuarios de Linux), una asociación de estudiantes de software libre fundada en 1998 para acercar el software, el hardware y la cultura libre a tantas personas como sea posible. En cada edición, quienes deciden asumir la organización se encargan de planificar el evento y de su logística. Venimos de GPUL y tenemos distintas trayectorias técnicas y niveles de experiencia: algunas personas somos estudiantes y otras no.",
    organizationFaq: [
      [
        "¿Quién hace posible HackUDC?",
        "HackUDC lo organiza el voluntariado de GPUL, una asociación de estudiantes sin ánimo de lucro. El evento se financia con el apoyo de patrocinadores y colaboradores: sin ellos no sería posible y, gracias a ellos, la participación sigue siendo gratuita edición tras edición. A cambio, HackUDC mantiene su independencia y no se organiza en torno a los intereses de ninguna empresa, como explicamos en nuestro [manifiesto]({manifestoUrl}). Gracias también a la Facultad de Informática da Universidade da Coruña por cedernos los espacios.",
      ],
    ],
    errorTitle: "Página no encontrada",
    errorDescription:
      "Esta página no existe o ha cambiado de dirección. Puedes volver al inicio para seguir explorando HackUDC.",
    mlhBadgeAlt: "Major League Hacking: temporada de hackathones 2027",
    ogImageAlt:
      "HackUDC 2027 en A Coruña, Galicia. Fachada acristalada con Emilia, un langostino y un cangrejo con GPUL en su portátil; distintivo oficial de MLH 2027.",
    nav: ["HackUDC", "Participa", "Patrocinadores", "Dudas"],
    edition: "5ª EDICIÓN",
    gullLabel: "Lanzar confeti",
    title: "Hackea el futuro desde Galicia.",
    eventDates: "26–28 de febrero de 2027",
    signup: "Lista de espera cerrada",
    login: "Entrar en hackOS",
    signupShort: "Lista de espera cerrada",
    sponsor: "Patrocinar",
    marquee:
      "FULL HOUSE · HABÉIS LLENADO LA CASA <3 · GRACIAS POR VENIR A SOÑAR CON NOSOTROS · NOS VEMOS EN EL PRIMER COMMIT · HACKUDC27 · ",
    seagullAlert: {
      eyebrow: "Emilia V16",
      title: "Quedan pocas plazas.",
      body: "La baliza está encendida. Si quieres estar del 26 al 28 de febrero, asegura tu plaza ya. Recuerda ponerle mimo a la inscripción ;)",
      cta: "Inscríbete ya",
      dismiss: "Arriesgarse",
      imageAlt: "Gaviota con una baliza naranja encendida en la cabeza",
    },
    aboutLabel: "HACK + MARATÓN",
    aboutTitle: "¿Qué es HackUDC?",
    aboutBody: [
      "HackUDC es un hackathon de código abierto organizado por ",
      ". Construye un proyecto en 36 horas a partir de un reto patrocinado o crea algo original con un equipo de hasta cuatro hackers.",
    ],
    aboutDetail:
      "No hace falta sentirse preparado: ven a aprender, probar, conocer gente y compartir algo que pueda seguir creciendo después del evento.",
    statsTitle: "HackUDC en cifras",
    stats: [
      ["500", "participantes"],
      ["36h", "de hacking"],
      // Restore once the prize pool is confirmed.
      // ["X€", "en premios"],
      ["100%", "open source"],
    ],
    experienceTitle: "Así se vivió HackUDC 2026.",
    aftermovie: "Aftermovie 2026",
    videoCta: "Ver en YouTube",
    videoPlay: "Reproducir el aftermovie",
    videoSound: "Sonido",
    videoPause: "Pausar",
    projectsEyebrow: "Proyectos 2026",
    projectsTitle: "{count} proyectos en 36 horas.",
    projectsIntro: "Aquí tienes los premiados. El resto está en Devpost.",
    projectsList: "Proyectos premiados en HackUDC 2026",
    projectsTeam: "Equipo",
    projectsCode: "Código",
    projectsAll: "Ver todos en Devpost",
    stepsTitle: "Del equipo a la demo en cuatro pasos.",
    steps: [
      [
        "01",
        "Forma equipo",
        "Hasta cuatro personas. Ven con tu equipo o únete a uno en el evento.",
      ],
      [
        "02",
        "Elige un reto",
        "Inspírate en los retos de patrocinadores y organización para crear algo original.",
      ],
      [
        "03",
        "Programa",
        "36 horas para darle vida, con tu lenguaje de siempre o probando algo nuevo.",
      ],
      [
        "04",
        "Presenta",
        "Documentación, una buena demo y código abierto. Los premios se anuncian en la clausura.",
      ],
    ],
    sponsorsTitle: "Gracias a quienes hacen posible HackUDC.",
    sponsorCta: "¿Te interesa patrocinarnos?",
    sponsorWindow: "Jugar con la ventana",
    sponsorVisit: "Visitar la web de",
    sponsorExtras: "Más patrocinadores",
    sponsorCollaborators: "Colaboradores",
    sponsorTiers: [
      ["root", "</root>"],
      ["admin", "</admin>"],
      ["user", "</user>"],
    ],
    sponsorPackageSummaries: [
      ["</root>", "Tu logo va junto al de HackUDC siempre que sea posible."],
      [
        "</admin>",
        "Incluye acceso a los CV de quienes den permiso y logo en la señalética.",
      ],
      ["</user>", "Incluye mención en redes y tu merchandising en las bolsas."],
      ["</collab>", "Aportas productos o servicios en lugar de dinero."],
    ],
    sponsorPackageHighlights: [
      [
        "</root>",
        [
          "Unas 6 entradas",
          "Stand grande",
          "2 charlas o talleres de 1 h",
          "Más de un reto",
        ],
      ],
      [
        "</admin>",
        [
          "Unas 4 entradas",
          "Stand mediano",
          "Charla o taller de 1 h",
          "Un reto",
        ],
      ],
      [
        "</user>",
        [
          "Unas 2 entradas",
          "Logo mediano en la web",
          "Charla o taller de 30 min",
        ],
      ],
      ["</collab>", ["Logo pequeño en la web", "Mención en redes"]],
    ],
    sponsorCopyEmail: "Copiar hackudc@gpul.org",
    sponsorEmailCopied: "Correo copiado",
    sponsorWriteEmail: "Escribir a hackudc@gpul.org",
    sponsorDetails: "Comparar los cuatro paquetes",
    sponsorDetailsSummary:
      "Tabla con entradas, stands, retos, logos y charlas.",
    sponsorDetailsCaption:
      "Prestaciones incluidas en cada paquete de patrocinio",
    sponsorContactTitle: "Escríbenos para patrocinar",
    sponsorContactBody:
      "Si no te encaja ninguno de los paquetes, preparamos una colaboración a medida.",
    faqTitle: "Sabemos que tienes dudas.",
    faq: [
      [
        "¿Cuándo se celebra HackUDC?",
        "HackUDC 2027 se celebra del 26 al 28 de febrero de 2027.",
      ],
      [
        "¿Dónde se celebra y dónde puedo descansar?",
        "El evento tendrá lugar en la Facultad de Informática (FIC) de la Universidade da Coruña (UDC), en el campus de Elviña, en A Coruña. Si lo necesitas, habrá zonas de descanso en las aulas para echar una siesta rápida.",
      ],
      [
        "¿Qué incluye HackUDC?",
        "HackUDC es completamente gratuito. Tendrás WiFi y espacios de trabajo, además de desayunos, comidas, cenas y tentempiés durante todo el evento. No olvides indicar cualquier restricción alimentaria al registrarte.",
      ],
      [
        "¿Qué puedo crear y qué tengo que llevar?",
        "Puedes crear cualquier proyecto relacionado con la tecnología, siempre que lo publiques bajo una licencia libre. Trae un documento oficial válido, tu portátil y cargador, ropa cómoda y cualquier hardware que quieras usar.",
      ],
      [
        "¿Puedo apuntarme todavía?",
        "Las inscripciones y la lista de espera están cerradas.",
      ],
      [
        "¿Quién puede participar?",
        "Pueden participar estudiantes y personas recién graduadas, hasta un año después de graduarse, de universidades, formación profesional, bachillerato u otros itinerarios educativos. No necesitas experiencia programando: también puedes aportar desde diseño, pruebas o gestión de proyectos.",
      ],
      [
        "¿Cómo funcionan los equipos?",
        "No necesitas venir con equipo: organizaremos una actividad para que conozcas a otras personas y forméis uno. Los equipos pueden tener hasta cuatro personas y pueden cambiar durante el evento.",
      ],
      [
        "¿Puedo participar como mentor o mentora?",
        "Comparte tu experiencia y ayuda a los equipos a avanzar. Consulta el rol y cómo inscribirte en la [página de mentores]({mentorsUrl}).",
      ],
      [
        "Sobre los créditos ECTS",
        "Controlaremos la asistencia durante el evento. Después, cualquier participante que haya presentado un proyecto ante GPUL y haya cumplido el tiempo mínimo dentro de la facultad podrá descargar su certificado de participación con las horas de asistencia acreditadas, sin ellas, o con la relación de actividades en las que ha participado. Cada participante elige el documento que más le ayude a conseguir el reconocimiento, que determina cada universidad.\n\nSi eres estudiante de grado de la **UDC**, con la [normativa vigente]({creditsPolicyUrl}) puedes obtener hasta 1,5 créditos ECTS por esta edición, con un máximo acumulable de 3 ECTS: según el criterio comunicado a la organización por la Vicerrectoría, las distintas ediciones se consideran una misma actividad. Facilitaremos a la Vicerrectoría competente en materia de estudiantes la relación de participantes de la UDC y su asistencia; la incorporación de los créditos a tu expediente se tramita después en tu centro, conforme al procedimiento de la UDC.\n\nSi cursas el grado en Ingeniería Informática o en Inteligencia Artificial en la **USC**, la participación puede reconocerse hasta con 2 ECTS a través del [Aula Profesional]({uscAulaProfesionalUrl}). Si estudias en otra universidad, sus criterios pueden permitir un reconocimiento distinto de créditos u otros beneficios: presenta allí tu certificado.",
      ],
      [
        "¿Y si tengo otras preguntas?",
        "Puedes contactarnos a través de las [redes sociales](#footer) o escribirnos a [hackudc@gpul.org](mailto:hackudc@gpul.org).",
      ],
    ],
    galleryTitle: "Esto también es HackUDC.",
    galleryPrevious: "Foto anterior",
    galleryNext: "Foto siguiente",
    galleryPause: "Pausar galería",
    galleryPlay: "Reproducir galería",
    galleryPhotos: [
      [
        "conversations.webp",
        "Un grupo de participantes conversa de pie en un pasillo, con acreditaciones de HackUDC.",
      ],
      [
        "team-coding.webp",
        "Un equipo programa con sus portátiles alrededor de una mesa en un aula, con acreditaciones de HackUDC y pegatinas en los equipos.",
      ],
      [
        "virtual-reality.webp",
        "Un participante prueba un visor de realidad virtual con un mando en cada mano, junto a otras personas con visores.",
      ],
      [
        "stairs.webp",
        "Varios participantes se sientan en los peldaños de una escalera y consultan portátiles y teléfonos.",
      ],
      [
        "food-break.webp",
        "Un participante se sirve salsa de un dispensador para acompañar su comida en un puesto al aire libre.",
      ],
      [
        "outdoor-break.webp",
        "Participantes comparten una pausa alrededor de mesas rojas al aire libre durante la noche.",
      ],
      [
        "last-minute-changes.webp",
        "Un equipo sentado en el suelo de un pasillo hace cambios de última hora en un portátil antes de presentar su proyecto.",
      ],
      [
        "project-presentation.webp",
        "Un equipo presenta su proyecto ante el público; una participante explica el código proyectado mientras sus compañeros están a su lado.",
      ],
      [
        "yellow-shirts.webp",
        "El equipo detrás de HackUDC 2026 posa en dos filas sobre el escenario; la mayoría lleva camisetas amarillas del evento.",
      ],
      [
        "group-photo.webp",
        "Foto de grupo de HackUDC en el auditorio, con participantes y personas con camisetas amarillas saludando a la cámara.",
      ],
    ],
    emiliaEasterEgg: {
      trigger: "Tocar a Emilia",
      title: "¡No molestes a Emilia!",
      dismiss: "Pulsa para cerrar",
    },
    previousEditions: "Ediciones anteriores",
    footer: "Cinco años iluminando el camino.",
    developedBy: "Web desarrollada por",
    manifestoCta: "Leer el manifiesto",
    backToTop: "Volver arriba",
    terms: "Términos y condiciones",
    privacy: "Política de privacidad",
    conduct: "Código de conducta",
    backHome: "Volver al inicio",
    backHomeShort: "Volver",
  },
  en: {
    socialImage: { location: "A Coruña · Galicia" },
    mentors: {
      label: "Mentors",
      meta: "Help the teams at HackUDC 2027 as a mentor, February 26–28 in A Coruña. Flexible hours and all meals included.",
      title: "Help 500 hackers get their projects working.",
      intro:
        "We’re looking for mentors to lend teams a hand when they get stuck. Hours are flexible: you tell us when you can come.",
      cta: "Apply as a mentor",
      context: "February 26–28, 2027 · Faculty of Computer Science · A Coruña",
      roleTitle: "You answer questions and help set priorities.",
      roleBody:
        "The team builds the project. You help them work out what’s wrong and decide where to go next.",
      roleNote:
        "You don’t need to know everything. Being good at one thing is enough, whether that’s development, design, data, hardware or product.",
      photoAlt: "HackUDC participants talking during the event",
      tasks: [
        [
          "You track down the bug together",
          "It could be in the code, an API or a tool. You explain the fix so the team can carry on without you.",
        ],
        [
          "You trim the idea to fit the time",
          "Not everything fits in 36 hours. You help choose what gets built first and what gets left out.",
        ],
        [
          "You help prepare the presentation",
          "You listen to how they explain the project and point out what isn’t clear.",
        ],
      ],
      whyTitle: "Your meals are on us.",
      reasons: [
        [
          "Every meal during the event",
          "You eat with the participants, the other mentors and the organizers.",
        ],
        ["T-shirt and welcome kit", "The T-shirt is the 2027 edition’s."],
        [
          "About 600 people in the building",
          "Besides the teams, you’ll meet other mentors, sponsors and the organizers.",
        ],
      ],
      faqTitle: "Questions about hours and applying",
      faq: [
        [
          "How much time do I need?",
          "As much as you can spare. Tell us when you can come and we’ll work it out with you.",
        ],
        [
          "Is it paid?",
          "No, mentoring is voluntary. We cover all meals, the T-shirt and the welcome kit.",
        ],
        [
          "How do I apply?",
          "Create a hackOS account, or sign in to yours, and fill in the mentor application.",
        ],
      ],
      contactTitle: "Apply to be a mentor",
      contactBody: "Tell us what you know about and when you can come.",
      contact: "I have a question",
    },
    brand: {
      logoColor: "Logo color",
      previewBackground: "Preview background",
      shapeDescriptions: [
        ["horizontal", "The general-use version."],
        [
          "compact",
          "Use it when fitting the horizontal name into the available space would make the text too small.",
        ],
        [
          "vertical",
          "For narrow surfaces, such as bottles or other merchandise. Prefer compact horizontal when it fits.",
        ],
      ],
      backgrounds: [
        ["blue", "Light blue background"],
        ["cream", "White background"],
        ["ink", "Navy background"],
        ["black", "Black background"],
      ],
      shapes: [
        ["horizontal", "Horizontal"],
        ["compact", "Compact horizontal"],
        ["vertical", "Vertical"],
      ],
      colorVariants: [
        ["navy", "Navy · The default. On white or light blue."],
        ["cream", "Cream · On navy or black."],
        [
          "blue",
          "Sky blue · On navy. Check readability before using other dark backgrounds.",
        ],
        ["red", "Red · Prefer white. Light blue also works."],
        [
          "black",
          "Black · On white. Only when navy clashes, for example alongside other black logos.",
        ],
      ],
      title: "Brand guidelines",
      intro: "Logos and usage guidelines for publishing about HackUDC 2027.",
      download: "Download all logos",
      logos: "Logos",
      formats:
        "SVG for print and design; PNG for presentations and social posts. Downloads have transparent backgrounds. The circles change only the preview background.",
      get: "Download",
      usage: "Using the logo",
      rules: [
        ["Leave space", "Keep the logo clear of text, edges and other logos."],
        [
          "Keep the logo intact",
          "Preserve its proportions and use the colors in these files. Do not crop, rotate or add shadows.",
        ],
        [
          "Check the background",
          "Use the combinations shown. On photographs, choose an even area where the whole logo is readable.",
        ],
      ],
      colors: "Colors",
      colorIntro:
        "Use navy for text. White and sky blue can both be background colors, but use sky blue sparingly. Red adds emphasis; yellow is for small details. Reserve black for cases where navy does not fit.",
      colorNames: ["Navy", "Cream", "Sky blue", "Red", "Yellow", "Black"],
      type: "Typography",
      fonts: [
        ["Arvo", "For headings. Avoid it in paragraphs and small text."],
        ["Inter", "For paragraphs, buttons and labels."],
      ],
      voice: "Writing about HackUDC",
      voiceBody:
        "Write HackUDC with this capitalization. Explain what people can do and how to take part. “Form a team of up to four people” says more than “enjoy a unique experience”.",
      access: "A brand for everyone",
      accessBody:
        "HackUDC is an event for everyone. Its brand should be too. Make text readable, use sufficient contrast and do not rely on color alone. Check designs on mobile and add alt text to informative images. In digital media, support keyboard navigation and respect reduced-motion preferences.",
      whoTitle: "Who we are",
      whoIntro:
        "HackUDC is a hackathon organized by the GPUL community and made possible by its sponsors. It takes place in spaces provided by the Faculty of Computer Science of the Universidade da Coruña. After taking part in hackathons elsewhere and seeing what people were building, we felt Galicia needed a place like that too. There is a lot of talent here waiting for a chance to show what it can do.",
      whoBody:
        "We want HackUDC to help people learn, build their first projects and find a path into a career. GPUL is a free and open-source software association, and we believe progress is better made in community. That is why projects are published as free software: to share what we learn and let others continue the work. What starts here can lead to a community, a first job or something of your own, from Galicia.",
      alternativeTitle: "Color variations",
      alternativeIntro:
        "Lighter shades can be used for backgrounds; adjusted navy and red tones can be used in interfaces. Keep the original colors in logos.",
      alternatives: [
        ["Sky blue · 35%", "For controls and selected areas."],
        ["Sky blue · 15%", "For secondary backgrounds."],
        ["Sky blue · 12%", "For page backgrounds."],
        ["Navy · 72%", "For secondary text on light backgrounds."],
        [
          "Navy · 65% + sky blue",
          "For information icons and text on light backgrounds.",
        ],
        ["Red · 45%", "For notices and actions on dark backgrounds."],
      ],
      mixTitle: "How to mix them",
      mixBody:
        "Mix the two colors in the proportions shown, or use the HEX code at 100% opacity. Adjust the ratio for other shades and check contrast. Keep logo colors unchanged.",
      mixCss: "CSS example",
      recipes: [
        ["Sky blue", "35% sky blue + 65% cream"],
        ["Sky blue", "15% sky blue + 85% cream"],
        ["Sky blue", "12% sky blue + 88% cream"],
        ["Navy", "72% navy + 28% cream"],
        ["Navy + sky blue", "65% navy + 35% sky blue"],
        ["Red", "45% red + 55% cream"],
      ],
    },
    legalContents: "On this page",
    homeDescription:
      "HackUDC: a free-software hackathon in A Coruña. Organized by GPUL and made possible by its sponsors. 36 hours of building. February 26–28, 2027. Registration and the waitlist are closed.",
    primaryPhotoAlt:
      "Group photo of HackUDC 2026 participants and organizers in the FIC auditorium.",
    organizationIntro:
      "HackUDC is organized by volunteers from GPUL (Grupo de Programadores e Usuarios de Linux), a student free-software association founded in 1998 to bring free software, hardware and culture to as many people as possible. Each edition is planned and run by the volunteers who choose to take on its organization and logistics. We come from GPUL and have different technical backgrounds and levels of experience: some of us are students and others are not.",
    organizationFaq: [
      [
        "Who makes HackUDC possible?",
        "HackUDC is organized by volunteers from GPUL, a non-profit student association. The event is funded by sponsors and collaborators: it would not be possible without them, and their support keeps participation free edition after edition. In return, HackUDC remains independent and is not organized around any company’s interests, as we explain in our [manifesto]({manifestoUrl}). We also thank the Faculty of Computer Science of the Universidade da Coruña for providing the spaces.",
      ],
    ],
    errorTitle: "Page not found",
    errorDescription:
      "This page does not exist or has moved. Return home to keep exploring HackUDC.",
    mlhBadgeAlt: "Major League Hacking 2027 Hackathon Season",
    ogImageAlt:
      "HackUDC 2027 in A Coruña, Galicia. Glass-fronted gallery with Emilia, a shrimp and a crab with GPUL on its laptop; official MLH 2027 badge.",
    nav: ["HackUDC", "Take part", "Sponsors", "Questions"],
    edition: "5TH EDITION",
    gullLabel: "Launch confetti",
    title: "Hack the future from Galicia.",
    eventDates: "February 26–28, 2027",
    signup: "Waitlist closed",
    login: "Log in to hackOS",
    signupShort: "Waitlist closed",
    sponsor: "Sponsor",
    marquee:
      "FULL HOUSE · YOU FILLED THE HOUSE <3 · THANKS FOR COMING TO DREAM WITH US · SEE YOU AT THE FIRST COMMIT · HACKUDC27 · ",
    seagullAlert: {
      eyebrow: "Emilia V16",
      title: "Spots are running out.",
      body: "The beacon is on. If you want to be there from February 26 to 28, secure your spot now. Remember to put some love into your application ;)",
      cta: "Register now",
      dismiss: "Risk it",
      imageAlt: "Seagull with a flashing orange beacon on its head",
    },
    aboutLabel: "HACK + MARATHON",
    aboutTitle: "What is HackUDC?",
    aboutBody: [
      "HackUDC is an open-source hackathon organized by ",
      ". Build a project in 36 hours from a sponsored challenge, or create something original with a team of up to four hackers.",
    ],
    aboutDetail:
      "You do not need to feel ready. Come to learn, try, meet people and share something that can keep growing after the event.",
    statsTitle: "HackUDC by the numbers",
    stats: [
      ["500", "participants"],
      ["36h", "of hacking"],
      // Restore once the prize pool is confirmed.
      // ["X€", "in prizes"],
      ["100%", "open source"],
    ],
    experienceTitle: "This is how HackUDC 2026 felt.",
    aftermovie: "2026 aftermovie",
    videoCta: "Watch on YouTube",
    videoPlay: "Play the aftermovie",
    videoSound: "Sound",
    videoPause: "Pause",
    projectsEyebrow: "2026 projects",
    projectsTitle: "{count} projects in 36 hours.",
    projectsIntro: "Here are the winners. The rest are on Devpost.",
    projectsList: "Winning projects at HackUDC 2026",
    projectsTeam: "Team",
    projectsCode: "Code",
    projectsAll: "See all on Devpost",
    stepsTitle: "From team to demo in four steps.",
    steps: [
      [
        "01",
        "Build a team",
        "Up to four people. Bring your own team or join one at the event.",
      ],
      [
        "02",
        "Pick a challenge",
        "Get inspired by the sponsors' and organizers' challenges to build something original.",
      ],
      [
        "03",
        "Code",
        "36 hours to bring it to life, in your go-to language or something new.",
      ],
      [
        "04",
        "Submit",
        "Docs, a compelling demo and open-source code. Winners are announced at the closing ceremony.",
      ],
    ],
    sponsorsTitle: "Thanks to the companies that make HackUDC possible.",
    sponsorCta: "Interested in sponsoring us?",
    sponsorWindow: "Play with window",
    sponsorVisit: "Visit the website of",
    sponsorExtras: "More sponsors",
    sponsorCollaborators: "Collaborators",
    sponsorTiers: [
      ["root", "</root>"],
      ["admin", "</admin>"],
      ["user", "</user>"],
    ],
    sponsorPackageSummaries: [
      ["</root>", "Your logo appears next to HackUDC’s whenever possible."],
      [
        "</admin>",
        "Includes CVs from hackers who agree to share them, and your logo on event signage.",
      ],
      ["</user>", "Includes a social media mention and your swag in the bags."],
      ["</collab>", "You contribute products or services instead of money."],
    ],
    sponsorPackageHighlights: [
      [
        "</root>",
        [
          "About 6 tickets",
          "Large booth",
          "Two 1 h talks or workshops",
          "More than one challenge",
        ],
      ],
      [
        "</admin>",
        [
          "About 4 tickets",
          "Medium booth",
          "1 h talk or workshop",
          "One challenge",
        ],
      ],
      [
        "</user>",
        [
          "About 2 tickets",
          "Medium logo on the website",
          "30 min talk or workshop",
        ],
      ],
      ["</collab>", ["Small logo on the website", "Social media mention"]],
    ],
    sponsorCopyEmail: "Copy hackudc@gpul.org",
    sponsorEmailCopied: "Email copied",
    sponsorWriteEmail: "Email hackudc@gpul.org",
    sponsorDetails: "Compare the four packages",
    sponsorDetailsSummary:
      "Table of tickets, booths, challenges, logos and talks.",
    sponsorDetailsCaption: "Benefits included in each sponsorship package",
    sponsorContactTitle: "Email us to become a sponsor",
    sponsorContactBody:
      "If none of the packages fits, we can put together a custom one.",
    faqTitle: "We know you have questions.",
    faq: [
      [
        "When does HackUDC take place?",
        "HackUDC 2027 takes place February 26–28, 2027.",
      ],
      [
        "Where does it take place and where can I rest?",
        "The event will take place at the Faculty of Computer Science (FIC) of the University of A Coruña (UDC), on the Elviña Campus in A Coruña. If you need one, rest areas in classrooms will be available for a quick nap.",
      ],
      [
        "What does HackUDC include?",
        "HackUDC is completely free for participants. WiFi and workspaces are provided, as well as breakfasts, lunches, dinners and snacks throughout the event. Do not forget to include any dietary restrictions when registering.",
      ],
      [
        "What can I create and what should I bring?",
        "You can create any technology-related project, as long as you publish it under a free license. Bring a valid government-issued ID, your laptop and charger, comfortable clothes and any hardware you want to use.",
      ],
      ["Can I still sign up?", "Registration and the waitlist are closed."],
      [
        "Who can participate?",
        "Students and recent graduates, up to one year after graduation, from universities, vocational training, high schools or other educational backgrounds can participate. No coding experience is needed: you can also contribute through design, testing or project management.",
      ],
      [
        "How do teams work?",
        "You do not need to arrive with a team: we will organize an activity to help you meet people and form one. Teams can have up to four people, and you can change teams during the event.",
      ],
      [
        "Can I take part as a mentor?",
        "Share your experience and help teams move forward. Find out about the role and how to apply on the [mentors page]({mentorsUrl}).",
      ],
      [
        "About ECTS credits",
        "We will monitor attendance during the event. Afterward, any participant who has submitted a project to GPUL and spent the minimum time at the faculty can download their participation certificate with verified attendance hours, without them, or with the list of activities they took part in. Each participant chooses the document that best helps them obtain recognition, which each university decides.\n\nIf you are an undergraduate student at **UDC**, under the [current regulations]({creditsPolicyUrl}) you can earn up to 1.5 ECTS credits for this edition, with a maximum of 3 ECTS accumulated: according to the criterion communicated to the organizers by the Vice-Rectorate, different editions count as the same activity. We will provide the Vice-Rectorate responsible for student affairs with the list of UDC participants and their attendance; credits are then added to your academic record through your faculty, following the UDC procedure.\n\nIf you are enrolled in the Computer Engineering or Artificial Intelligence degree at **USC**, your participation can be recognized with up to 2 ECTS through the [Aula Profesional]({uscAulaProfesionalUrl}). If you study at another university, its rules may allow different credit recognition or other benefits: submit your certificate there.",
      ],
      [
        "What if I have other questions?",
        "If you have any other questions, feel free to contact us via [social media](#footer) or at [hackudc@gpul.org](mailto:hackudc@gpul.org).",
      ],
    ],
    galleryTitle: "This is HackUDC, too.",
    galleryPrevious: "Previous photo",
    galleryNext: "Next photo",
    galleryPause: "Pause gallery",
    galleryPlay: "Play gallery",
    galleryPhotos: [
      [
        "conversations.webp",
        "A group of participants chats while standing in a corridor, wearing HackUDC badges.",
      ],
      [
        "team-coding.webp",
        "A team codes on laptops around a classroom table, wearing HackUDC badges, with stickers on their computers.",
      ],
      [
        "virtual-reality.webp",
        "A participant tries a virtual reality headset with a controller in each hand, alongside others wearing headsets.",
      ],
      [
        "stairs.webp",
        "Participants sit on staircase steps, looking at laptops and phones.",
      ],
      [
        "food-break.webp",
        "A participant serves himself sauce from a dispenser to go with his food at an outdoor stall.",
      ],
      [
        "outdoor-break.webp",
        "Participants share a break around red tables outdoors at night.",
      ],
      [
        "last-minute-changes.webp",
        "A team sitting on a corridor floor makes last-minute changes on a laptop before presenting their project.",
      ],
      [
        "project-presentation.webp",
        "A team presents its project to an audience; a participant explains the projected code while her teammates stand beside her.",
      ],
      [
        "yellow-shirts.webp",
        "The team behind HackUDC 2026 poses in two rows on the stage; most wear yellow event T-shirts.",
      ],
      [
        "group-photo.webp",
        "A HackUDC group photo in the auditorium, with participants and people in yellow T-shirts waving at the camera.",
      ],
    ],
    emiliaEasterEgg: {
      trigger: "Tap Emilia",
      title: "Don’t bother Emilia!",
      dismiss: "Tap to close",
    },
    previousEditions: "Previous editions",
    footer: "Five years beaming the way.",
    developedBy: "Website developed by",
    manifestoCta: "Read the manifesto",
    backToTop: "Back to top",
    terms: "Terms and conditions",
    privacy: "Privacy policy",
    conduct: "Code of conduct",
    backHome: "Back to home",
    backHomeShort: "Back",
  },
  gl: {
    socialImage: { location: "A Coruña · Galicia" },
    mentors: {
      label: "Mentores",
      meta: "Axuda os equipos de HackUDC 2027 como mentor ou mentora, do 26 ao 28 de febreiro na Coruña. Horario flexible e comidas incluídas.",
      title: "Axuda 500 hackers a sacar adiante o seu proxecto.",
      intro:
        "Buscamos mentores e mentoras que lles boten unha man aos equipos cando se atasquen. O horario é flexible: ti dísnos cando podes vir.",
      cta: "Inscribirme como mentor",
      context:
        "26–28 de febreiro de 2027 · Facultade de Informática · A Coruña",
      roleTitle: "Resolves dúbidas e axudas a priorizar.",
      roleBody:
        "O proxecto faino o equipo. Ti axúdaslle a entender que falla e a decidir por onde seguir.",
      roleNote:
        "Non fai falta que saibas de todo. Sérvenos que controles un tema, xa sexa desenvolvemento, deseño, datos, hardware ou produto.",
      photoAlt: "Participantes de HackUDC conversando durante o evento",
      tasks: [
        [
          "Buscades o fallo xuntos",
          "Pode estar no código, nunha API ou nunha ferramenta. Explicas como se arranxa para que o equipo poida seguir pola súa conta.",
        ],
        [
          "Recortades a idea para que dea tempo",
          "En 36 horas non cabe todo. Axudas a escoller que se constrúe primeiro e que queda fóra.",
        ],
        [
          "Preparades a presentación",
          "Escoitas como contan o proxecto e dislles que non se entende.",
        ],
      ],
      whyTitle: "A comida e a camiseta corren pola nosa conta.",
      reasons: [
        [
          "Todas as comidas do evento",
          "Comes cos participantes, o resto de mentores e a organización.",
        ],
        ["Camiseta e kit de benvida", "A camiseta é a da edición de 2027."],
        [
          "Unhas 600 persoas na facultade",
          "Ademais dos equipos, vas coñecer outros mentores, patrocinadores e a organización.",
        ],
      ],
      faqTitle: "Dúbidas sobre horario e inscrición",
      faq: [
        [
          "Canto tempo teño que dedicar?",
          "O que poidas. Dísnos en que momentos vés e organizámolo contigo.",
        ],
        [
          "Está pagado?",
          "Non, a colaboración é voluntaria. Nós poñemos todas as comidas, a camiseta e o kit de benvida.",
        ],
        [
          "Como me apunto?",
          "Crea unha conta en hackOS, ou entra coa túa, e enche a solicitude de mentores.",
        ],
      ],
      contactTitle: "Apúntate como mentor ou mentora",
      contactBody: "Cóntanos de que sabes e cando podes vir.",
      contact: "Teño unha dúbida",
    },
    brand: {
      logoColor: "Cor do logo",
      previewBackground: "Fondo da vista previa",
      shapeDescriptions: [
        ["horizontal", "A versión de uso xeral."],
        [
          "compact",
          "Úsao cando axustar o nome en horizontal ao espazo dispoñible faga que o texto quede demasiado pequeno.",
        ],
        [
          "vertical",
          "Para superficies estreitas, como botellas ou outros artigos de merchandising. Se cabe, utiliza o horizontal compacto.",
        ],
      ],
      backgrounds: [
        ["blue", "Fondo azul claro"],
        ["cream", "Fondo branco"],
        ["ink", "Fondo azul mariño"],
        ["black", "Fondo negro"],
      ],
      shapes: [
        ["horizontal", "Horizontal"],
        ["compact", "Horizontal compacto"],
        ["vertical", "Vertical"],
      ],
      colorVariants: [
        ["navy", "Azul mariño · Opción habitual. Sobre branco ou azul claro."],
        ["cream", "Crema · Sobre azul mariño ou negro."],
        [
          "blue",
          "Azul ceo · Sobre azul mariño. Noutros fondos escuros, comproba que se lea ben.",
        ],
        [
          "red",
          "Vermello · Preferiblemente sobre branco. Tamén sobre azul claro.",
        ],
        [
          "black",
          "Negro · Sobre branco. Só se o azul mariño desentoa, por exemplo xunto a outras marcas negras.",
        ],
      ],
      title: "Guía de marca",
      intro: "Logos e pautas de uso para publicar sobre HackUDC 2027.",
      download: "Descargar todos os logos",
      logos: "Logotipos",
      formats:
        "SVG para impresión e deseño; PNG para presentacións e redes. Descarga o logo sen fondo. Os círculos cambian só o fondo da vista previa.",
      get: "Descargar",
      usage: "Uso do logotipo",
      rules: [
        ["Deixa marxe", "Separa o logo de textos, bordos e outras marcas."],
        [
          "Non modifiques o logo",
          "Mantén as proporcións e usa as cores destes ficheiros. Non o recortes, xires nin engadas sombras.",
        ],
        [
          "Comproba o fondo",
          "Usa as combinacións indicadas. Se o colocas sobre unha fotografía, busca unha zona uniforme onde se lea completo.",
        ],
      ],
      colors: "Cores",
      colorIntro:
        "Usa azul mariño para texto. Branco e azul ceo poden usarse como fondos, pero evita abusar do azul ceo. O vermello serve para destacar e o amarelo para pequenos detalles. Reserva o negro para os casos en que o azul mariño non encaixe.",
      colorNames: [
        "Azul mariño",
        "Crema",
        "Azul ceo",
        "Vermello",
        "Amarelo",
        "Negro",
      ],
      type: "Tipografía",
      fonts: [
        ["Arvo", "Para títulos. Non a uses en parágrafos nin textos pequenos."],
        ["Inter", "Para parágrafos, botóns e etiquetas."],
      ],
      voice: "Como escribir sobre HackUDC",
      voiceBody:
        "Escribe HackUDC, con esta capitalización. Explica que pode facer a xente e como participar. «Forma un equipo de ata catro persoas» di máis que «vive unha experiencia única».",
      access: "Unha marca para todo o mundo",
      accessBody:
        "HackUDC é un evento para todo o mundo. A súa marca tamén debe selo. Usa texto que se lea ben, con contraste suficiente e sen depender só da cor. Revisa o deseño no móbil e engade texto alternativo ás imaxes informativas. En medios dixitais, permite navegar co teclado e respecta as preferencias de movemento reducido.",
      whoTitle: "Quen somos",
      whoIntro:
        "HackUDC é un hackathon organizado pola comunidade de GPUL e feito posible grazas aos seus patrocinadores. Celébrase nos espazos cedidos pola Facultade de Informática da Universidade da Coruña. Despois de participar en hackathones fóra e ver o que outras persoas construían, sentimos que Galicia necesitaba un lugar así. Aquí hai moito talento agardando unha oportunidade para mostrar o que pode facer.",
      whoBody:
        "Queremos que HackUDC axude a aprender, construír os primeiros proxectos e abrirse camiño profesionalmente. GPUL é unha asociación de software libre, e cremos que se avanza mellor en comunidade. Por iso os proxectos publícanse como software libre: para compartir o aprendido e que outras persoas poidan continuar o traballo. O que comeza aquí pode levar a unha comunidade, un primeiro traballo ou algo propio, desde Galicia.",
      alternativeTitle: "Variacións de cor",
      alternativeIntro:
        "Os tons máis claros poden usarse como fondos; as variacións de navy e vermello, en interfaces. Mantén as cores orixinais nos logos.",
      alternatives: [
        ["Azul ceo · 35%", "Para controis e zonas seleccionadas."],
        ["Azul ceo · 15%", "Para fondos secundarios."],
        ["Azul ceo · 12%", "Para fondos de páxina."],
        ["Navy · 72%", "Para texto secundario sobre fondos claros."],
        [
          "Navy · 65% + azul ceo",
          "Para iconas e textos informativos sobre fondos claros.",
        ],
        ["Vermello · 45%", "Para avisos e accións sobre fondos escuros."],
      ],
      mixTitle: "Como mesturalos",
      mixBody:
        "Mestura as dúas cores nas proporcións indicadas ou usa o HEX con opacidade ao 100%. Axusta a proporción para outros tons e comproba o contraste. Mantén as cores dos logos.",
      mixCss: "Exemplo CSS",
      recipes: [
        ["Azul ceo", "35% azul ceo + 65% crema"],
        ["Azul ceo", "15% azul ceo + 85% crema"],
        ["Azul ceo", "12% azul ceo + 88% crema"],
        ["Navy", "72% navy + 28% crema"],
        ["Navy + azul ceo", "65% navy + 35% azul ceo"],
        ["Vermello", "45% vermello + 55% crema"],
      ],
    },
    legalContents: "Nesta páxina",
    homeDescription:
      "HackUDC: hackathon de software libre de 36 horas na Coruña, organizado por GPUL e feito posible grazas aos seus patrocinadores. Do 26 ao 28 de febreiro de 2027. Inscricións e lista de agarda pechadas.",
    primaryPhotoAlt:
      "Foto de grupo de participantes e organización de HackUDC 2026 no auditorio da FIC.",
    organizationIntro:
      "HackUDC organízao o voluntariado de GPUL (Grupo de Programadores e Usuarios de Linux), unha asociación de estudantes de software libre fundada en 1998 para achegar o software, o hardware e a cultura libre a tantas persoas como sexa posible. En cada edición, quen decide asumir a organización encárgase de planificar o evento e da súa loxística. Vimos de GPUL e temos distintas traxectorias técnicas e niveis de experiencia: algunhas persoas somos estudantes e outras non.",
    organizationFaq: [
      [
        "Quen fai posible HackUDC?",
        "HackUDC organízao o voluntariado de GPUL, unha asociación de estudantes sen ánimo de lucro. O evento finánciase co apoio de patrocinadores e colaboradores: sen eles non sería posible e, grazas a eles, a participación segue sendo gratuíta edición tras edición. A cambio, HackUDC mantén a súa independencia e non se organiza arredor dos intereses de ningunha empresa, como explicamos no noso [manifesto]({manifestoUrl}). Grazas tamén á Facultade de Informática da Universidade da Coruña por cedernos os espazos.",
      ],
    ],
    errorTitle: "Páxina non atopada",
    errorDescription:
      "Esta páxina non existe ou cambiou de enderezo. Podes volver ao inicio para seguir explorando HackUDC.",
    mlhBadgeAlt: "Major League Hacking: tempada de hackathons 2027",
    ogImageAlt:
      "HackUDC 2027 na Coruña, Galicia. Fachada acristalada con Emilia, un lagostino e un cangrexo con GPUL no portátil; distintivo oficial de MLH 2027.",
    nav: ["HackUDC", "Participa", "Patrocinadores", "Dúbidas"],
    edition: "5ª EDICIÓN",
    gullLabel: "Lanzar confeti",
    title: "Hackea o futuro desde Galicia.",
    eventDates: "26–28 de febreiro de 2027",
    signup: "Lista de agarda pechada",
    login: "Entrar en hackOS",
    signupShort: "Lista de agarda pechada",
    sponsor: "Patrocinar",
    marquee:
      "FULL HOUSE · ENCHÉSTEDES A CASA <3 · GRAZAS POR VIR SOÑAR CONNOSCO · VÉMONOS NO PRIMEIRO COMMIT · HACKUDC27 · ",
    seagullAlert: {
      eyebrow: "Emilia V16",
      title: "Quedan poucas prazas.",
      body: "A baliza está acesa. Se queres estar do 26 ao 28 de febreiro, asegura a túa praza xa. Lembra poñerlle mimo á inscrición ;)",
      cta: "Inscríbete xa",
      dismiss: "Arriscarse",
      imageAlt: "Gaivota cunha baliza laranxa acesa na cabeza",
    },
    aboutLabel: "HACK + MARATÓN",
    aboutTitle: "Que é HackUDC?",
    aboutBody: [
      "HackUDC é un hackathon de código aberto organizado por ",
      ". Constrúe un proxecto en 36 horas a partir dun reto patrocinado ou crea algo orixinal cun equipo de ata catro hackers.",
    ],
    aboutDetail:
      "Non tes que sentirte preparado. Ven aprender, probar, coñecer xente e compartir algo que poida seguir medrando despois do evento.",
    statsTitle: "HackUDC en cifras",
    stats: [
      ["500", "participantes"],
      ["36h", "de hacking"],
      // Restore once the prize pool is confirmed.
      // ["X€", "en premios"],
      ["100%", "open source"],
    ],
    experienceTitle: "Así se viviu HackUDC 2026.",
    aftermovie: "Aftermovie 2026",
    videoCta: "Ver en YouTube",
    videoPlay: "Reproducir o aftermovie",
    videoSound: "Son",
    videoPause: "Pausar",
    projectsEyebrow: "Proxectos 2026",
    projectsTitle: "{count} proxectos en 36 horas.",
    projectsIntro: "Aquí tes os premiados. O resto está en Devpost.",
    projectsList: "Proxectos premiados en HackUDC 2026",
    projectsTeam: "Equipo",
    projectsCode: "Código",
    projectsAll: "Ver todos en Devpost",
    stepsTitle: "Do equipo á demo en catro pasos.",
    steps: [
      [
        "01",
        "Forma equipo",
        "Ata catro persoas. Ven co teu equipo ou únete a un no evento.",
      ],
      [
        "02",
        "Escolle un reto",
        "Inspírate nos retos de patrocinadores e organización para crear algo orixinal.",
      ],
      [
        "03",
        "Programa",
        "36 horas para darlle vida, coa túa linguaxe de sempre ou probando algo novo.",
      ],
      [
        "04",
        "Presenta",
        "Documentación, unha boa demo e código aberto. Os premios anúncianse na clausura.",
      ],
    ],
    sponsorsTitle: "Grazas a quen fai posible HackUDC.",
    sponsorCta: "Interésache patrocinarnos?",
    sponsorWindow: "Xogar coa xanela",
    sponsorVisit: "Visitar a web de",
    sponsorExtras: "Máis patrocinadores",
    sponsorCollaborators: "Colaboradores",
    sponsorTiers: [
      ["root", "</root>"],
      ["admin", "</admin>"],
      ["user", "</user>"],
    ],
    sponsorPackageSummaries: [
      [
        "</root>",
        "O teu logo vai xunto ao de HackUDC sempre que sexa posible.",
      ],
      [
        "</admin>",
        "Inclúe acceso aos CV de quen dea permiso e logo na sinalética.",
      ],
      ["</user>", "Inclúe mención en redes e o teu merchandising nas bolsas."],
      ["</collab>", "Achegas produtos ou servizos en lugar de diñeiro."],
    ],
    sponsorPackageHighlights: [
      [
        "</root>",
        [
          "Unhas 6 entradas",
          "Stand grande",
          "2 charlas ou obradoiros de 1 h",
          "Máis dun reto",
        ],
      ],
      [
        "</admin>",
        [
          "Unhas 4 entradas",
          "Stand mediano",
          "Charla ou obradoiro de 1 h",
          "Un reto",
        ],
      ],
      [
        "</user>",
        [
          "Unhas 2 entradas",
          "Logo mediano na web",
          "Charla ou obradoiro de 30 min",
        ],
      ],
      ["</collab>", ["Logo pequeno na web", "Mención en redes"]],
    ],
    sponsorCopyEmail: "Copiar hackudc@gpul.org",
    sponsorEmailCopied: "Correo copiado",
    sponsorWriteEmail: "Escribir a hackudc@gpul.org",
    sponsorDetails: "Comparar os catro paquetes",
    sponsorDetailsSummary:
      "Táboa con entradas, stands, retos, logos e charlas.",
    sponsorDetailsCaption:
      "Prestacións incluídas en cada paquete de patrocinio",
    sponsorContactTitle: "Escríbenos para patrocinar",
    sponsorContactBody:
      "Se non che encaixa ningún dos paquetes, preparamos unha colaboración á medida.",
    faqTitle: "Sabemos que tes dúbidas.",
    faq: [
      [
        "Cando se celebra HackUDC?",
        "HackUDC 2027 celébrase do 26 ao 28 de febreiro de 2027.",
      ],
      [
        "Onde se celebra e onde podo descansar?",
        "O evento terá lugar na Facultade de Informática (FIC) da Universidade da Coruña (UDC), no campus de Elviña, na Coruña. Se o precisas, haberá zonas de descanso nas aulas para botar unha sesta rápida.",
      ],
      [
        "Que inclúe HackUDC?",
        "HackUDC é totalmente gratuíta. Terás WiFi e espazos de traballo, ademais de almorzos, xantares, ceas e petiscos durante todo o evento. Non esquezas indicar calquera restrición alimentaria ao rexistrarte.",
      ],
      [
        "Que podo crear e que teño que levar?",
        "Podes crear calquera proxecto relacionado coa tecnoloxía, sempre que o publiques baixo unha licenza libre. Trae un documento oficial válido, o teu portátil e cargador, roupa cómoda e calquera hardware que queiras usar.",
      ],
      [
        "Aínda me podo apuntar?",
        "As inscricións e a lista de agarda están pechadas.",
      ],
      [
        "Quen pode participar?",
        "Poden participar estudantes e persoas recentemente graduadas, ata un ano despois de graduarse, de universidades, formación profesional, institutos ou outros itinerarios educativos. Non precisas experiencia programando: tamén podes contribuír desde deseño, probas ou xestión de proxectos.",
      ],
      [
        "Como funcionan os equipos?",
        "Non necesitas vir con equipo: organizaremos unha actividade para que coñezas outras persoas e formedes un. Os equipos poden ter ata catro persoas e podes cambiar de equipo durante o evento.",
      ],
      [
        "Podo participar como mentor ou mentora?",
        "Comparte a túa experiencia e axuda os equipos a avanzar. Consulta o rol e como inscribirte na [páxina de mentores]({mentorsUrl}).",
      ],
      [
        "Sobre os créditos ECTS",
        "Controlaremos a asistencia durante o evento. Despois, calquera participante que presentase un proxecto ante GPUL e cumprise o tempo mínimo dentro da facultade poderá descargar o seu certificado de participación coas horas de asistencia acreditadas, sen elas, ou coa relación de actividades nas que participou. Cada participante escolle o documento que máis lle axude a conseguir o recoñecemento, que determina cada universidade.\n\nSe es estudante de grao da **UDC**, coa [normativa vixente]({creditsPolicyUrl}) podes obter ata 1,5 créditos ECTS por esta edición, cun máximo acumulable de 3 ECTS: segundo o criterio comunicado á organización pola Vicerreitoría, as distintas edicións considéranse unha mesma actividade. Facilitaremos á Vicerreitoría competente en materia de estudantado a relación de participantes da UDC e a súa asistencia; a incorporación dos créditos ao teu expediente tramítase despois no teu centro, conforme ao procedemento da UDC.\n\nSe cursas o grao en Enxeñaría Informática ou en Intelixencia Artificial na **USC**, a participación pode recoñecerse ata con 2 ECTS a través da [Aula Profesional]({uscAulaProfesionalUrl}). Se estudas noutra universidade, os seus criterios poden permitir un recoñecemento distinto de créditos ou outros beneficios: presenta alí o teu certificado.",
      ],
      [
        "E se teño outras preguntas?",
        "Podes contactar connosco a través das [redes sociais](#footer) ou escribirnos a [hackudc@gpul.org](mailto:hackudc@gpul.org).",
      ],
    ],
    galleryTitle: "Isto tamén é HackUDC.",
    galleryPrevious: "Foto anterior",
    galleryNext: "Foto seguinte",
    galleryPause: "Pausar galería",
    galleryPlay: "Reproducir galería",
    galleryPhotos: [
      [
        "conversations.webp",
        "Un grupo de participantes conversa de pé nun corredor, con acreditacións de HackUDC.",
      ],
      [
        "team-coding.webp",
        "Un equipo programa cos seus portátiles arredor dunha mesa nunha aula, con acreditacións de HackUDC e adhesivos nos equipos.",
      ],
      [
        "virtual-reality.webp",
        "Un participante proba un visor de realidade virtual cun mando en cada man, xunto a outras persoas con visores.",
      ],
      [
        "stairs.webp",
        "Varios participantes sentan nos chanzos dunha escaleira e consultan portátiles e teléfonos.",
      ],
      [
        "food-break.webp",
        "Un participante sérvese salsa dun dispensador para acompañar a súa comida nun posto ao aire libre.",
      ],
      [
        "outdoor-break.webp",
        "Participantes comparten unha pausa arredor de mesas vermellas ao aire libre durante a noite.",
      ],
      [
        "last-minute-changes.webp",
        "Un equipo sentado no chan dun corredor fai cambios de última hora nun portátil antes de presentar o seu proxecto.",
      ],
      [
        "project-presentation.webp",
        "Un equipo presenta o seu proxecto ante o público; unha participante explica o código proxectado mentres os seus compañeiros están ao seu lado.",
      ],
      [
        "yellow-shirts.webp",
        "O equipo detrás de HackUDC 2026 posa en dúas filas sobre o escenario; a maioría leva camisetas amarelas do evento.",
      ],
      [
        "group-photo.webp",
        "Foto de grupo de HackUDC no auditorio, con participantes e persoas con camisetas amarelas saudando á cámara.",
      ],
    ],
    emiliaEasterEgg: {
      trigger: "Tocar a Emilia",
      title: "Non molestes a Emilia!",
      dismiss: "Preme para pechar",
    },
    previousEditions: "Edicións anteriores",
    footer: "Cinco anos iluminando o camiño.",
    developedBy: "Web desenvolvida por",
    manifestoCta: "Ler o manifesto",
    backToTop: "Volver arriba",
    terms: "Termos e condicións",
    privacy: "Política de privacidade",
    conduct: "Código de conduta",
    backHome: "Volver ao inicio",
    backHomeShort: "Volver",
  },
};

export const languages: { code: Locale; label: string }[] = [
  { code: "es", label: "ES" },
  { code: "en", label: "EN" },
  { code: "gl", label: "GL" },
];
