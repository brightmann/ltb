import { permanentRedirect } from 'next/navigation';
import HomePage from './components/HomePage';

export default async function Page({ searchParams }: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const { page } = await searchParams;
  if (typeof page === 'string' && /^[1-9]\d*$/.test(page) && Number.isSafeInteger(Number(page))) {
    permanentRedirect(page === '1' ? '/' : `/page/${page}`);
  }
  return <HomePage page={1} />;
}
