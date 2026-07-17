export type Project = {
  slug: string;
  title: string;
  tags: string[];
  description: string;
  url?: string;
};

export const projects: Project[] = [
  {
    slug: "mdku-demonstrator",
    title: "MDKU Demonstrator",
    tags: ["HTML", "Vanilla JavaScript", "CSS"],
    description: "Website zur Demonstration des MDKU Datenmodells. Anforderung: Keine serverseitigen Anpassungen, demnach keine Installation von Frameworks möglich.",
    url: "https://mdku.digital/",
  },
  {
    slug: "masterthesis-hyperspektrale-mikroskopie",
    title: "Masterthesis: Krebsklassifizierung hyperspektraler Mikroskopiedaten",
    tags: ["Python", "TensorFlow", "Deep Learning"],
    description:
      "Automatisierte Klassifikation von gesundem und krankhaftem Gewebe bei kolorektalem Krebs anhand hyperspektraler histologischer Aufnahmen, um Pathologen im Diagnoseprozess zu entlasten. Herausforderung war die Größe eines einzelnen Datensatzes, sowie die geringe Anzahl an Datensätzen. Die Daten wurden vorverarbeitet, gepatched und anschließend mit verschiedenen CNN Iterationen erfolgreich klassifiziert werden.",
    url: "https://www.iccas.de/",
  },
];
