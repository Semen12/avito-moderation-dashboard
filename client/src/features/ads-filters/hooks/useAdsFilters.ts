/**
 * Хук для управления фильтрами объявлений с синхронизацией с URL
 * 
 * ВАЖНО:
 * - Все фильтры, пагинация и сортировка синхронизируются с URL параметрами
 * - Это позволяет делиться ссылками на конкретные выборки объявлений
 * - При изменении фильтров автоматически сбрасывается страница на первую
 * - Хук парсит URL при инициализации и обновляет URL при изменении фильтров
 * - Поддерживает множественный выбор статусов через getAll('status')
 * - Использует URLSearchParams для работы с query параметрами
 */

import type { AdsFilters } from '@/entities';
import { useSearchParams } from 'react-router-dom';


interface UseAdsFiltersReturn {
  page: number;
  limit: number;
  filters: AdsFilters;
  setFilters: (newFilters: AdsFilters) => void;
  setPage: (page: number) => void;
}

export const useAdsFilters = (defaultLimit = 10): UseAdsFiltersReturn => {
  const [searchParams, setSearchParams] = useSearchParams();

  // Парсинг данных из URL
  const page = Number(searchParams.get('page')) || 1;
  const limit = Number(searchParams.get('limit')) || defaultLimit;

  const filters: AdsFilters = {
    search: searchParams.get('search') || undefined,
    minPrice: searchParams.get('minPrice') ? Number(searchParams.get('minPrice')) : undefined,
    maxPrice: searchParams.get('maxPrice') ? Number(searchParams.get('maxPrice')) : undefined,
    categoryId: searchParams.get('categoryId') ? Number(searchParams.get('categoryId')) : undefined,
    status: searchParams.getAll('status').length > 0 ? searchParams.getAll('status') : undefined,
   
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    sortBy: (searchParams.get('sortBy') as any) || undefined,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    sortOrder: (searchParams.get('sortOrder') as any) || undefined,
  };

  //Внутренняя функция обновления URL
  const updateUrl = (newFilters: AdsFilters, newPage: number) => {
    const params = new URLSearchParams();
    
    // Устанавливаем страницу и лимит
    params.set('page', newPage.toString());
    params.set('limit', limit.toString());

    // Перебираем и устанавливаем фильтры
    if (newFilters.search) params.set('search', newFilters.search);
    if (newFilters.minPrice) params.set('minPrice', newFilters.minPrice.toString());
    if (newFilters.maxPrice) params.set('maxPrice', newFilters.maxPrice.toString());
    if (newFilters.categoryId) params.set('categoryId', newFilters.categoryId.toString());
    if (newFilters.sortBy) params.set('sortBy', newFilters.sortBy);
    if (newFilters.sortOrder) params.set('sortOrder', newFilters.sortOrder);

    // Статус (массив)
    if (newFilters.status && newFilters.status.length > 0) {
      newFilters.status.forEach(s => params.append('status', s));
    }

    setSearchParams(params);
  };


  

  const setFilters = (newFilters: AdsFilters) => {
    updateUrl(newFilters, 1);
  };

  const setPage = (newPage: number) => {
    updateUrl(filters, newPage);
  };

  return { page, limit, filters, setFilters, setPage };
};