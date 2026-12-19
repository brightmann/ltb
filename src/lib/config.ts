import { getPageConfigDataByNameAPI, getPublicConfigDataAPI, getWebConfigDataAPI } from '@/api/config';
import { getAuthorDataAPI } from '@/api/user';
import { Other, PublicConfig, Theme, Web } from '@/types/app/config';
import { User } from '@/types/app/user';

export async function getWebConfigCacheAPI() {

  const { data } = await getWebConfigDataAPI<{ value: Web }>('web');
  return data?.value as Web;
}

export async function getThemeConfigCacheAPI() {

  const { data } = await getWebConfigDataAPI<{ value: Theme }>('theme');
  return data?.value as Theme;
}

export async function getOtherConfigCacheAPI() {

  const { data } = await getWebConfigDataAPI<{ value: Other }>('other');
  return data?.value as Other;
}

export async function getPublicConfigCacheAPI() {

  const { data } = await getPublicConfigDataAPI();
  return data as PublicConfig;
}

export async function getAuthorDataCacheAPI() {

  const { data } = await getAuthorDataAPI();
  return data as User;
}

export async function getPageConfigCacheAPI(name: string) {

  return getPageConfigDataByNameAPI(name);
}

export async function getAppConfigCacheAPI() {

  const [web, theme, other, publicConfig, author] = await Promise.all([
    getWebConfigCacheAPI(),
    getThemeConfigCacheAPI(),
    getOtherConfigCacheAPI(),
    getPublicConfigCacheAPI(),
    getAuthorDataCacheAPI(),
  ]);
  return { web, theme, other, publicConfig, author };
}
