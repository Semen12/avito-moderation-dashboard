/**
 * React Query хуки для получения объявлений
 * 
 * ВАЖНО:
 * - useAdvertisements использует keepPreviousData для плавного UX при пагинации/фильтрации
 * - Параметры (params) включены в queryKey для правильного кэширования разных выборок
 * - При изменении фильтров/сортировки/страницы создается новый кэш-ключ
 * - useAdvertisementById кэширует отдельные объявления по ID
 * - React Query автоматически управляет дедупликацией, кэшированием и отменой запросов
 * - После мутаций (одобрение/отклонение) кэш инвалидируется через invalidateQueries
 */

import { keepPreviousData, useQuery } from '@tanstack/react-query';
import type { GetAdsParams } from './types';
import { getAdvertisementById, getAdvertisements } from './api';


export const useAdvertisements = (params: GetAdsParams) => {
    return useQuery({
        queryKey: ['ads', params], 
        
        queryFn: () => getAdvertisements(params), 
        placeholderData: keepPreviousData, 
    });
};

export const useAdvertisementById = (id: number) => {
    return useQuery({
        queryKey: ['ad', id],
        queryFn: () => getAdvertisementById(id),
    });
};
