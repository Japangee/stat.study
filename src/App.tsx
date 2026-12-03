import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { SubjectProvider } from '@/context/SubjectContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { HomePage } from '@/pages/HomePage';
import { QuizPage } from '@/pages/QuizPage';
import { SimulatorPage } from '@/pages/SimulatorPage';
import { TopicDetailPage } from '@/pages/TopicDetailPage';
import { WikiPage } from '@/pages/WikiPage';

export function App() {
  return (
    <ThemeProvider>
      <SubjectProvider>
        <HashRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/wiki" element={<WikiPage />} />
              <Route path="/wiki/:topicId" element={<TopicDetailPage />} />
              <Route path="/quiz" element={<QuizPage />} />
              <Route path="/simulator" element={<SimulatorPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </HashRouter>
      </SubjectProvider>
    </ThemeProvider>
  );
}

export default App;
