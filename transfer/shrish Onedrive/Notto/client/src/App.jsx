import React, { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Login from './pages/login'
import Signup from './pages/Signup'
import Entry from './pages/Entry'
import Home from './pages/Home'
import SavedNotes from './pages/SavedNotes'
import Navbar from './components/Navbar'
import isLoggedIn from './utils/LoginStatus'
import UpdateNote from './components/UpdateNote'
import NoteByPrompt from './pages/NoteByPrompt'
import Profile from './pages/Profile'
import ProtectedRoute from './components/ProtectedRoute';
const App = () => {
  const [loginInfo,setLoginInfo] = useState(false);
  useEffect(()=>{
    setLoginInfo(isLoggedIn());
  },[])
  return (
    <>
      {loginInfo && <Navbar/>}
      <Routes>
  <Route path='/' element={<Entry />} />
  <Route path='/login' element={<Login />} />
  <Route path='/signup' element={<Signup />} />

  <Route
    path='/profile'
    element={
      <ProtectedRoute>
        <Profile />
      </ProtectedRoute>
    }
  />
  <Route
    path='/home'
    element={
      <ProtectedRoute>
        <Home />
      </ProtectedRoute>
    }
  />
  <Route
    path='/savedNotes'
    element={
      <ProtectedRoute>
        <SavedNotes />
      </ProtectedRoute>
    }
  />
  <Route
    path='/updateNote'
    element={
      <ProtectedRoute>
        <UpdateNote />
      </ProtectedRoute>
    }
  />
  <Route
    path='/noteByPrompt'
    element={
      <ProtectedRoute>
        <NoteByPrompt />
      </ProtectedRoute>
    }
  />
</Routes>
  
    </>
  )
}

export default App
