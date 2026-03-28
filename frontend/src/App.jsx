import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Day from './pages/Day';
import Week from './pages/Week';
import Month from './pages/Month';
import Year from './pages/Year';
import Timer from './pages/Timer';
import './index.css';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Day />} />
        <Route path="/week" element={<Week />} />
        <Route path="/month" element={<Month />} />
        <Route path="/year" element={<Year />} />
        <Route path="/timer" element={<Timer />} />
      </Routes>
    </Layout>
  );
}

export default App;
