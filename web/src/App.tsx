import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout';
import Home from './pages/home';

const GameDetail = lazy(() => import('./pages/game-detail'));
const Privacy = lazy(() => import('./pages/privacy'));
const Terms = lazy(() => import('./pages/terms'));
const Contact = lazy(() => import('./pages/contact'));
const Feedback = lazy(() => import('./pages/feedback'));
const NotFound = lazy(() => import('./pages/not-found'));
const AdminLogin = lazy(() => import('./pages/admin/login'));
const AdminFeedbacks = lazy(() => import('./pages/admin/feedbacks'));

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<p className="route-loading" role="status">Loading…</p>}>
        <Routes>
          {/* Admin routes — no Layout */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/feedbacks" element={<AdminFeedbacks />} />

          {/* Main site routes — with Layout */}
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/games/:gameId" element={<GameDetail />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
