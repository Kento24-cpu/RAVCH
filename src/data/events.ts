export interface EventData {
  icon: string;
  title: string;
  badge: string;
  date: string;
  time: string;
  location: string;
  description: string;
  day?: string;
}

export const events: EventData[] = [
  {
    icon: "heroicons:calendar-20-solid",
    title: "Próximo Evento",
    badge: "Próximamente",
    date: "Fecha por confirmar",
    time: "Hora por confirmar",
    location: "Chinandega, Nicaragua",
    description:
      "Estamos preparando nuevos eventos para la congregación. Permanece atento a nuestras redes sociales para más información.",
  },
  {
    icon: "heroicons:heart-20-solid",
    title: "Culto de Rodillas",
    badge: "Semanal",
    day: "Jueves",
    date: "Todos los jueves",
    time: "5:00 PM",
    location: "Chinandega, Nicaragua",
    description:
      "Un espacio de oración e intimidad con Dios. Te invitamos a postrarte ante Su presencia.",
  },
  {
    icon: "heroicons:book-open-20-solid",
    title: "Escuela Dominical",
    badge: "Semanal",
    day: "Domingo",
    date: "Todos los domingos",
    time: "10:00 AM",
    location: "Chinandega, Nicaragua",
    description:
      "Aprendiendo juntos la palabra de Dios para crecer en fe y conocimiento.",
  },
  {
    icon: "heroicons:fire-20-solid",
    title: "Culto de Fe Viva",
    badge: "Semanal",
    day: "Domingo",
    date: "Todos los domingos",
    time: "4:00 PM",
    location: "Chinandega, Nicaragua",
    description:
      "Un culto lleno del poder del Espíritu Santo para avivar nuestra fe.",
  },
];
