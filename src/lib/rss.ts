import { getRssListAPI } from '@/api/rss';

export async function getRssListCacheAPI(params: Page = {}) {

  return getRssListAPI(params);
}
