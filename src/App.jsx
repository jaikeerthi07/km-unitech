import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SocialImpactPage from './pages/SocialImpactPage';
import ScrollToTop from './components/utils/ScrollToTop'; // We will need to create this or just inline a scroll to top effect

import CustomCursor from './components/ui/CustomCursor';
import BackgroundParticles from './components/ui/BackgroundParticles';

function App() {
  return (
    <div className="App relative">
      <CustomCursor />
      <BackgroundParticles />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/social-impact" element={<SocialImpactPage />} />
      </Routes>
    </div>
  );
}

export default App;
