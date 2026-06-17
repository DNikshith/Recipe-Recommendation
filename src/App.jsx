import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Login from './Login';
import Signup from './Signup';
import Chat from './chat';
import Favorites from './Favorites';   // ⭐ ADDED

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <BrowserRouter>
      <Routes>

        <Route 
          path="/" 
          element={<Login setIsAuthenticated={setIsAuthenticated} />} 
        />

        <Route 
          path="/signup" 
          element={<Signup />} 
        />

        <Route 
          path="/chatbot" 
          element={
            isAuthenticated ? <Chat /> : <Navigate to="/" />
          } 
        />

        {/* ⭐ FAVORITES PAGE ROUTE ⭐ */}
        <Route 
          path="/favorites" 
          element={
            isAuthenticated ? <Favorites /> : <Navigate to="/" />
          } 
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
