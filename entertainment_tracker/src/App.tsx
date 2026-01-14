import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import AddItem from './pages/AddItem';
import EditItem from './pages/EditItem';
import CategoryPage from './pages/CategoryPage';
import { EntertainmentProvider } from './context/EntertainmentContext';
import { AnimatePresence } from 'framer-motion';

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="add" element={<AddItem />} />
          <Route path="edit/:id" element={<EditItem />} />
          <Route path="movies" element={<CategoryPage category="Movie" title="Filmes" />} />
          <Route path="series" element={<CategoryPage category="Series" title="Séries" />} />
          <Route path="games" element={<CategoryPage category="Game" title="Jogos" />} />
          <Route path="books" element={<CategoryPage category="Book" title="Livros" />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <EntertainmentProvider>
      <Router>
        <AnimatedRoutes />
      </Router>
    </EntertainmentProvider>
  );
}

export default App;
