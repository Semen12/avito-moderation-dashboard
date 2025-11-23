import { AdDetailsPage, AdsListPage, StatsPage } from '@/pages';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { useTheme } from './theme/ThemeContext';
import { Button, ConfigProvider, Layout, theme } from 'antd';
import { BulbFilled, BulbOutlined } from '@ant-design/icons';
function App() {
    const { isDarkMode, toggleTheme } = useTheme();
    return (
        <ConfigProvider
            theme={{
                algorithm: isDarkMode ? theme.darkAlgorithm : theme.defaultAlgorithm,
            }}
        >
            <Layout style={{ minHeight: '100vh' }}>
                <div style={{ position: 'fixed', top: 20, right: 20, zIndex: 1000 }}>
                    <Button
                        shape="circle"
                        icon={isDarkMode ? <BulbFilled /> : <BulbOutlined />}
                        onClick={toggleTheme}
                    />
                </div>
                <BrowserRouter>
                    <Routes>
                        <Route path="/list" element={<AdsListPage />} />
                        <Route path="/item/:id" element={<AdDetailsPage />} />
                        <Route path="/stats" element={<StatsPage />} />
                        <Route path="/" element={<Navigate to={'/list'} replace />} />
                    </Routes>
                </BrowserRouter>
            </Layout>
        </ConfigProvider>
    );
}

export default App;
