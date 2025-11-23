/**
 * Страница списка объявлений с фильтрацией, сортировкой и пагинацией
 * 
 * ВАЖНО:
 * - Использует useAdsFilters для управления фильтрами с синхронизацией URL параметров
 * - Все фильтры, сортировка и пагинация сохраняются в URL для возможности делиться ссылками
 * - Фильтры отображаются в боковой панели (Sider) с липким позиционированием
 * - Список объявлений отображается в виде сетки карточек (4 колонки)
 * - Каждая карточка показывает: изображение, цену, статус, приоритет, категорию, дату
 * - Пагинация серверная, отображает общее количество найденных объявлений
 * - При загрузке показывается Spin, при ошибке - Alert
 * - isFetching индикатор показывает фоновую загрузку при изменении фильтров
 * - Навигация на детальную страницу через кнопку "Открыть" или клик по карточке
 * - Кнопка перехода к статистике в сайдбаре
 */

import { useAdvertisements } from '@/entities/advertisement';
import { AdFilters, useAdsFilters } from '@/features';
import { ArrowRightOutlined, EyeOutlined } from '@ant-design/icons';
import {
    Alert,
    Button,
    Card,
    Image,
    Layout,
    List,
    Pagination,
    Space,
    Spin,
    Tag,
    Typography,
} from 'antd';
import { Content } from 'antd/es/layout/layout';
import Sider from 'antd/es/layout/Sider';
import React from 'react';
import {  useNavigate } from 'react-router-dom';

const { Title, Text } = Typography;
const { Meta } = Card;
export const AdsListPage: React.FC = () => {
    const navigate = useNavigate();

    const { page, limit, filters, setFilters, setPage } = useAdsFilters();

    const { data, isLoading, isError, error, isFetching } = useAdvertisements({
        page,
        limit,
        ...filters,
    });

    const ads = data?.ads || [];
    const totalItems = data?.pagination.totalItems || 0;



    return (
        <>
            <Layout style={{ minHeight: '100vh', background: '#fff', gap: 15 }}>
                <Sider
                    style={{
                        backgroundColor: '#fff',
                        position: 'sticky',
                        top: 0,
                    }}
                >
                    <AdFilters onApply={setFilters} initialFilters={filters} />
                    <Button icon={<ArrowRightOutlined />} onClick={() => navigate('/stats')} style={{backgroundColor: 'lightblue'}}>
                        К статистике
                    </Button>
                </Sider>

                <Content>
                    {isLoading ? (
                        <Spin size="large" style={{ display: 'block', margin: '50px auto' }} />
                    ) : isError ? (
                        <Alert title={error.message} type="error" />
                    ) : (
                        <>
                            <Title level={2}>
                                Объявления
                                {isFetching && <Spin size="small" style={{ marginLeft: 10 }} />}
                            </Title>

                            <List
                                grid={{ gutter: 12, column: 4 }}
                                dataSource={ads}
                                renderItem={(item) => (
                                    <List.Item>
                                        <Card
                                            style={{ width: '100%' }}
                                            hoverable
                                            cover={
                                                <Image
                                                    alt={item.title}
                                                    src={item.images[0]}
                                                    height={150}
                                                    style={{ objectFit: 'cover' }}
                                                    preview={false}
                                                />
                                            }
                                            actions={[
                                                <Button
                                                    type="link"
                                                    icon={<EyeOutlined />}
                                                    onClick={() => navigate(`/item/${item.id}`)}
                                                >
                                                    Открыть
                                                </Button>,
                                            ]}
                                        >
                                            <Meta
                                                title={
                                                    <div
                                                        style={{
                                                            display: 'flex',
                                                            justifyContent: 'space-between',
                                                            alignItems: 'center',
                                                        }}
                                                    >
                                                        <Text strong>
                                                            {item.price.toLocaleString('ru-RU')} ₽
                                                        </Text>

                                                        <Space size={4}>
                                                            {item.status.toString() ===
                                                                'approved' && (
                                                                <Tag color="green">Одобрено</Tag>
                                                            )}
                                                            {item.status.toString() ===
                                                                'rejected' && (
                                                                <Tag color="red">Отклонено</Tag>
                                                            )}
                                                            {item.status.toString() ===
                                                                'pending' && (
                                                                <Tag color="orange">Модерация</Tag>
                                                            )}
                                                            {item.status.toString() === 'draft' && (
                                                                <Tag color="default">Черновик</Tag>
                                                            )}

                                                            {item.priority.toString() ===
                                                                'urgent' && (
                                                                <Tag color="volcano">Срочно</Tag>
                                                            )}
                                                        </Space>
                                                    </div>
                                                }
                                                description={
                                                    <div>
                                                        <div
                                                            style={{
                                                                marginBottom: 8,
                                                                height: 44,
                                                                overflow: 'hidden',
                                                            }}
                                                        >
                                                            {item.title}
                                                        </div>
                                                        <Text
                                                            type="secondary"
                                                            style={{ fontSize: 12 }}
                                                        >
                                                            {item.category} •{' '}
                                                            {new Date(
                                                                item.createdAt,
                                                            ).toLocaleDateString()}
                                                        </Text>
                                                    </div>
                                                }
                                            />
                                        </Card>
                                    </List.Item>
                                )}
                            />
                            <div
                                style={{
                                    marginTop: 24,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    gap: 10,
                                }}
                            >
                                <Pagination
                                    current={page}
                                    total={totalItems}
                                    pageSize={limit}
                                    onChange={setPage}
                                    showSizeChanger={false}
                                />
                                <Text style={{ fontSize: 14 }}>
                                    Всего найдено: {totalItems} объявлений
                                </Text>
                            </div>
                        </>
                    )}
                </Content>
            </Layout>
        </>
    );
};
