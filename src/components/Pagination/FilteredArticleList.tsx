'use client';

import { useSearchParams } from 'next/navigation';
import Classics from '@/components/ArticleLayout/Classics';
import Pagination from '@/components/Pagination';
import { localRequest } from '@/content/local-api';
import type { Article } from '@/types/app/article';

export default function FilteredArticleList({ id, kind }: { id: number; kind: 'tag' | 'cate' }) {
  const query = useSearchParams();
  const name = query.get('name');
  const requested = Number(query.get('page'));
  const page = Number.isSafeInteger(requested) && requested > 0 ? requested : 1;
  const endpoint = kind === 'cate' ? `/article/cate/${id}` : `/tag/${id}/articles`;
  const { data } = localRequest('GET', endpoint, { pageNum: page, pageSize: 8 }) as ResponseData<Paginate<Article[]>>;

  return (
    <>
      <Classics data={data} />
      {data.total > 0 && <Pagination total={data.pages} page={page} basePath={`/${kind}/${id}`} path={name ? `?name=${encodeURIComponent(name)}` : undefined} className="flex justify-center mt-5" />}
    </>
  );
}
