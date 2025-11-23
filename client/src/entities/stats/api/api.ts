/**
 * API слой для работы со статистикой модерации
 * 
 * ВАЖНО: Все функции возвращают данные напрямую из ответа API.
 * Преобразование данных (например, в getCategoriesChart) выполняется на клиенте
 * для обеспечения типобезопасности и гибкости обработки.
 * 
 * Все запросы используют единый экземпляр api из @/shared/api/base,
 * который уже настроен с базовым URL и interceptors.
 */

import { api } from '@/shared';
import type { ActivityData, CategoryChartData, DecisionsData, StatsPeriod, StatsSummary } from './types';

export const getStatsSummary = async (period: StatsPeriod) => {
    const { data } = await api.get<StatsSummary>('/stats/summary', { params: { period } });
    return data;
};

export const getActivityChart = async (period: StatsPeriod) => {
    const { data } = await api.get<ActivityData[]>('/stats/chart/activity', { params: { period } });
    return data;
};

export const getDecisionsChart = async (period: StatsPeriod) => {
    const { data } = await api.get<DecisionsData>('/stats/chart/decisions', { params: { period } });
    return data;
};

export const getCategoriesChart = async (period: StatsPeriod): Promise<CategoryChartData[]> => {
    
    const { data } = await api.get<Record<string, number>>('/stats/chart/categories', { 
        params: { period } 
    });
    
    
    return Object.entries(data).map(([name, value]) => ({
        name,
        value
    }));
}
