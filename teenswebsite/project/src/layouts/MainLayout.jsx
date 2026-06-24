import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import useScrollReveal from '../components/useScrollReveal.jsx';

export default function MainLayout() {
  useScrollReveal();

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-clip bg-white doodle-bg">
      {/* Colorful top gradient band */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-1.5 bg-gradient-to-r from-purple-500 via-sky-400 via-green-400 to-yellow-400 z-[60]" />
      <Navbar />
      <main className="flex-1 mt-16">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
