import Navbar from '../components/Navbar';
import { Outlet } from 'react-router-dom';
import Footer from './Footer';
import ScrollToTop from '../components/ScrollToTop';

export default function Root() {
  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Navbar />
      
      {/* main content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* footer always bottom */}
      <Footer />
    </div>
  );
}
