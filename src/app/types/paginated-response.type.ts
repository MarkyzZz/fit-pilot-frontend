import { ApiResponse } from './api-response.type';
import { PaginationMeta } from './pagination-meta.type';

export type PaginatedResponse<T> = ApiResponse<T> & {
    meta: PaginationMeta;
};
