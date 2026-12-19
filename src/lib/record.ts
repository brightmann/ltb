import { getRecordListAPI } from '@/api/record';

export async function getRecordListCacheAPI(params: Page = {}) {
  const pageNum = params.pageNum ?? 1;
  const pageSize = params.pageSize ?? 8;

  return getRecordListAPI({ pageNum, pageSize });
}
