import type { Article } from '@/types/app/article';
import type { Cate } from '@/types/app/cate';
import type { PublicConfig, Theme, Web } from '@/types/app/config';
import type { Tag } from '@/types/app/tag';
import entries from './generated/posts.json';

export const localArticleIds = () => posts.map(({ id }) => id);
export const localCategoryIds = () => [...categories.values()].map(({ id }) => id);
export const localTags = () => [...tags.values()];

interface Entry {
  id: number;
  title: string;
  description: string;
  createTime: string;
  cover: string;
  category: string;
  tags: string[];
  content: string;
}

const posts: Entry[] = entries;
const defaultCover = '/images/bg/xueshan1.png';
const categories = new Map<string, Cate>();
const tags = new Map<string, Tag>();

// Stable numeric IDs for existing ThriveX category and tag routes.
function idFor(name: string) {
  let hash = 2166136261;
  for (const char of name) hash = Math.imul(hash ^ char.codePointAt(0)!, 16777619);
  return (hash >>> 0) || 1;
}

for (const post of posts) {
  if (post.category) {
    const existing = categories.get(post.category);
    if (existing) existing.count++;
    else categories.set(post.category, {
      id: idFor(post.category), name: post.category, mark: '', url: '', icon: '', level: 0,
      type: 'cate', count: 1, is_hide: false, order: 0, children: [],
    });
  }
  for (const name of post.tags) {
    const tag = tags.get(name);
    if (tag) tag.count = (tag.count ?? 0) + 1;
    else tags.set(name, { id: idFor(name), name, count: 1 });
  }
}

const list: Article[] = posts.map(({ category, tags: names, ...post }, i) => {
  const cate = categories.get(category);
  const tagList = names.map(name => tags.get(name)!);
  const adjacent = (entry?: Entry) => entry ? { id: entry.id, title: entry.title } : null;
  return {
    ...post, cateList: cate ? [cate] : [], cateIds: cate ? String(cate.id) : '',
    tagList, tagIds: tagList.map(tag => tag.id).join(','),
    config: { top: 0, status: 'show', isEncrypt: 0, isDel: 0, password: '' },
    prev: adjacent(posts[i + 1]), next: adjacent(posts[i - 1]),
    view: 0, comment: 0, likeCount: 0, shareCount: 0,
  };
});

const web: Web = {
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:9001',
  title: 'ltb', subhead: '博客', description: '基于 ThriveX 的博客', keyword: '博客,ThriveX',
  favicon: '/favicon.ico', footer: '', icp: '', create_time: 0,
};
const theme: Theme = {
  is_article_layout: 'classics', right_sidebar: [], light_logo: '/favicon.ico', dark_logo: '/favicon.ico',
  swiper_image: defaultCover, swiper_text: ['ltb'], reco_article: [], social: [], covers: JSON.stringify([defaultCover]),
  record_name: '闪念',
};
const publicConfig: PublicConfig = { baidu_statis_key: null, hcaptcha_key: null, gaode_map_kay: null };
const author = { name: 'ltb', avatar: '', info: '', email: '' };
const response = (data: unknown, code = 200, message = 'OK') => ({ code, data, message });

function paginate<T>(all: T[], params: object = {}): Paginate<T[]> {
  const { pageNum, pageSize, page, limit } = params as Record<string, unknown>;
  const positive = (value: unknown, fallback: number) => Number.isSafeInteger(Number(value)) && Number(value) > 0 ? Number(value) : fallback;
  const current = positive(pageNum ?? page, 1);
  const size = positive(pageSize ?? limit, all.length || 1);
  const pages = Math.ceil(all.length / size);
  return { next: current < pages, prev: current > 1, page: current, size, pages, total: all.length, result: all.slice((current - 1) * size, current * size) };
}

export function localRequest(method: string, endpoint: string, params: object = {}) {
  const path = endpoint.split('?')[0];
  const page = <T,>(items: T[]) => response(paginate(items, params));
  if (method !== 'GET') return response(null, 405, '此站点使用仓库中的 Markdown，不支持在线修改。');

  switch (path) {
    case '/web_config/name/web': return response({ value: web });
    case '/web_config/name/theme': return response({ value: theme });
    case '/web_config/name/other': return response({ value: { baidu_token: '', hcaptcha_key: '' } });
    case '/env_config/public_config': return response(publicConfig);
    case '/user/author': return response(author);
    case '/article': {
      const title = (params as { title?: string }).title?.toLowerCase().trim();
      return page(title ? list.filter(post => post.title.toLowerCase().includes(title)) : list);
    }
    case '/article/random': return response(list.slice(0, 5));
    case '/article/hot': return response(list.slice(0, 5));
    case '/cate': return page([...categories.values(), { id: idFor('/tags'), name: '标签', mark: '', url: '/tags', icon: '', level: 0, type: 'page', count: 0, is_hide: false, order: 1, children: [] }]);
    case '/tag': return page([...tags.values()]);
    case '/wall/cate': case '/link/type': return response([]);
    case '/swiper': case '/rss': case '/record': case '/comment': case '/milestone': case '/footprint': case '/link': return page([]);
  }

  const byCategory = /^\/article\/cate\/(\d+)$/.exec(path);
  if (byCategory) return page(list.filter(post => post.cateList.some(cate => cate.id === Number(byCategory[1]))));
  const byTag = /^\/tag\/(\d+)\/articles$/.exec(path);
  if (byTag) return page(list.filter(post => post.tagList.some(tag => tag.id === Number(byTag[1]))));
  const detail = /^\/article\/(\d+)$/.exec(path);
  if (detail) {
    const post = list.find(item => item.id === Number(detail[1]));
    return post ? response(post) : response(null, 404, '文章未找到');
  }
  if (/^\/(?:comment\/article\/\d+|record\/\d+\/comment|wall\/cate\/\d+)$/.test(path)) return page([]);
  if (path.startsWith('/page_config/name/')) return response({ value: null });
  return response(null, 404, '内容未找到');
}
