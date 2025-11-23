/**
 * Типы данных для работы с объявлениями (Advertisement entity)
 * 
 * ВАЖНО:
 * - Все типы соответствуют структуре данных API и используются для типобезопасности
 * - AdvertisementStatus и AdvertisementPriority определяют возможные значения статуса и приоритета
 * - Seller и ModerationHistoryItem описывают вложенные структуры данных
 * - DecisionPayload используется для отправки решений модератора (одобрение/отклонение/на доработку)
 * - При изменении структуры API необходимо синхронизировать эти типы
 * - Все даты приходят в формате строки ISO 8601 и обрабатываются на клиенте
 */

import type { CHANGE_REASONS, REJECTION_REASONS } from './constants';


export type AdvertisementStatus = 'generated' | 'pendig' | 'approved' | 'rejected';


export type AdvertisementPriority = 'normal' | 'urgnet';


export interface Seller {
    id: number;
    name: string;
    rating: string;
    totalAds: number;
    registeredAt: string; //строка из json
}

export interface ModerationHistoryItem {
    id: number;
    moderatorId: number;
    moderatorName: string;
    action: string;
    reason: string | null;
    comment: string;
    timestamp: string;
}


export interface Advertisement {
    id: number;
    title: string;
    description: string;
    price: number;
    category: string;
    categoryId: number;
    status: AdvertisementStatus;
    priority: AdvertisementPriority;
    createdAt: string;
    updatedAt: string;
    images: string[];
    seller: Seller;
    characteristics: Record<string, string>;
    moderationHistory: ModerationHistoryItem[];
}

export interface DecisionPayload {
    reason: (typeof REJECTION_REASONS)[number] | (typeof CHANGE_REASONS)[number];
    comment?: string;
}
