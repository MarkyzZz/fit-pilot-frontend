import { ApiResponse } from '@app/types/api-response.type';
import { PaginationMeta } from '@app/types/pagination-meta.type';

export type PaginatedResponse<T> = ApiResponse<T> & {
    meta: PaginationMeta;
};
