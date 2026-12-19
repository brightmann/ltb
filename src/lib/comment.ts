import { getCommentListAPI } from '@/api/comment';

export async function getCommentListCacheAPI(params: Page = {}) {

  return getCommentListAPI(params);
}
