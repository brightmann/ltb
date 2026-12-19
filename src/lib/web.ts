import { getWebListAPI, getWebTypeListAPI } from '@/api/web';

export async function getWebTypeListCacheAPI() {

  return getWebTypeListAPI();
}

export async function getWebListCacheAPI() {

  return getWebListAPI();
}
