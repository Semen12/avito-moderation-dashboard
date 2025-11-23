/**
 * Типы данных для работы со статистикой модерации
 * 
 * ВАЖНО:
 * - Все типы соответствуют структуре данных, возвращаемых API
 * - Используются для обеспечения типобезопасности на всех уровнях приложения
 * - StatsPeriod определяет доступные периоды для фильтрации статистики
 * - ActivityData используется для построения графиков активности по дням
 * - CategoryChartData формируется на клиенте из Record<string, number> ответа API
 * 
 * При изменении структуры API необходимо синхронизировать эти типы
 */

export interface StatsSummary {
    totalReviewed: number;
    approvedPercentage: number;
    rejectedPercentage: number;
    averageReviewTime: number;
}

export interface ActivityData {
    date: string;
    approved: number;
    rejected: number;
    requestChanges: number;
}

export interface DecisionsData {
    approved: number;
    rejected: number;
    requestChanges: number;
}

export interface CategoryChartData {
    name: string;
    value: number;
}

export type StatsPeriod = 'today' | 'week' | 'month';
