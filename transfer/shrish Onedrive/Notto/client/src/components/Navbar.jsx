import React from 'react'
import Logout from './Logout'

const Navbar = () => {
  return (
    <nav className="bg-white  px-10 py-6 flex items-center justify-between w-full max-w-6xl mx-auto mt-6">
      <span className="text-3xl font-extrabold text-indigo-700 tracking-wide"><a href='/home'>Notto</a></span>
      <div className="flex items-center space-x-12">
        <a href="/home" className="text-lg font-semibold text-gray-700 hover:text-indigo-600  transition duration-200">Home</a>
        <a href="/noteByPrompt" className="text-lg font-semibold text-gray-700 hover:text-indigo-600  transition duration-200">Generate By AI</a>
        <a href="/savedNotes" className="text-lg font-semibold text-gray-700 hover:text-indigo-600  transition duration-200">Saved Notes</a>
        <a href="/profile" className="text-lg font-semibold text-gray-700 hover:text-indigo-600  transition duration-200">Profile</a>
        <span className="ml-4"><Logout /></span>
      </div>
    </nav>
  )
}

export default Navbar