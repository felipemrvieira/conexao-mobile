import { mockGalleryAlbums } from "../mocks/gallery.mock";

export async function getGalleryAlbums() {
  return Promise.resolve(mockGalleryAlbums);
}
