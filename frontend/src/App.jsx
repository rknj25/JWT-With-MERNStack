import React from 'react'
import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Profile from './pages/Profile';
import Navbar from './components/Navbar';

const App = () => {
  return (
    <BrowserRouter>
         <Navbar />
      <Routes>
        <Route path='/' element={<Navigate to="/signup" />}/>
        <Route path='/signup' element={<Signup/>} />
        <Route path='/login' element={<Login/>}/>
        <Route path='/profile' element={<Profile/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
