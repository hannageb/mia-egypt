import ReactDOM from 'react-dom/client';
import './index.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import React, { Suspense, lazy} from 'react';
import Navigation from './nav-bar/nav-bar';
import Throbber from './pages/throbber';
import Footer from './nav-bar/footer';

const App = lazy(() => import('./App'));
const Collections = lazy(() => import('./pages/collections'));
const MapPage = lazy(() => import('./pages/map'));
const HistoryPage = lazy(() => import('./pages/history'));
const Contact = lazy(() => import('./pages/contact'));
const Tickets = lazy(() => import('./pages/tickets'));
const Artifact = lazy(() => import('./pages/artifact'));

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <BrowserRouter>
    <Navigation/>
    <Suspense fallback={<Throbber/>}>
      <Routes>
        <Route path="mia-egypt/" element={<App/>}/>
        <Route path="mia-egypt/tickets" element={<Tickets/>}/>
        <Route path="mia-egypt/collections" element={<Collections/>}/>
        <Route path="mia-egypt/map" element={<MapPage/>}/>
        <Route path="mia-egypt/history" element={<HistoryPage/>}/>
        <Route path="mia-egypt/contact" element={<Contact/>}/>
        <Route path="mia-egypt/artifact/:name" element={<Artifact/>}/>
      </Routes>
    </Suspense>
    <Footer/>
    </BrowserRouter>
    </React.StrictMode>
);
