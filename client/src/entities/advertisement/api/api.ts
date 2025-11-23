/**
 * API слой для работы с объявлениями
 * 
 * ВАЖНО:
 * - Все функции возвращают данные напрямую из ответа API без дополнительной обработки
 * - getAdvertisements поддерживает пагинацию, фильтрацию и сортировку через params
 * - Функции модерации (approve/reject/requestChanges) не возвращают данные, только статус операции
 * - DecisionPayload используется для передачи причины и комментария при отклонении/запросе изменений
 * - Все запросы используют единый экземпляр api из @/shared/api/base с настроенными interceptors
 * - При ошибках API выбрасываются исключения, которые обрабатываются на уровне React Query
 */

import { api } from '@/shared';
import type { AdsResponse, GetAdsParams } from './types';
import type { Advertisement, DecisionPayload } from '../model/types';


export const getAdvertisements = async (params: GetAdsParams): Promise<AdsResponse> => {
    const { data } = await api.get<AdsResponse>('/ads', { params });
    return data;
};

export const getAdvertisementById = async (id: number): Promise<Advertisement> => {
    const { data } = await api.get<Advertisement>(`/ads/${id}`);
    return data;
};

export const approveAdvertisement = async (id: number): Promise<void> => {
    await api.post(`/ads/${id}/approve`);
};

export const rejectAdvertisement = async (id: number, data: DecisionPayload): Promise<void> => {
    await api.post(`/ads/${id}/reject`, data);
};

export const requestChangesAdvertisement = async (
    id: number,
    data: DecisionPayload,
): Promise<void> => {
    await api.post(`/ads/${id}/request-changes`, data);
};
