import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { getHomeArticles } from '../../components/HomeArticles';
import HomePage from '../../components/HomePage';

interface Props {
  params: Promise<{ page: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params;
  return { title: `第 ${page} 页`, alternates: { canonical: `/page/${page}` } };
}

export default async function Page({ params }: Props) {
  const { page } = await params;
  if (!/^[1-9]\d*$/.test(page) || !Number.isSafeInteger(Number(page))) notFound();
  if (page === '1') permanentRedirect('/');
  const articles = await getHomeArticles(Number(page));
  if (Number(page) > articles.data.pages) notFound();
  return <HomePage page={Number(page)} articles={articles} />;
}
