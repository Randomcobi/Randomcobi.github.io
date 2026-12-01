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
   - video       Vídeo propio, ej. "assets/video/mi-juego.mp4" (se ve al abrir el juego)
   - youtube     ID de YouTube (lo que va tras "v="). Si hay, tiene prioridad sobre video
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
    title: "This is not OOT",
    tagline: "Puzles encadenados y combate en 3D",
    year: "2025",
    engine: "Unity · C#",
    team: "En equipo, con otros desarrolladores",
    role: "Mecánicas de puzle y combate",
    tags: ["En equipo", "3D", "Puzle", "Acción"],
    color: "#FF5A36",
    ink: "#10163A",
    featured: true,
    video: "assets/video/this-is-not-oot.mp4?v=2",
    youtube: "",
    clip: "assets/clips/this-is-not-oot.mp4",
    cover: "assets/img/this-is-not-oot.jpg",
    itch: "",
    description:
      "Juego 3D que mezcla salas de puzles con combate, desarrollado en equipo con otros desarrolladores. Yo me centré en las mecánicas de los puzles y en las interacciones de pelea: daño, golpes y reacciones de los personajes.",
    highlights: [
      "Movimiento por cuadrícula completo y preciso: el personaje y los elementos del puzle se mueven casilla a casilla, siempre alineados con la grid.",
      "Mecánicas de puzle: piezas interactivas del escenario y las condiciones para resolver cada sala.",
      "Interacciones de combate: cálculo y aplicación del daño, impactos y reacciones al recibir golpes.",
    ],
  },
  {
    title: "StarGyaru",
    tagline: "Dos estilos de gameplay unidos por diálogos y transiciones",
    year: "2024",
    engine: "Unity · C#",
    team: "En equipo, con otros desarrolladores",
    role: "Sistema de diálogos e interacciones",
    tags: ["En equipo", "2D", "Shoot 'em up"],
    color: "#F5C400",
    ink: "#10163A",
    video: "assets/video/stargyaru.mp4?v=2",
    youtube: "",
    clip: "assets/clips/stargyaru.mp4",
    cover: "assets/img/stargyaru.jpg",
    itch: "",
    description:
      "Shoot 'em up en 2D con dos partes de gameplay distintas, desarrollado en equipo con otros desarrolladores. Yo creé el sistema de diálogos, las interacciones y los cambios de escena entre los dos gameplays.",
    highlights: [
      "Cambios de escena entre los dos gameplays: el paso de un modo de juego a otro sin cortes bruscos.",
      "Sistema de diálogos: mostrar las conversaciones, avanzar entre líneas y conectarlas con el juego.",
      "Interacciones: cómo responde la nave a lo que pasa en la partida y cómo se conectan los eventos del juego con los diálogos.",
    ],
  },
  {
    title: "Game jams de 48 h",
    tagline: "Juegos completos en un fin de semana",
    year: "2024 – hoy",
    engine: "Unity · C#",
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
