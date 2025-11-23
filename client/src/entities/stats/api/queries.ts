/**
 * React Query хуки для работы со статистикой
 * 
 * ВАЖНО: 
 * - Все запросы выполняются параллельно для оптимизации производительности
 * - Период (period) включен в queryKey для правильного кэширования данных
 * - При изменении периода все запросы автоматически перезапрашиваются
 * - Хук useStats агрегирует состояние загрузки/ошибок всех запросов
 * - React Query автоматически управляет кэшированием, дедупликацией и отменой запросов
 */

import { useQuery } from '@tanstack/react-query';
import { getActivityChart, getCategoriesChart, getDecisionsChart, getStatsSummary } from './api';
import type { StatsPeriod } from './types';

export const useStats = (period: StatsPeriod) => {
    const summaryQuery = useQuery({
        queryKey: ['stats', 'summary', period],
        queryFn: () => getStatsSummary(period),
    });

    const activityQuery = useQuery({
        queryKey: ['stats', 'activity', period],
        queryFn: () => getActivityChart(period),
    });

    const decisionsQuery = useQuery({
        queryKey: ['stats', 'decisions', period],
        queryFn: () => getDecisionsChart(period),
    });

    const categoriesQuery = useQuery({
        queryKey: ['stats', 'categories', period],
        queryFn: () => getCategoriesChart(period),
    });

    return {
        summary: summaryQuery.data,
        activity: activityQuery.data,
        decisions: decisionsQuery.data,
        categories: categoriesQuery.data, 
        isLoading: summaryQuery.isLoading || activityQuery.isLoading || decisionsQuery.isLoading || categoriesQuery.isLoading,
        isError: summaryQuery.isError || activityQuery.isError || decisionsQuery.isError || categoriesQuery.isError,
    };
};
