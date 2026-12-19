import { Request } from '@/utils/request';
import type { Comment } from '@/types/app/comment';
import type { RecordComment } from '@/types/app/recordComment';
import type { Wall } from '@/types/app/wall';
import type { Web } from '@/types/app/web';

// The Markdown backend is read-only. On Pages, call it without server actions.
export const likeArticleAction = (id: number, count: number) => Request<number>('POST', `/article/${id}/like`, { count });
export const addArticleCommentAction = (data: Comment) => Request('POST', '/comment', data);
export const likeRecordAction = (id: number, count: number) => Request<number>('POST', `/record/${id}/like`, { count });
export const addRecordCommentAction = (data: RecordComment) => Request('POST', '/record/comment', data);
export const addWallAction = (data: Wall) => Request('POST', '/wall', data);
export const addWebAction = (data: Web) => Request('POST', '/link', data);
