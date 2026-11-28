/* Dia 13 · Tres plans, una carta */
window.ADVENT_DAYS = window.ADVENT_DAYS || {};
window.ADVENT_DAYS[13] = {
  title: "Tres plans, una carta ❤️",
  note: "Tria el pla que més et vingui de gust.",
  blocks: [
    {
      type: "flip",
      hint: "Tria una carta. Només una.",
      resultLabel: "La teva carta",
      cards: [
        { label: "Un dia a Girona", message: "Una escapada els dos a Girona per passejar, descobrir racons i passar tot el dia junts." },
        { label: "Manta i sèries", message: "Una tarda tranquil·la al sofà, amb manta, una sèrie i nosaltres dos sense preocupar-nos de res més." },
        { label: "Una caminada junts", message: "Sortir a caminar, parlar de qualsevol cosa, fer una mica de ruta i gaudir del temps junts." }
      ]
    },
    {
      type: "letter",
      text: `Si haus triat un pla, ja el podem començar a preparar! Els altres dos no desapareixen: queden pendents per fer-los un altre dia.`,
      signature: "Un pla pendent de fer realitat ❤️"
    }
  ]
};
