import React from 'react';
import { Route } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout.jsx';
import Home from '../pages/Home.jsx';
import About from '../pages/About.jsx';
import CareerGuidance from '../pages/CareerGuidance.jsx';
import StressAnxiety from '../pages/StressAnxiety.jsx';
import PeerPressure from '../pages/PeerPressure.jsx';
import Resources from '../pages/Resources.jsx';
import FAQ from '../pages/FAQ.jsx';
import Contact from '../pages/Contact.jsx';
import NotFound from '../pages/NotFound.jsx';

export const routes = [
  <Route
    key="layout"
    element={
      <React.Suspense fallback={null}>
        <MainLayout />
      </React.Suspense>
    }
  >
    <Route index element={<Home />} key="home" />
    <Route path="about" element={<About />} key="about" />
    <Route path="career-guidance" element={<CareerGuidance />} key="career" />
    <Route path="stress-anxiety" element={<StressAnxiety />} key="stress" />
    <Route path="peer-pressure" element={<PeerPressure />} key="peer" />
    <Route path="resources" element={<Resources />} key="resources" />
    <Route path="faq" element={<FAQ />} key="faq" />
    <Route path="contact" element={<Contact />} key="contact" />
    <Route path="*" element={<NotFound />} key="404" />
  </Route>,
];
