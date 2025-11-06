import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Link, Routes, Route } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css';
import ReactQueryPage from './ReactQueryPage'
import Navbar from './component/Navbar'
import Login from './pages/Login'
import { ClipLoader } from "react-spinners";
import Mybooks from './pages/Mybooks'

function App() {
  const [loading, setLoading] = useState(false);
  const [authenticate, setAuthenticate] = useState(false); // ture 로그인이 됨
  const [userId, setUserId] = useState('');

  const handleLogout = () => {
    setLoading(true);
    setAuthenticate(false);
    
  }

  useEffect(() => {
    
  }, [authenticate]);

  return (
    <div>
              <ClipLoader
          color={'#000'}
          loading={loading}
        />
      <Navbar authenticate={authenticate} userId={userId} handleLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<ReactQueryPage />} />
        <Route path="/login" element={<Login setAuthenticate={setAuthenticate} setUserId={setUserId} />} />
        <Route path="/my" element={<Mybooks />} />
      </Routes>
    </div>
  )
}

export default App
