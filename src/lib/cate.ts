import { getCateArticleListAPI, getCateListAPI } from '@/api/cate';

export async function getCateListCacheAPI() {

  return getCateListAPI();
}

export async function getCateArticleListCacheAPI(id: number, params: Page = {}) {
  const pageNum = params.pageNum ?? 1;
  const pageSize = params.pageSize ?? 8;

  return getCateArticleListAPI(id, { pageNum, pageSize });
}
