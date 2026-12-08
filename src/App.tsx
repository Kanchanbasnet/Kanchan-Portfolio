import { BrowserRouter, Routes, Route } from 'react-router';
import HomePage from './pages/Home/HomePage';
import ProjectPage from './pages/Project/ProjectPage';
import { ThemeProvider } from './context/ThemeContext';
import HeaderNavigation from './components/HeaderNavigation';
import Footer from './components/Footer';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="min-h-dvh bg-white dark:bg-[#09090b] text-zinc-900 dark:text-white flex flex-col relative overflow-x-clip font-['Outfit'] transition-colors duration-300">
          <HeaderNavigation />
          <div className="flex-1 flex flex-col">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectPage />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
