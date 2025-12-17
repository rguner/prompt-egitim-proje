import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Results from './pages/Results'; // We'll create this next
import Saved from './pages/Saved'; // We'll create this next

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/results" element={<Results />} />
          <Route path="/saved" element={<Saved />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
