import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Home from './pages/Home';
import StreamView from './pages/StreamView';
import GoLive from './pages/GoLive';
import Channel from './pages/Channel';
import Following from './pages/Following';
import Browse from './pages/Browse';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';

function App() {
  return (
    <Router>
      <div className="flex flex-col h-screen bg-surface text-on_surface overflow-hidden selection:bg-primary/30 selection:text-primary">
        <Header />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-y-auto scroll-smooth">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/browse" element={<Browse />} />
              <Route path="/following" element={<Following />} />
              <Route path="/stream/:id" element={<StreamView />} />
              <Route path="/go-live" element={<GoLive />} />
              <Route path="/channel/:username" element={<Channel />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/profile" element={<Profile />} />
              {/* Fallback for other routes */}
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
