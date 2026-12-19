import { getAlbumListAPI, getAlbumPhotosAPI } from '@/api/album';

export async function getAlbumListCacheAPI() {

  return getAlbumListAPI();
}

export async function getAlbumPhotosCacheAPI(albumId: number, page = 1, limit = 40) {

  return getAlbumPhotosAPI(albumId, { page, limit });
}
