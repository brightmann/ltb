import { notFound } from 'next/navigation';
import { localTags } from '@/content/local-api';
import { githubPages } from '@/utils/sitePath';
import { Suspense } from 'react';
import { Metadata } from 'next';

import ArticlesFallback from '@/components/ArticlesFallback';
import TagHero from './components/TagHero';
import TagArticles from './components/TagArticles';

export function generateStaticParams() {
  if (!githubPages) return [];
  const routes = localTags().map(({ id }) => ({ id: String(id) }));
  return routes.length ? routes : [{ id: '0' }];
}

interface Props {
  params: Promise<{ id: number }>;
  searchParams: Promise<{ page?: number; name?: string }>;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { id } = await props.params;
  const name = (githubPages ? localTags().find((tag) => tag.id === Number(id))?.name : (await props.searchParams).name) ?? '标签';

  return {
    title: `🔖 ${name} - 标签`,
    description: name,
  };
}

export default async (props: Props) => {
  const params = await props.params;
  const id = Number(params.id);
  if (githubPages && !id) notFound();
  const searchParams = githubPages ? Promise.resolve({ name: localTags().find((tag) => tag.id === Number(id))?.name }) : props.searchParams;

  return (
    <>
      <TagHero id={id} searchParams={searchParams} />

      <div className="md:w-full lg:w-[900px] lg:mx-auto px-4 lg:p-0 my-5">
        <Suspense fallback={<ArticlesFallback count={3} />}>
          <TagArticles id={id} searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
};
