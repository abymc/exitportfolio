

window.EXIT_CONTENT = {
  // Global site configuration & metadata
  meta: {
    siteTitle: "EXIT — Experiencia Transmedia",
    metaDescription: "EXIT — Marca multimedial experimental. Motion Graphics, 3D, Diseño Web y Fotomontaje. Siempre encontramos la manera."
  },

  // Navigation Bar (Clean: Logo on left, pages on right, NO DIBUJAR button in nav)
  navigation: {
    logo: "img/logo_reduccion.png",
    logoAlt: "EXIT Logo",
    links: [
      { id: "home", label: "HOME", href: "index.html" },
      { id: "portfolio", label: "PORTFOLIO", href: "portfolio.html" },
      { id: "contacto", label: "CONTACTO", href: "contacto.html" }
    ]
  },

  // HOME Section
  home: {
    mainTitle: "E X I T",
    tagline: "SIEMPRE ENCONTRAMOS LA MANERA",
    drawButtonText: "DIBUJAR",
    colorSelector: {
      tabLabel: "COLOR",
      ariaLabel: "Selector de color de EXIT",
      defaultColor: "#EA1A41",
      colors: [
        { hex: "#7A00FF", name: "Púrpura Neón" },
        { hex: "#1E54FF", name: "Azul Eléctrico" },
        { hex: "#F238A7", name: "Rosa Neón" },
        { hex: "#EA1A41", name: "Rojo Neón" },
        { hex: "#CFF665", name: "Lima Neón" },
        { hex: "#F2980C", name: "Naranja Neón" }
      ]
    }
  },

  // NOSOTROS Section (Lives on the Home page, not in navbar)
  nosotros: {
    title: "¿QUIENES SOMOS?",
    paragraphs: [
      "Somos una marca multimedial que se especializa en encontrar la manera de crear y plasmar tus ideas de manera eficiente, con algunas lágrimas en el proceso.",
      "Nos especializamos en áreas como el 3D, Motion Graphics, Diseño Web y Fotomontaje (además de ser expertos en crisis existenciales y no saber tomar decisiones)."
    ],
    membersTitle: "MIEMBROS",
    members: [
      {
        name: "SABRI",
        image: "img/Sabri - Mini.png",
        phrases: [
          "NO LO PEDI, PERO GRACIAS, CREO",
          "¿HAY MEDIALUNAS?",
          "BUEEENO, YA ESTA"
        ]
      },
      {
        name: "HARU",
        image: "img/Haru - Mini.png",
        phrases: [
          "HI!!! GRACIAS POR EL DIBUJO",
          "TOTALMENTE INNECESARIO",
          "Ehh no, CHAU"
        ]
      },
      {
        name: "MIKA",
        image: "img/Mika - Mini.png",
        phrases: [
          "HOLAAAA TY TY TY",
          "KJKJKJKJJK",
          "ADIOOOS"
        ]
      },
      {
        name: "PEDRO",
        image: "img/Pedro - Mini.png",
        phrases: [
          "¡HACEME CUERNITOS!",
          "QUE GANAS DE UNOS MATES",
          "QUIERO DORMIR"
        ]
      },
      {
        name: "TOMI",
        image: "img/Tomi - Mini.png",
        phrases: [
          "¿ME DIBUJASTE? NO ME IMPORTA",
          "YA ME CANSE",
          "¿ME PUEDO IR?"
        ]
      }
    ],
    spoiler: {
      badge: "SPOILER:",
      video: "Videos/Reel.mp4",
      buttonText: "PORTFOLIO",
      buttonHref: "portfolio.html"
    }
  },

  // PORTFOLIO Section
  portfolio: {
    title: "PORTFOLIO",
    drawButtonText: "DIBUJAR",
    description: "En esta sección mostraremos trabajos variados realizados con mucho esfuerzo, lagrimas y noches sin dormir. Contiene una gran variedad de técnicas y uso de programas tanto de diseño como edicion.",

    // Diálogos de los mini iconos en Portfolio (modificables aquí)
    minis: [
      {
        name: "SABRI",
        phrases: [
          "¿ESTO LO HICIMOS NOSOTROS?",
          "BUENO, NO QUEDÓ TAN MAL",
          "¿PUEDO VERLO DE NUEVO?"
        ]
      },
      {
        name: "HARU",
        phrases: [
          "WAIT, MIRA BIEN",
          "OKAY, ESTO ESTÁ MUY LINDO",
          "NECESITO VER TODO"
        ]
      },
      {
        name: "MIKA",
        phrases: [
          "AAAAAA MIRÁ ESO",
          "ESTO ESTÁ RE LINDOOOO",
          "JAJAJAJA NO PUEDO"
        ]
      },
      {
        name: "PEDRO",
        phrases: [
          "ESTO QUEDÓ BUENO",
          "¿CUÁNTO FALTABA PARA TERMINAR?",
          "BUENO, ESTÁ HECHO"
        ]
      },
      {
        name: "TOMI",
        phrases: [
          "SI NO TE GUSTA, LA CRUZ ESTA ARRIBA",
          "ERA OBVIO QUE TE IBA A GUSTAR",
          "CUANDO UNO ES BUENO..."
        ]
      }
    ],

    categories: [
      { id: "motion-graphics", name: "MOTION GRAPHICS" },
      { id: "3d", name: "3D" },
      { id: "web", name: "WEB" },
      { id: "foto-montaje", name: "TRATAMIENTO FOTOGRÁFICO" },
      { id: "branding", name: "BRANDING" }
    ],
    projects: {
      "motion-graphics": [
        { id: "mg-1", title: "FIGURAS", description: "MIKA", video: "Videos/MOTION1.mp4", poster: "img/PORTADA1.png" },
        { id: "mg-2", title: "BRIGHT", description: "PEDRO", video: "Videos/MOTION2.mp4", poster: "img/PORTADA2.png" },
        { id: "mg-3", title: "SHOT", description: "SABRI", video: "Videos/MOTION3.mp4", poster: "img/PORTADA3.png" },
        { id: "mg-4", title: "COUNTDOWN", description: "TOMI", video: "Videos/MOTION4.mp4", poster: "img/PORTADA4.png" },
        { id: "mg-5", title: "AFA", description: "TOMI", video: "Videos/MOTION5.mp4", poster: "img/PORTADA5.png" },
        { id: "mg-6", title: "MIKU", description: "MIKA", video: "Videos/MOTION6.mp4", poster: "img/PORTADA6.png" },
        { id: "mg-7", title: "NIGHT HUNTER", description: "PEDRO", video: "Videos/motion3dp.mp4", poster: "img/portadamotionp.png" },
        { id: "mg-8", title: "TUNDRA", description: "TOMI", video: "Videos/natgeoafter.mp4", poster: "img/Portadaparalax.png" },
        { id: "mg-9", title: "AJEDREZ", description: "SABRI", video: "Videos/Reel.mp4", poster: "img/Ejemplo.png" }
      ],
      "3d": [
        { id: "3d-1", title: "MINI COOPER 1959", description: "HARU", video: "Videos/360 car.mp4" },
        { id: "3d-2", title: "GUANTE DE ESCULTOR", description: "TOMI", video: "Videos/360 guante.mp4" },
        { id: "3d-3", title: "DINOSAURIO ROBOT", description: "PEDRO", video: "Videos/360 dino.mp4" },
        { id: "3d-4", title: "ARCADE PAC-MAN", description: "HARU", video: "Videos/360 maquina.mp4" },
        { id: "3d-5", title: "MOTONETA", description: "SABRI", video: "Videos/360 moto.mp4" },
        { id: "3d-6", title: "TECLADO GATITO", description: "MIKA", video: "Videos/360 teclado.mp4" },
        { id: "3d-7", title: "RELOJ", description: "TOMI", video: "Videos/render_360_reloj.mp4" },
        { id: "3d-8", title: "AJEDREZ", description: "SABRI", video: "Videos/render_360_ajedrez.mp4" },
        { id: "3d-9", title: "NAVE", description: "PEDRO", video: "Videos/render_360_nave.mp4" }
      ],
      "web": [
        {
          id: "web-1",
          title: "VIVERO PROPIO",
          description: "E-COMMERCE",
          image: "img/PORTADAWEBV.png",
          buttonText: "VISITAR",
          url: "https://exittransmedia-gif.github.io/viveropropio/"
        },
        {
          id: "web-2",
          title: "METALURGICA CORRINO",
          description: "WEB EJECUTIVA",
          image: "img/PORTADAWEBM.png",
          buttonText: "VISITAR",
          url: "https://exittransmedia-gif.github.io/metalurgiacorrino.github.io/"
        },
        {
          id: "web-3",
          title: "APHELION CAFE",
          description: "LANDING PAGE",
          image: "img/landing.png",
          buttonText: "VISITAR",
          url: "https://exittransmedia-gif.github.io/Aphelion/"
        }
      ],
      "foto-montaje": [
        { id: "fm-1", title: "DEXTER", description: "TOMI", image: "img/Mockup 1-2.png", images: ["img/Mockup 1-2.png", "img/Poster 1.png"] },
        { id: "fm-2", title: "CYBERPUNK", description: "MIKA", image: "img/Mockup 2-2.png", images: ["img/Mockup 2-2.png", "img/Poster 2.png"] },
        { id: "fm-3", title: "EN EL REGGASO DE LA MADRE", description: "PEDRO", image: "img/Mockup 3-2.png", images: ["img/Mockup 3-2.png", "img/FOTO MONTAJEM.png"] },
        { id: "fm-4", title: "GODZILLA MINUS ONE", description: "HARU", image: "img/Mockup4.png", images: ["img/Mockup4.png", "img/FOTO MONTAJEG.png"] },
        { id: "fm-5", title: "FNAF", description: "PEDRO", image: "img/Mockup 5.png", images: ["img/Mockup 5.png", "img/FOTO MONTAJE SNAF.png"] },
        { id: "fm-6", title: "MISERY", description: "SABRI", image: "img/Mockup 6.png", images: ["img/Mockup 6.png", "img/FOTO MONTAJE1.jpg"] },
      ],
      "branding": [
        {
          id: "br-1",
          title: "LOCOS X  EL SPIEDO",
          description: "TOMI",
          image: "img/1.png",
          images: [
            "img/1.png",
            "img/2.png",
            "img/3.png",
            "img/4.png",
            "img/5.png"
          ]
        },
        {
          id: "br-2",
          title: "PENDIENTE",
          description: "PENDIENTE",
          image: "img/Ejemplo.png",
          images: [
            "img/Ejemplo.png",
            "img/Ejemplo.png",
            "img/Ejemplo.png",
            "img/Ejemplo.png",
            "img/Ejemplo.png"
          ]
        }
      ]
    }
  },

  // CONTACTO Section
  contacto: {
    title: "CONTACTO",
    drawButtonText: "DIBUJAR",
    bannerText: "¿TENÉS UNA IDEA O UNA CRISIS EXISTENCIAL? SIEMPRE ENCONTRAMOS LA MANERA DE PLASMARLA",

    // Diálogos de los mini iconos en Contacto (modificables aquí)
    minis: [
      {
        name: "SABRI",
        phrases: [
          "¿NOS ESTÁS ESCRIBIENDO?",
          "BUENO, TE LEEMOS",
          "QUIZA CONTESTEMOS, GRACIAS POR VER"
        ]
      },
      {
        name: "HARU",
        phrases: [
          "HI!!! ¿QUÉ NECESITÁS?",
          "OKAY, YA ES MUCHO",
          "CHAU, GRACIAS POR VER"
        ]
      },
      {
        name: "MIKA",
        phrases: [
          "HOLAAAAA!!!",
          "¿NOS QUERÉS HABLAR?",
          "TY TY TY!!! GRACIAS POR VER"
        ]
      },
      {
        name: "PEDRO",
        phrases: [
          "HOLU ¿QUÉ ONDA?",
          "DECIME QUÉ NECESITÁS",
          "DESPUÉS VEMOS, GRACIAS POR VER"
        ]
      },
      {
        name: "TOMI",
        phrases: [
          "SI ESTAS ACA ES POR ALGO",
          "...",
          "BUENO, GRACIAS POR VER"
        ]
      }
    ],

    infoCard: {
      statusBadge: "● ESTADO: DISPONIBLES PARA NUEVOS PROYECTOS",
      heading: "CONTACTANOS PARA CREAR ALGO UNICO",
      emailLabel: "MAIL DIRECTO",
      email: "exit.transmedia@gmail.com",
      addressLabel: "DIRECCION",
      address: "CABA  Ciudad de Buenos Aires",
      socialLabel: "REDES",
      socials: [
        { name: "Instagram", url: "https://instagram.com" },
        { name: "Bhance", url: "https://behance.net" },
        { name: "YouTube", url: "https://youtube.com" }
      ],
      hoursLabel: "HORARIOS DE ATENCION",
      hours: [
        "Lunes a Viernes // 10:00 — 19:00 (GMT-3)",
        "+ Noches de render sin dormir."
      ]
    },
    form: {
      heading: "ENVIANOS TU CONSULTA",
      fields: [
        { id: "nombre", label: "NOMBRE", type: "text", required: true },
        { id: "correo", label: "CORREO", type: "email", required: true },
        { id: "servicio", label: "SERVICIO DESEADO", type: "text", required: false },
        { id: "mensaje", label: "MENSAJE / DETALLES DEL PROYECTO", type: "textarea", required: true }
      ],
      submitText: "ENVIAR",
      successMessage: "¡MENSAJE ENVIADO! NOS PONDREMOS EN CONTACTO PRONTO."
    }
  },

  // DIBUJAR Tool & Overlay
  dibujar: {
    title: "HACELO A TU MANERA",
    toolSectionLabel: "HERRAMIENTA",
    brushLabel: "PINCEL",
    eraserLabel: "GOMA",
    colorSectionLabel: "COLORES",
    colors: [
      { hex: "#F238A7", name: "Rosa" },
      { hex: "#7A00FF", name: "Púrpura" },
      { hex: "#EA1A41", name: "Rojo" },
      { hex: "#1E54FF", name: "Azul" },
      { hex: "#CFF665", name: "Lima" },
      { hex: "#F2980C", name: "Naranja" }
    ],
    strokeSectionLabel: "GROSOR DE TRAZO",
    sizes: [
      { id: "small", label: "Fino", size: 4, type: "solid" },
      { id: "medium", label: "Medio", size: 10, type: "solid" },
      { id: "large", label: "Grueso", size: 24, type: "solid" },
      { id: "spray", label: "Spray", size: 30, type: "spray" }
    ],
    clearText: "BORRAR",
    closeText: "SALIR"
  }
};
