import type { GalleryAlbum } from "../types/models";

export const mockGalleryAlbums: GalleryAlbum[] = [
  {
    id: "gal-1",
    title: "Descobertas no atelie",
    itemCount: 14,
    publishedAt: "2026-05-09T10:00:00.000Z",
    classroom: "Infantil 4",
    visibility: "Famílias da turma",
    coverHighlight: "Exploracoes com tintas naturais e materiais sensoriais.",
  },
  {
    id: "gal-2",
    title: "Vivências no quintal",
    itemCount: 9,
    publishedAt: "2026-05-07T15:30:00.000Z",
    classroom: "Infantil 3",
    visibility: "Comunidade escolar",
    coverHighlight: "Brincadeiras de agua, sombra e percurso no espaco externo.",
  },
];
