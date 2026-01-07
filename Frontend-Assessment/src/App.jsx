import React, { useState } from 'react';
import {Sun, User, Mail, Phone, Send, CheckCircle} from 'lucide-react';
import axios from 'axios'
const API_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000"

export default function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    number: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    try{
      const response = await axios.post(`${API_URL}/form/submit`, {
        name: formData.name,
        email: formData.email, 
        number: formData.number
      })

      setSubmitted(true);

    }catch(error){
      console.error("Error in handleSubmit.", error.message)
    }
    
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', number: '' });
    }, 3000);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-orange-400 via-red-500 to-red-600 p-4 font-sans">
      
      <div className="w-full max-w-md bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl overflow-hidden transform transition-all hover:scale-[1.01] duration-300">
        
        <div className="bg-orange-50 p-6 border-b border-orange-100 flex flex-col items-center justify-center text-center space-y-2">
          <div className="p-3 bg-orange-100 rounded-full text-orange-500 animate-pulse">
            <Sun size={48} strokeWidth={1.5} />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Good Morning!</h1>
          <p className="text-gray-500 text-sm">Let's start the day by connecting.</p>
        </div>

        <div className="p-8">
          {submitted ? (
            <div className="flex flex-col items-center justify-center space-y-4 py-8 text-center animate-in fade-in zoom-in duration-300">
              <CheckCircle size={64} className="text-green-500" />
              <h2 className="text-xl font-semibold text-gray-800">You're all set!</h2>
              <p className="text-gray-500">Have a wonderful day ahead.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700 ml-1">Full Name</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User size={18} className="text-gray-400 group-focus-within:text-orange-500 transition-colors" />
                  </div>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all duration-200"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700 ml-1">Email Address</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Mail size={18} className="text-gray-400 group-focus-within:text-orange-500 transition-colors" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all duration-200"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-gray-700 ml-1">Phone Number</label>
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Phone size={18} className="text-gray-400 group-focus-within:text-orange-500 transition-colors" />
                  </div>
                  <input
                    type="tel"
                    name="number"
                    required
                    value={formData.number}
                    onChange={handleChange}
                    placeholder="+91-2345678987"
                    className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-gray-50 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 transition-all duration-200"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 border border-transparent rounded-xl shadow-lg text-sm font-semibold text-white bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transform active:scale-[0.98] transition-all duration-200"
              >
                Start the Day <Send size={16} />
              </button>
            </form>
          )}
        </div>
        
        <div className="h-1.5 w-full bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500"></div>
      </div>
    </div>
  );
}