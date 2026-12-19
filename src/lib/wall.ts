import { getCateListAPI as getWallCateListAPI, getCateWallListAPI } from '@/api/wall';

export async function getWallCateListCacheAPI() {

  return getWallCateListAPI();
}

export async function getCateWallListCacheAPI(cateId: number) {

  return getCateWallListAPI(cateId);
}
