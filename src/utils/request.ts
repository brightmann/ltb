import { localRequest } from '@/content/local-api';

export const Request = async <T>(method: string, endpoint: string, data?: { params?: object } | object) => {
  const params = data && 'params' in data ? data.params : undefined;
  return localRequest(method, endpoint, params) as ResponseData<T>;
};
