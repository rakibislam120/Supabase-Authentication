import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function SignUp() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const { signUp } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    const { data, error } = await signUp(email, password)
    if (error) return setError(error.message)
    navigate('/')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 p-6">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 border border-purple-100">

       
        <div className="text-center mb-8">
          <div className="mx-auto w-14 h-14 bg-purple-100 rounded-full flex items-center justify-center">
            <div className="w-6 h-6 bg-purple-400 rounded-md"></div>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mt-4">Join Us Today</h1>
          <p className="text-gray-500 text-sm mt-1">Create your account</p>
        </div>

 
        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg 
                       text-gray-800 placeholder-gray-400 focus:ring-2 
                       focus:ring-purple-400 outline-none transition"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            type="email"
          />

          <input
            className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg 
                       text-gray-800 placeholder-gray-400 focus:ring-2 
                       focus:ring-purple-400 outline-none transition"
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />

          {error && <div className="text-red-500 text-sm">{error}</div>}

          <button
            className="w-full py-3 rounded-lg bg-purple-600 text-white font-medium 
                       hover:bg-purple-700 transition shadow-md shadow-purple-600/20"
          >
            Create account
          </button>
        </form>

     
        <div className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <a href="/signin" className="text-purple-600 hover:underline font-medium">
            Sign In
          </a>
        </div>
      </div>
    </div>
  )
}