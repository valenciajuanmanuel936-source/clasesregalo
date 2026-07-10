/* =========================================================
   DENTRO DEL HÁBITO · Configuración de la plataforma de clases
   ---------------------------------------------------------
   👉 ESTE ES EL ÚNICO ARCHIVO QUE TIENES QUE EDITAR.

   1) VIDEOS: pon el ID de Vimeo de cada clase.
      - En Vimeo, abre el video. La URL es algo como:
            https://vimeo.com/912345678
        El ID es el número final:  912345678  → va en "vimeo".
      - Si tu video es PRIVADO/NO LISTADO, la URL tendrá un código
        extra después del número:
            https://vimeo.com/912345678/a1b2c3d4e5
        Ese código (a1b2c3d4e5) va en "hash". Si tu URL no lo tiene,
        deja hash: "" (vacío).

   2) CÓDIGOS: agrega un código por cada comprador, en la
      versión que corresponda (Mujer u Hombre).
      - Usa códigos de 6 caracteres con letras y números.
      - Puedes escribir a la derecha, después de //, el nombre
        del comprador para tu control (eso NO se muestra en la web).
   ========================================================= */

const CONFIG_CLASES = {

  /* ---------- VIDEOS (IDs de Vimeo) ---------- */
  videos: {
    // ⚠️ Los IDs "22439234" son un VIDEO DE PRUEBA (demo).
    //    Reemplázalos por los IDs reales de tus videos de Vimeo.
    Mujer: [
      { titulo: "Tu ciclo menstrual",   coach: "Coach Mireya Rodríguez", vimeo: "22439234", hash: "" },
      { titulo: "Cómo usar la libreta", coach: "Dentro del Hábito",       vimeo: "22439234", hash: "" },
    ],
    Hombre: [
      { titulo: "Ordena tu rutina",     coach: "Coach Juanma Valencia",  vimeo: "22439234", hash: "" },
      { titulo: "Cómo usar la libreta", coach: "Dentro del Hábito",       vimeo: "22439234", hash: "" },
    ],
  },

  /* ---------- CÓDIGOS DE ACCESO (uno por comprador) ---------- */
  codigos: {
    Mujer: [
      "MUJER1",   // ← código de ejemplo, bórralo. Ej real: "M4K7Q2" // Juliana P.
    ],
    Hombre: [
      "HOMBR1",   // ← código de ejemplo, bórralo. Ej real: "H8T3ZP" // Andrés G.
    ],
  },

};
