import type { Advertisement } from '../model/types';

/**
 * Типы данных для API запросов объявлений
 * 
 * ВАЖНО:
 * - AdsResponse описывает структуру ответа сервера со списком объявлений и пагинацией
 * - GetAdsParams объединяет фильтры, сортировку и параметры пагинации для запроса
 * - Все параметры опциональны (кроме page и limit), что позволяет гибко формировать запросы
 * - SortBy и SortOrder определяют доступные варианты сортировки
 * - AdsFilters синхронизируется с URL параметрами для возможности делиться ссылками на выборки
 * - При изменении структуры API необходимо синхронизировать эти типы
 */

export interface PaginationInfo {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
}

export interface AdsResponse {
    ads: Advertisement[];
    pagination: PaginationInfo;
}


export type SortBy = 'createdAt' | 'price' | 'priority';
export type SortOrder = 'asc' | 'desc';

export interface AdsFilters {
    status?: string[];
    categoryId?: number;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
    sortBy?: SortBy;
    sortOrder?: SortOrder;
}

export interface GetAdsParams extends AdsFilters {
    page: number;
    limit: number;
}
