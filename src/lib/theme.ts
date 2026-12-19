import { getThemeConfigCacheAPI } from '@/lib/config';
import { parseThemeCovers } from '@/utils/cover';

export { getThemeConfigCacheAPI } from '@/lib/config';

export async function getThemeCoversCacheAPI() {

  return parseThemeCovers((await getThemeConfigCacheAPI())?.covers);
}
