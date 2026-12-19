'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function LegacyPageRedirect() {
  const router = useRouter();
  const page = useSearchParams().get('page');
  useEffect(() => {
    if (page && /^[1-9]\d*$/.test(page) && Number.isSafeInteger(Number(page))) {
      router.replace(page === '1' ? '/' : `/page/${page}`);
    }
  }, [page, router]);
  return null;
}
