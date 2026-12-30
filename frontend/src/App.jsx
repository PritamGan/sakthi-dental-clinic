import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { ThemeProvider } from './lib/useTheme.jsx';
import ScrollToTop from './components/layout/ScrollToTop';
import About from './pages/About';
import Admin from './pages/Admin';
import Contact from './pages/Contact';
import Faq from './pages/Faq';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import Privacy from './pages/Privacy';
import Treatments from './pages/Treatments';

export default function App() {
  return (
    <ThemeProvider>
      <ScrollToTop />
      <Routes>
        {/* Every page renders inside Layout (navbar + footer) */}
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="treatments" element={<Treatments />} />
          <Route path="faq" element={<Faq />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ThemeProvider>
  );
}
