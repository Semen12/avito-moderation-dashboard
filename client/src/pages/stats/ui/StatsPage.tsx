/**
 * Страница статистики модерации с визуализацией данных
 * 
 * ВАЖНО:
 * - Отображает KPI метрики: всего проверено, процент одобренных/отклоненных, среднее время проверки
 * - График активности (BarChart): показывает динамику модерации по дням с разбивкой по типам решений
 * - Распределение решений (PieChart): визуализирует соотношение одобренных/отклоненных/на доработку
 * - Топ категорий (BarChart): показывает количество объявлений по категориям
 * - Фильтр периода: позволяет выбрать период анализа (сегодня/неделя/месяц)
 * - Использует useStats хук, который выполняет параллельные запросы для всех графиков
 * - При изменении периода автоматически перезапрашиваются все данные
 * - Графики построены с помощью Recharts с адаптивным контейнером (ResponsiveContainer)
 * - При загрузке показывается Spin, при ошибке - Alert
 * - Данные для PieChart формируются на клиенте из объекта decisions
 */

import React, { useState } from 'react';
import { Card, Col, Row, Select, Statistic, Typography, Spin, Alert, Button } from 'antd';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from 'recharts';
import { useStats, type StatsPeriod } from '@/entities';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Title } = Typography;
const { Option } = Select;

// Цвета для графиков
const COLORS = ['green', 'red', 'yellow']; 

export const StatsPage: React.FC = () => {
    const navigate = useNavigate();
    const [period, setPeriod] = useState<StatsPeriod>('week');
    const { summary, activity, decisions, categories, isLoading, isError } = useStats(period);

    if (isLoading) return <Spin size="large" style={{ display: 'block', margin: '50px auto' }} />;
    if (isError) return <Alert title="Не удалось загрузить статистику" type="error" />;

    const pieData = decisions
        ? [
              { name: 'Одобрено', value: decisions.approved },
              { name: 'Отклонено', value: decisions.rejected },
              { name: 'На доработку', value: decisions.requestChanges },
          ]
        : [];

       

    return (
        <div style={{ padding: '24px' }}>
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 24,
                }}
            >
                <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/list')}>
                    Назад к объявлениям
                </Button>
                <Title level={2} style={{ margin: 0 }}>
                    Статистика модерации
                </Title>
                <Select
                    defaultValue="week"
                    style={{ width: 150 }}
                    onChange={(val) => setPeriod(val as StatsPeriod)}
                >
                    <Option value="today">За сегодня</Option>
                    <Option value="week">За неделю</Option>
                    <Option value="month">За месяц</Option>
                </Select>
            </div>

            <Row gutter={16} style={{ marginBottom: 24 }}>
                <Col span={6}>
                    <Card>
                        <Statistic title="Всего проверено" value={summary?.totalReviewed} />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="Одобрено"
                            value={summary?.approvedPercentage.toFixed(2)}
                            suffix="%"
                            valueStyle={{ color: 'green' }}
                        />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="Отклонено"
                            value={summary?.rejectedPercentage.toFixed(2)}
                            suffix="%"
                            valueStyle={{ color: 'red' }}
                        />
                    </Card>
                </Col>
                <Col span={6}>
                    <Card>
                        <Statistic
                            title="Ср. время проверки"
                            value={summary?.averageReviewTime}
                            suffix="мин"
                        />
                    </Card>
                </Col>
            </Row>

            <Row gutter={24}>
             
                <Col span={14}>
                    <Card title="Активность модерации">
                        <div style={{ height: 300 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={activity}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="date" />
                                    <YAxis />
                                    <Tooltip />
                                    <Legend />
                                    <Bar
                                        dataKey="approved"
                                        name="Одобрено"
                                        fill="green"
                                        stackId="a"
                                        
                                        
                                    />
                                    <Bar
                                        dataKey="rejected"
                                        name="Отклонено"
                                        fill="red"
                                        stackId="a"
                                    />
                                    <Bar
                                        dataKey="requestChanges"
                                        name="Доработка"
                                        fill="yellow"
                                        stackId="a"
                                    />
                                    
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </Col>

              
                <Col span={10}>
                    <Card title="Распределение решений">
                        <div style={{ height: 300 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={pieData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60} 
                                        outerRadius={100}
                                        paddingAngle={5}
                                        dataKey="value"
                                        label={(params) => params.value.toFixed(2)} 
                                    >
                                        {pieData.map((_params, index) => (
                                            <Cell
                                                key={`cell-${index}`}
                                                fill={COLORS[index % COLORS.length]}
                                            />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend verticalAlign="bottom" height={36} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </Col>
            </Row>
            <Row style={{ marginTop: 24 }}>
                <Col span={24}>
                    <Card title="Топ категорий по количеству объявлений">
                        <div style={{ height: 300 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={categories} margin={{ bottom: 20 }}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Bar dataKey="value" name="Количество" fill="#1890ff" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </Col>
            </Row>
        </div>
    );
};
