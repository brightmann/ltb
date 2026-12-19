import { localArticleIds } from '@/content/local-api';
import { githubPages } from '@/utils/sitePath';
import { getWebConfigCacheAPI } from '@/lib/config';
import { getArticleCacheAPI } from '@/lib/article';
import { getThemeConfigCacheAPI, getThemeCoversCacheAPI } from '@/lib/theme';
import { getStableImage } from '@/utils';
import { Metadata } from 'next';

import Starry from '@/components/Starry';
import Slide from '@/components/Slide';

import Tag from '../components/Tag';
import Copyright from '../components/Copyright';
import UpAndDown from '../components/UpAndDown';
import RandomArticle from '../components/RandomArticle';
import MD from '../components/MD';
import Summary from '../components/Summary';
import ArticleTOC from '../components/ArticleTOC';
import ReadingProgress from '../components/ReadingProgress';
import { extractArticleHeadings } from '@/utils/article';

import { LuTimer } from 'react-icons/lu';

import dayjs from 'dayjs';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  if (!githubPages) return [];
  const routes = localArticleIds().map((id) => ({ id: String(id) }));
  return routes.length ? routes : [{ id: '0' }];
}

interface Props {
  params: Promise<{ id: number }>;
}

// 生成文章页面的 metadata
export async function generateMetadata(props: Props): Promise<Metadata> {
  const params = await props.params;
  const id = params.id;

  const { data: article } = await getArticleCacheAPI(id);
  const webConfig = await getWebConfigCacheAPI();

  const baseUrl = webConfig?.url ?? 'https://liuyuyang.net';

  if (!article?.title) {
    return {
      title: '文章未找到',
    };
  }

  return {
    title: article.title,
    description: article.description ?? article.title,
    keywords: article.tagList?.map((tag) => tag.name).join(',') ?? '',
    authors: [{ name: webConfig?.title ?? 'ThriveX' }],
    openGraph: {
      type: 'article',
      locale: 'zh_CN',
      url: `${baseUrl}/article/${id}`,
      title: article.title,
      description: article.description ?? article.title,
      siteName: webConfig?.title ?? 'ThriveX',
      images: [
        {
          url: article.cover ?? webConfig?.favicon ?? '/favicon.ico',
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
      publishedTime: new Date(+article.createTime).toISOString(),
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description ?? article.title,
      images: [article.cover ?? webConfig?.favicon ?? '/favicon.ico'],
    },
    alternates: {
      canonical: `/article/${id}`,
    },
  };
}

export default async (props: Props) => {
  const params = await props.params;
  const id = params.id;

  const [{ code, data }, theme, covers] = await Promise.all([
    getArticleCacheAPI(id),
    getThemeConfigCacheAPI(),
    getThemeCoversCacheAPI(),
  ]);
  const heroSrc = getStableImage(data?.cover, theme?.covers, String(id));

  if (code === 404 || !data?.title) notFound();

  const headings = extractArticleHeadings(data?.content);

  // 图标样式
  const iconSty = 'flex justify-center items-center w-5 h-5 rounded-full text-xs mr-1';

  return (
    <div className="ArticlePage">
      <ReadingProgress />
      <div id="article-hero">
        <Slide src={heroSrc} covers={covers} priority={!!heroSrc}>
          {/* 星空背景组件 */}
          <Starry />

          <div className="absolute w-[80%] sm:w-[70%] lg:w-[60%] xl:w-[50%] top-[60%] md:top-1/2 left-1/2 -translate-x-1/2 translate-y-[-65%] text-white custom_text_shadow">
            <div className="text-xl mb-3 sm:text-2xl lg:text-3xl xl:text-4xl text-center sm:mb-4 md:mb-5">{data?.title}</div>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs sm:gap-x-10 sm:text-sm">
              <div className="flex items-center">
                <span>{data?.cateList?.[0]?.name}</span>
              </div>

              <div className="flex items-center">
                <span className={`${iconSty} bg-[#5A9CF8]`}>
                  <LuTimer />
                </span>
                <span>{dayjs(+data?.createTime).format('YYYY-MM-DD HH:mm')}</span>
              </div>
            </div>
          </div>
        </Slide>
      </div>

      <div className="w-[90%] xl:w-6/12 mx-auto mt-12 relative">
        <ArticleTOC headings={headings}>
          <Summary content={data?.description || ''} />
          <MD data={data?.content} headings={headings} />

          <div className="w-full">
            <Tag data={data?.tagList} />

            <Copyright />
            <RandomArticle />
            <UpAndDown currentId={id} prev={data?.prev} next={data?.next} />
          </div>
        </ArticleTOC>
      </div>
    </div>
  );
};
