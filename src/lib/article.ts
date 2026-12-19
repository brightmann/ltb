import { getArticleDataAPI, getArticlePagingAPI, getRandomArticleListAPI } from '@/api/article';

type ArticlePagingParams = {
  pageNum?: number;
  pageSize?: number;
  title?: string;
};

export async function getArticleCacheAPI(id: number) {

  return getArticleDataAPI(id);
}

export async function getArticlePagingCacheAPI(params: ArticlePagingParams = {}) {
  const pageNum = params.pageNum ?? 1;
  const pageSize = params.pageSize ?? 8;
  const title = params.title ?? '';


  return getArticlePagingAPI({
    pageNum,
    pageSize,
    ...(title ? { title } : {}),
  });
}

export async function getRandomArticleListCacheAPI() {

  return getRandomArticleListAPI();
}

/** 获取全部文章列表，用于归档、sitemap 等需要完整数据的场景 */
export async function getAllArticleListCacheAPI() {

  return getArticlePagingAPI();
}
