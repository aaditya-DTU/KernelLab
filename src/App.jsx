import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Concepts from './pages/Concepts';
import AlgorithmList from './pages/AlgorithmList';
import AlgorithmDetail from './pages/AlgorithmDetail';
import Simulator from './pages/Simulator';
import Architecture from './pages/Architecture';
import Implementation from './pages/Implementation';
import RealWorld from './pages/RealWorld';
import Quiz from './pages/Quiz';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/"                   element={<Home />} />
          <Route path="/concepts"           element={<Concepts />} />
          <Route path="/algorithms"         element={<AlgorithmList />} />
          <Route path="/algorithms/:id"     element={<AlgorithmDetail />} />
          <Route path="/simulator"          element={<Simulator />} />
          <Route path="/architecture"       element={<Architecture />} />
          <Route path="/implementation"     element={<Implementation />} />
          <Route path="/real-world"         element={<RealWorld />} />
          <Route path="/quiz"               element={<Quiz />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
