/* =========================================================
   TUS JUEGOS — edita solo este archivo para añadir/cambiar juegos
   ---------------------------------------------------------
   Campos:
   - title       Nombre del juego
   - tagline     Frase corta y concreta (qué es el juego)
   - year        Año
   - engine      Motor / lenguaje
   - team        "Solo" o "Equipo de 4", etc.
   - role        Qué hiciste TÚ (concreto)
   - tags        2-3 etiquetas
   - color       Color de la "caja" del juego (cada juego uno distinto)
   - ink         Color del texto sobre ese color ("#fff" o "#10163A")
   - featured    true = tarjeta grande (pon solo uno)
   - youtube     ID del vídeo de YouTube (lo que va tras "v="). "" = sin vídeo aún
   - clip        Clip corto en bucle, ej. "assets/clips/shooter.webm". "" = sin clip
   - cover       Portada, ej. "assets/img/shooter.jpg". "" = portada de color
   - itch        Enlace a itch.io. "" = no se muestra
   - description Qué es el juego, en 1-2 frases
   - highlights  Lo que programaste y cómo lo resolviste (2-4 puntos, con detalle)

   ⚠ TODO: estos datos salen de tu CV y son genéricos.
   Cambia títulos, motores, equipos y roles por los reales.
   ========================================================= */

const GAMES = [
  {
    title: "Puzzle / Acción 3D",
    tagline: "Puzles encadenados y combate en 3D",
    year: "2025",
    engine: "Unity · C#",
    team: "Equipo",
    role: "Mecánicas de puzle y combate",
    tags: ["3D", "Puzle", "Acción"],
    color: "#FF5A36",
    ink: "#10163A",
    featured: true,
    youtube: "",
    clip: "",
    cover: "",
    itch: "",
    description:
      "Juego 3D que mezcla salas de puzles con combate. Me centré en las mecánicas de los puzles y en las interacciones de pelea: daño, golpes y reacciones de los personajes.",
    highlights: [
      "Mecánicas de puzle: piezas interactivas del escenario y las condiciones para resolver cada sala.",
      "Interacciones de combate: cálculo y aplicación del daño, impactos y reacciones al recibir golpes.",
      // TODO: añade un reto concreto que resolvieras (qué fallaba y cómo lo arreglaste)
    ],
  },
  {
    title: "Shoot 'em up 2D",
    tagline: "Naves, oleadas de enemigos y diálogos entre fases",
    year: "2024",
    engine: "Por confirmar",
    team: "Equipo",
    role: "Sistema de diálogos y movimiento",
    tags: ["2D", "Arcade"],
    color: "#F5C400",
    ink: "#10163A",
    youtube: "",
    clip: "",
    cover: "",
    itch: "",
    description:
      "Shoot 'em up en 2D. Creé el sistema de diálogos del juego y las mecánicas de movimiento de la nave.",
    highlights: [
      "Sistema de diálogos: mostrar las conversaciones, avanzar entre líneas y conectarlas con el juego.",
      "Mecánicas de movimiento: control de la nave, velocidad y límites de la pantalla.",
      // TODO: añade un detalle concreto (cómo se definen los diálogos, qué hace especial el movimiento)
    ],
  },
  {
    title: "Game jams de 48 h",
    tagline: "Juegos completos en un fin de semana",
    year: "2024 – hoy",
    engine: "Varios",
    team: "Equipos pequeños",
    role: "Sistemas de gameplay",
    tags: ["Jam", "Prototipo"],
    color: "#FF4F9A",
    ink: "#10163A",
    youtube: "",
    clip: "",
    cover: "",
    itch: "",
    description:
      "Juegos hechos en 48 horas con equipos pequeños, entregando una build jugable antes de que acabe el plazo.",
    highlights: [
      "Código pensado para cambiar de idea a mitad de jam sin romperlo todo.",
      "Trabajo con Git entre programadores, artistas y diseño a la vez.",
    ],
  },
];
