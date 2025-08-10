import { useState } from 'react';
import { Routes, Route } from "react-router-dom";
import './App.css';
import { Locations } from './pages/Locations';
import { LocationList } from './components/LocationList';

const App: React.FC = () => {
  const [count, setCount] = useState(0);

  return (
    <>
      <Routes>
        <Route path="/" element={<Locations />} />
        <Route path="/list" element={<LocationList />} />
      </Routes>
    </>
  );
}

export default App;
