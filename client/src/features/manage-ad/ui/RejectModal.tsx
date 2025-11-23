/**
 * Модальное окно для отклонения объявлений или запроса изменений
 * 
 * ВАЖНО:
 * - Универсальный компонент, используется как для отклонения, так и для запроса изменений
 * - Текст заголовка и кнопки настраиваются через props (title, okText)
 * - Обязательное поле: причина (reason) из константы REJECTION_REASONS
 * - Комментарий опционален, но может быть добавлен для уточнения
 * - После подтверждения форма автоматически сбрасывается
 * - Показывает состояние загрузки через confirmLoading во время выполнения мутации
 * - Кнопка подтверждения имеет danger стиль для визуального выделения
 */

import { REJECTION_REASONS, type DecisionPayload } from '@/entities';
import { Form, Input, Modal, Select } from 'antd';

interface RejectModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (values: DecisionPayload) => void;
    isLoading: boolean;
    title: string;
    okText: string;
}

export const RejectModal = ({ isOpen, onClose, onConfirm, isLoading, title, okText }: RejectModalProps) => {
    const [form] = Form.useForm();

    const handleOk = () => {
        form.validateFields().then((values) => {
            onConfirm(values);
            form.resetFields();
        });
    };
    return (
        <Modal
            title={title}
            open={isOpen}
            onOk={handleOk}
            onCancel={onClose}
            confirmLoading={isLoading}
            okText={okText}
            okButtonProps={{ danger: true }}
            cancelText="Отмена"
        >
            <Form form={form} layout="vertical">
                <Form.Item
                    name="reason"
                    label="Причина"
                    rules={[{ required: true, message: 'Укажите причину' }]}
                >
                    <Select placeholder="Выберите причину">
                        {REJECTION_REASONS.map((r) => (
                            <Select.Option key={r} value={r}>
                                {r}
                            </Select.Option>
                        ))}
                    </Select>
                </Form.Item>

                <Form.Item name="comment" label="Комментарий (необязательно)">
                    <Input.TextArea rows={4} placeholder="Опишите проблему подробнее" />
                </Form.Item>
            </Form>
        </Modal>
    );
};
