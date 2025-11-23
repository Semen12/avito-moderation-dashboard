/**
 * Компонент формы фильтров для поиска объявлений
 * 
 * ВАЖНО:
 * - Поддерживает фильтрацию по статусу, цене, категории, поисковому запросу
 * - Реализует горячую клавишу '/' для быстрого фокуса на поле поиска
 * - Сортировка передается в формате 'sortBy-sortOrder' и парсится в handleFinish
 * - При сбросе формы очищаются все фильтры и вызывается onApply с пустым объектом
 * - Компонент не управляет состоянием фильтров, только вызывает onApply с новыми значениями
 * - Использует Ant Design Form для валидации и управления формой
 */

import type { AdsFilters } from '@/entities/advertisement';
import { Button, Card, Form, Input, InputNumber, Select, Space, type InputRef } from 'antd';
import { useEffect, useRef } from 'react';

interface AdFiltersProps {
    initialFilters: AdsFilters;
    onApply: (filters: AdsFilters) => void;
}

export const AdFilters = ({ onApply }: AdFiltersProps) => {

    const searchInputRef = useRef<InputRef>(null);

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            
            if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
                return;
            }

            if (e.key === '/') {
                e.preventDefault(); 
                searchInputRef.current?.focus(); 
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, []);
    
    const [form] = Form.useForm();

    //форма отправки для фильтров
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const handleFinish = (values: any) => {
        let sortParams = {};
        if (values.sort) {
            const [sortBy, sortOrder] = values.sort.split('-');
            sortParams = { sortBy, sortOrder };
        }

        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { sort, ...rest } = values;
        onApply({ ...rest, ...sortParams });
    };
    //сброс формы
    const handleReset = () => {
        form.resetFields();
        onApply({});
    };

    return (
        <Card title="Фильтры">
            <Form
                form={form}
                layout="vertical"
                lang="ru"
                onFinish={handleFinish}
                initialValues={{ sort: 'createdAt-desc' }}
            >
                {/*Поиск*/}
                <Form.Item name="search" label="Поиск">
                    <Input placeholder="Название объявления" allowClear ref={searchInputRef} />
                </Form.Item>

                {/*Статус*/}
                <Form.Item name="status" label="Статус">
                    <Select
                        mode="multiple"
                        placeholder="Выберите статус"
                        options={[
                            { value: 'pending', label: 'На модерации' },
                            { value: 'approved', label: 'Одобрено' },
                            { value: 'rejected', label: 'Отклонено' },
                            { value: 'draft', label: 'Черновик' },
                        ]}
                        allowClear
                    />
                </Form.Item>

                {/*Цена*/}
                <Form.Item label="Цена">
                    <Space>
                        <Form.Item name="minPrice">
                            <InputNumber placeholder="От" style={{ width: '100%' }} min={0} />
                        </Form.Item>

                        <Form.Item name="maxPrice">
                            <InputNumber placeholder="До" style={{ width: '100%' }} min={0} />
                        </Form.Item>
                    </Space>
                </Form.Item>

                {/*Категория*/}
                <Form.Item name="categoryId" label="Категория">
                    <Select
                        placeholder="Все категории"
                        allowClear
                        options={[
                            { value: 0, label: 'Электроника' },
                            { value: 1, label: 'Недвижимость' },
                            { value: 2, label: 'Транспорт' },
                            { value: 3, label: 'Работа' },
                            { value: 4, label: 'Услуги' },
                            { value: 5, label: 'Животные' },
                            { value: 6, label: 'Мода' },
                            { value: 7, label: 'Детское' },
                        ]}
                    />
                </Form.Item>
                <Form.Item name="sort" label="Сортировка">
                    <Select>
                        <Select.Option value="createdAt-desc">Сначала новые</Select.Option>
                        <Select.Option value="createdAt-asc">Сначала старые</Select.Option>
                        <Select.Option value="price-desc">Сначала дорогие</Select.Option>
                        <Select.Option value="price-asc">Сначала дешевые</Select.Option>
                        <Select.Option value="priority-desc">Сначала срочные</Select.Option>
                    </Select>
                </Form.Item>
                {/*Кнопки*/}
                <Space style={{ width: '100%', justifyContent: 'space-between' }}>
                    <Button onClick={handleReset}>Сбросить</Button>
                    <Button type="primary" htmlType="submit">
                        Найти
                    </Button>
                </Space>
            </Form>
        </Card>
    );
};
