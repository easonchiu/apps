import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../header';
import Footer from '../footer';
import './style.css';

/** Keeps site navigation mounted while secondary routes load on demand. */
export default function Layout() {
  return (
    <div className="app-layout">
      <Header />
      <div className="app-container">
        <Suspense fallback={<p className="route-loading" role="status">Loading…</p>}>
          <Outlet />
        </Suspense>
      </div>
      <Footer />
    </div>
  );
}
