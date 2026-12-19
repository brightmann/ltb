
import ArticleLayout from '@/components/ArticleLayout';
import { getArticlePagingCacheAPI } from '@/lib/article';
import { getThemeConfigCacheAPI, getThemeCoversCacheAPI } from '@/lib/theme';
import { getSwiperListCacheAPI } from '@/lib/swiper';

export const getHomeArticles = (page: number) => getArticlePagingCacheAPI({ pageNum: page, pageSize: 5 });

interface Props {
  page: number;
  articles?: Awaited<ReturnType<typeof getHomeArticles>>;
}

export default async ({ page, articles }: Props) => {
  const [theme, covers, { data: swiper }, { data }] = await Promise.all([
    getThemeConfigCacheAPI(),
    getThemeCoversCacheAPI(),
    getSwiperListCacheAPI(),
    articles ?? getHomeArticles(page),
  ]);

  swiper.result = swiper.result?.sort((a, b) => (a.order || 0) - (b.order || 0)) ?? [];

  data.result = data?.result?.filter((item) => item.config.status !== 'no_home') ?? [];

  return (
    <ArticleLayout
      page={page}
      theme={theme}
      covers={covers}
      swiper={swiper}
      data={data}
    />
  );
};
