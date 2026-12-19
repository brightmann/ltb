import { getTagArticleListAPI, getTagListAPI } from '@/api/tag';

export async function getTagListCacheAPI() {

  return getTagListAPI();
}

export async function getTagArticleListCacheAPI(id: number, params: Page = {}) {
  const pageNum = params.pageNum ?? 1;
  const pageSize = params.pageSize ?? 8;

  return getTagArticleListAPI(id, { pageNum, pageSize });
}
