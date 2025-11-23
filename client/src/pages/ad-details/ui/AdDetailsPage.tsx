/**
 * Страница детального просмотра объявления с панелью модерации
 * 
 * ВАЖНО:
 * - Отображает полную информацию об объявлении: галерею, описание, характеристики, продавца
 * - Реализует панель модерации с тремя действиями: одобрение, отклонение, запрос изменений
 * - Поддерживает горячие клавиши: A (одобрить), D (отклонить), стрелки (навигация)
 * - Навигация между объявлениями через кнопки "Пред./След." и стрелки клавиатуры
 * - Показывает историю модерации в виде Timeline с цветовой индикацией действий
 * - Использует useAdActions для выполнения действий модерации с автоматической инвалидацией кэша
 * - Модальное окно RejectModal используется для отклонения и запроса изменений
 * - Кнопки действий блокируются в зависимости от текущего статуса объявления
 * - При загрузке показывается Spin, при ошибке - Alert с описанием
 */

import { useAdActions, useAdvertisementById } from '@/entities';
import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
    Button,
    Card,
    Col,
    Row,
    Typography,
    Image,
    Descriptions,
    Space,
    Tag,
    Spin,
    Alert,
    Timeline,
    Divider,
} from 'antd';
import {
    ArrowLeftOutlined,
    CheckCircleOutlined,
    CloseCircleOutlined,
    EditOutlined,
} from '@ant-design/icons';
import { RejectModal } from '@/features';

const { Title, Text, Paragraph } = Typography;

export const AdDetailsPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const currentId = Number(id);
    const navigate = useNavigate();

    const { data: ad, isLoading, isError, error } = useAdvertisementById(Number(id));
    const {
        onApprove,
        onReject,
        isApprovePending,
        isRejectPending,
        onRequestChanges,
        isRequestChangesPending,
    } = useAdActions(Number(id));
    const [modalAction, setModalAction] = React.useState<'reject' | 'requestChanges' | null>(null);
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            // Игнорируем, если фокус в инпуте (например, пишем комментарий)
            if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
                return;
            }
    
            switch (e.code) {
                case 'KeyA': // Буква A
                    if (ad?.status !== 'approved') onApprove();
                    break;
                case 'KeyD': // Буква D
                    // Открываем модалку, если еще не отклонено
                    if (ad?.status !== 'rejected') setModalAction('reject'); 
                    break;
                // Можно добавить ArrowRight / ArrowLeft для навигации
                case 'ArrowRight': // Стрелка вправо
                    navigate(`/item/${currentId + 1}`);
                    break;
                case 'ArrowLeft': // Стрелка влево
                    navigate(`/item/${currentId - 1}`);
                    break;
                default:
                    break;
            }
        };
    
        document.addEventListener('keydown', handleKeyDown);
    
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [ad, currentId, navigate, onApprove]);



    

    if (isLoading) return <Spin size="large" style={{ display: 'block', margin: '50px auto' }} />;
    if (isError)
        return <Alert title="Ошибка загрузки" description={error.message} type="error" showIcon />;
    if (!ad) return null;
  
    return (
        <div style={{ padding: '24px', maxWidth: 1200, margin: '0 auto' }}>
           
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16, position: 'sticky', top: 0, background: '#fff', zIndex: 1 }}>
                <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/list')}>
                    Назад к объявлениям
                </Button>

                <Space>
                    <Button
                        disabled={currentId <= 1}
                        onClick={() => navigate(`/item/${currentId - 1}`)}
                    >
                        ← Пред.
                    </Button>
                    <Button onClick={() => navigate(`/item/${currentId + 1}`)}>След. →</Button>
                </Space>
            </div>
            <Row gutter={[24, 24]}>
               
                <Col xs={24} lg={14}>
                    <Card>
                      
                        <Image.PreviewGroup>
                            <Space size={8} wrap style={{ marginBottom: 24 }}>
                                {ad.images.map((img, index) => (
                                    <Image
                                        key={index}
                                        width={index === 0 ? 300 : 100} //Первое фото большое
                                        height={index === 0 ? 300 : 100}
                                        src={img}
                                        style={{ objectFit: 'cover', borderRadius: 8 }}
                                    />
                                ))}
                            </Space>
                        </Image.PreviewGroup>

                        <Title level={3}>{ad.title}</Title>

                        <Space style={{ marginBottom: 16 }}>
                            <Title level={4} style={{ margin: 0 }}>
                                {ad.price.toLocaleString('ru-RU')} ₽
                            </Title>
                            <Tag color="blue">{ad.category}</Tag>
                            {ad.priority.toString() === 'urgent' && <Tag color="red">Срочно</Tag>}
                        </Space>

                        <Title level={5}>Описание</Title>
                        <Paragraph>{ad.description}</Paragraph>

                        <Divider />

                       
                        <Title level={5}>Характеристики</Title>
                        <Descriptions bordered column={1} size="small">
                            {Object.entries(ad.characteristics).map(([key, value]) => (
                                <Descriptions.Item key={key} label={key}>
                                    {value}
                                </Descriptions.Item>
                            ))}
                        </Descriptions>
                    </Card>
                </Col>
                <Col xs={24} lg={10}>
                    <Space direction="vertical" size="middle" style={{ width: '100%' }}>
                       
                        <Card title="Продавец">
                            <Descriptions column={1}>
                                <Descriptions.Item label="Имя">{ad.seller.name}</Descriptions.Item>
                                <Descriptions.Item label="Рейтинг">
                                    ⭐ {ad.seller.rating}
                                </Descriptions.Item>
                                <Descriptions.Item label="На сайте с">
                                    {new Date(ad.seller.registeredAt).toLocaleDateString()}
                                </Descriptions.Item>
                                <Descriptions.Item label="Объявлений">
                                    {ad.seller.totalAds}
                                </Descriptions.Item>
                            </Descriptions>
                        </Card>

                       
                        <Card
                            title="Панель модератора"
                            actions={[
                                <Button
                                    style={{ backgroundColor: 'green' }}
                                    icon={<CheckCircleOutlined />}
                                    loading={isApprovePending}
                                    onClick={() => onApprove()}
                                    disabled={ad.status === 'approved'}
                                >
                                    Одобрить
                                </Button>,
                                <Button
                                    style={{ backgroundColor: 'red' }}
                                    icon={<CloseCircleOutlined />}
                                    onClick={() => setModalAction('reject')}
                                    disabled={ad.status === 'rejected'}
                                    loading={isRejectPending}
                                >
                                    Отклонить
                                </Button>,
                                <Button
                                    icon={<EditOutlined />}
                                    style={{ backgroundColor: 'yellow' }}
                                    onClick={() => setModalAction('requestChanges')}
                                    loading={isRequestChangesPending}
                                >
                                    Доработать
                                </Button>,
                            ]}
                        >
                            <div style={{ textAlign: 'center', marginBottom: 16 }}>
                                Текущий статус:{' '}
                                <Tag
                                    color={
                                        ad.status === 'approved'
                                            ? 'green'
                                            : ad.status === 'rejected'
                                              ? 'red'
                                              : 'orange'
                                    }
                                >
                                    {ad.status.toUpperCase()}
                                </Tag>
                            </div>
                        </Card>

                     
                        <Card title="История модерации">
                            <Timeline mode="left">
                                {ad.moderationHistory.length === 0 && (
                                    <Text type="secondary">История пуста</Text>
                                )}

                                {ad.moderationHistory.map((item) => (
                                    <Timeline.Item
                                        key={item.id}
                                        color={
                                            item.action === 'approved'
                                                ? 'green'
                                                : item.action === 'rejected'
                                                  ? 'red'
                                                  : 'yellow'
                                        }
                                        title={new Date(item.timestamp).toLocaleString()}
                                    >
                                        <Text strong>{item.action}</Text>
                                        <br />
                                        <Text type="secondary">{item.moderatorName}</Text>
                                        {item.comment && (
                                            <div>
                                                <small>{item.comment}</small>
                                            </div>
                                        )}
                                    </Timeline.Item>
                                ))}
                            </Timeline>
                        </Card>
                    </Space>
                </Col>
            </Row>
            <RejectModal
                isOpen={!!modalAction}
                title={modalAction === 'reject' ? 'Отклонение объявления' : 'Отправка на доработку'}
                okText={modalAction === 'reject' ? 'Отклонить' : 'Отправить'}
                onClose={() => setModalAction(null)}
                isLoading={isRejectPending}
                onConfirm={(data) => {
                    if (modalAction === 'reject') onReject(data);
                    else onRequestChanges(data);
                }}
            />
        </div>
    );
};
