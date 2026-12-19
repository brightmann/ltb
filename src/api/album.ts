import type { Album, AlbumPhotosPage } from '@/types/app/album';

const emptyPage = { next: false, prev: false, page: 1, size: 1, pages: 0, total: 0, result: [] };

export const getAlbumListAPI = async (): Promise<ResponseData<Paginate<Album[]>>> =>
  ({ code: 200, message: 'OK', data: emptyPage });

export const getAlbumPhotosAPI = async (_albumId: number, _options?: { page?: number; limit?: number }): Promise<ResponseData<AlbumPhotosPage>> =>
  ({ code: 200, message: 'OK', data: emptyPage });
