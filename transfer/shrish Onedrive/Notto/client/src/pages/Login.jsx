import React, { useState } from 'react'
import axios from "axios";
import {useNavigate} from "react-router-dom";

const Login = () => {
  const [formData,setFormData] = useState({email:"",password:""});
  const [showPass,setShowPass] = useState(false);
  const navigate = useNavigate();
  
  const handleChange = (e)=>{
    setFormData({...formData,
        [e.target.name]:e.target.value
    })
  };

  const handleSubmit = async ()=>{
    if(!formData.email||!formData.password){
        alert("Enter all your details");
        return;
    }
    
    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData,
        { headers: { "Content-Type": "application/json" } }
      );

      const data = res.data;
      localStorage.setItem("token", data.token);
      localStorage.setItem('email',formData.email)
      alert("Logged in Successfully");
      
      setFormData({ email: "", password: "" });
      navigate("/home");
    } catch (error) {
      if (error.response) {
        const serverMsg = error.response.data?.msg || error.response.statusText;
        alert(`Login failed: ${serverMsg} (status ${error.response.status})`);
      } else if (error.request) {
        alert("No response from server. Check backend or network.");
      } else {
        alert(`Error: ${error.message}`);
      }
    }
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-8">Welcome Back</h2>
        
        <div className="space-y-6">
          <div>
            <input 
              type='text' 
              placeholder='Enter Email'  
              name='email' 
              onChange={handleChange} 
              value={formData.email}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition duration-200"
            />
          </div>
          
          <div className="relative">
            <input 
              type={!showPass?"password":"text"} 
              placeholder='Enter password'  
              name='password' 
              onChange={handleChange} 
              value={formData.password}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition duration-200"
            />
            <button 
              type="button"
              onClick={()=>{setShowPass(!showPass)}}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition duration-200"
            >
              {showPass ? "Hide" : "Show"}
            </button>
          </div>
          
          <button 
            onClick={handleSubmit}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            Log In
          </button>
        </div>
        
        <p className="text-center text-gray-600 mt-6">
          Don't have an account? 
          <a href='/signUp'>
          <span className="text-blue-600 hover:text-blue-700 cursor-pointer font-medium ml-1">
            Sign up
          </span>
          </a>
        </p>
      </div>
    </div>
  )
}

export default Login