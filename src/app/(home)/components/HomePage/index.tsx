import { Suspense } from 'react';
import ArticlesFallback from '@/components/ArticlesFallback';
import Container from '@/components/Container';
import SlideFallback from '@/components/SlideFallback';
import HomeArticles, { type getHomeArticles } from '../HomeArticles';
import HomeShell from '../HomeShell';
import HomeSidebar from '../HomeSidebar';

interface Props {
  page: number;
  articles?: Awaited<ReturnType<typeof getHomeArticles>>;
}

export default function HomePage({ page, articles }: Props) {
  return (
    <>
      <Suspense fallback={<SlideFallback />}>
        <HomeShell />
      </Suspense>
      <Container>
        <Suspense fallback={<ArticlesFallback />}>
          <HomeArticles page={page} articles={articles} />
        </Suspense>
        <Suspense fallback={null}>
          <HomeSidebar />
        </Suspense>
      </Container>
    </>
  );
}
