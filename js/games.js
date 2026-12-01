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
    title: "Proyecto Shooter 3D",
    tagline: "Shooter en 3D: me encargué de cómo se mueve, dispara y pelea todo",
    year: "2025",
    engine: "Unity · C#",
    team: "Equipo",
    role: "Programación de gameplay",
    tags: ["3D", "Shooter"],
    color: "#2340FF",
    ink: "#FFFFFF",
    featured: true,
    youtube: "",
    clip: "",
    cover: "",
    itch: "",
    description:
      "Shooter en 3D desarrollado en equipo. Programé las mecánicas principales: movimiento, armas, enemigos y el flujo de la partida.",
    highlights: [
      "Sistema de armas por componentes: una arma nueva es un asset de datos, no código nuevo.",
      "Enemigos con máquina de estados (patrulla, persecución, ataque, retirada).",
      "Los sistemas se comunican por eventos, así que la UI y el audio no dependen del jugador.",
    ],
  },
  {
    title: "Puzzle / Acción 3D",
    tagline: "Puzles encadenados con momentos de acción",
    year: "2025",
    engine: "Unity · C#",
    team: "Equipo",
    role: "Mecánicas de puzle",
    tags: ["3D", "Puzle"],
    color: "#FF5A36",
    ink: "#10163A",
    youtube: "",
    clip: "",
    cover: "",
    itch: "",
    description:
      "Juego 3D en el que cada sala es un puzle que se resuelve interactuando con el entorno, con fases de acción entre medias.",
    highlights: [
      "Piezas de puzle reutilizables (palancas, plataformas, puertas) conectadas desde el editor.",
      "Estado del nivel guardado para reiniciar un puzle sin recargar la escena.",
    ],
  },
  {
    title: "Shoot 'em up 2D",
    tagline: "Naves, oleadas y muchas balas en pantalla",
    year: "2024",
    engine: "Por confirmar",
    team: "Equipo",
    role: "Gameplay y enemigos",
    tags: ["2D", "Arcade"],
    color: "#F5C400",
    ink: "#10163A",
    youtube: "",
    clip: "",
    cover: "",
    itch: "",
    description:
      "Shoot 'em up con scroll, oleadas de enemigos, patrones de disparo y power-ups.",
    highlights: [
      "Oleadas y patrones de disparo definidos en datos para poder ajustarlos rápido.",
      "Pool de proyectiles para mantener los FPS con cientos de balas.",
    ],
  },
  {
    title: "Beat 'em up 2D",
    tagline: "Peleas a puñetazos, combos y jefes",
    year: "2024",
    engine: "Por confirmar",
    team: "Equipo",
    role: "Sistema de combate",
    tags: ["2D", "Combate"],
    color: "#13B886",
    ink: "#10163A",
    youtube: "",
    clip: "",
    cover: "",
    itch: "",
    description:
      "Beat 'em up de avance lateral con combos, enemigos que rodean al jugador y progresión por escenarios.",
    highlights: [
      "Combos con ventana de entrada y hitboxes activadas por frame de animación.",
      "Estados del personaje separados (idle, ataque, daño, KO) para evitar bugs cruzados.",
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
