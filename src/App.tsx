import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Team from './pages/Team';
import Partners from './pages/Partners';
import Programs from './pages/Programs';
import Resources from './pages/Resources';
import Publications from './pages/Publications';
import News from './pages/News';
import Contact from './pages/Contact';
import Interventions from './pages/Interventions';
import ClimateConnect from './pages/ClimateConnect';
import ResourceSection from './pages/ResourceSection';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/team" element={<Team />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/interventions" element={<Interventions />} />
          {/* Keyed by language so switching editions starts a fresh deck: the two
              routes render the same component, which React would otherwise
              reuse — carrying the open deck and card position across. */}
          <Route path="/climate-connect" element={<ClimateConnect key="en" />} />
          <Route path="/climate-connect/tr" element={<ClimateConnect key="tr" language="tr" />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/resources/:section" element={<ResourceSection />} />
          <Route path="/publications" element={<Publications />} />
          <Route path="/news" element={<News />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;