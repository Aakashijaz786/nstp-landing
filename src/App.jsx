import { BrowserRouter, Routes, Route } from 'react-router-dom';
import IncubationLandingPage from './IncubationLandingPage';

// App.jsx only defines the route. The whole page lives in IncubationLandingPage.jsx.
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<IncubationLandingPage />} />
      </Routes>
    </BrowserRouter>
  );
}
