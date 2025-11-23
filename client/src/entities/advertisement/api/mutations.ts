/**
 * React Query мутации для действий модерации объявлений
 * 
 * ВАЖНО:
 * - Все мутации автоматически инвалидируют кэш после успешного выполнения
 * - Инвалидация происходит для конкретного объявления ['ad', id] и списка ['ads']
 * - Это обеспечивает автоматическое обновление UI после модерации
 * - Уведомления показываются через Ant Design message (success/error)
 * - Хук возвращает удобный интерфейс с функциями действий и состояниями загрузки
 * - isPending состояния позволяют блокировать повторные вызовы во время выполнения
 * - При ошибках показывается сообщение, но исключение не пробрасывается выше
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { approveAdvertisement, rejectAdvertisement, requestChangesAdvertisement } from './api';
import { message } from 'antd';
import type { DecisionPayload } from '../model/types';

export const useAdActions = (id: number) => {
    const queryClient = useQueryClient();
    const adId = Number(id);

    const approveMutation = useMutation({
        mutationFn: () => approveAdvertisement(adId),
        onSuccess: () => {
            message.success('Объявление одобрено');
            queryClient.invalidateQueries({ queryKey: ['ad', id] });
            queryClient.invalidateQueries({ queryKey: ['ads'] });
        },
        onError: () => message.error('Произошла ошибка'),
    });

    const rejectMutation = useMutation({
        mutationFn: (data: DecisionPayload) => rejectAdvertisement(adId, data),
        onSuccess: () => {
            message.success('Объявление отклонено');
            queryClient.invalidateQueries({ queryKey: ['ad', id] });
            queryClient.invalidateQueries({ queryKey: ['ads'] });
        },
        onError: () => message.error('Произошла ошибка'),
    });
    const requestChangesMutation = useMutation({
        mutationFn: (data: DecisionPayload) => requestChangesAdvertisement(adId, data),
        onSuccess: () => {
            message.success('Отправлено на доработку');
            queryClient.invalidateQueries({ queryKey: ['ad', id] });
            queryClient.invalidateQueries({ queryKey: ['ads'] });
        },
        onError: () => message.error('Ошибка при отправке на доработку'),
    });

    return {
        onApprove: approveMutation.mutate,
        onReject: rejectMutation.mutate,
        onRequestChanges: requestChangesMutation.mutate,
        isApprovePending: approveMutation.isPending,
        isRejectPending: rejectMutation.isPending,
        isRequestChangesPending: requestChangesMutation.isPending,
    };
};
