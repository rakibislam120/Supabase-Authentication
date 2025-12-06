import React from 'react'
import { useAuth } from '../contexts/AuthContext'

export default function Dashboard() {
  const { user, signOut } = useAuth()

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">

  
      <header className="bg-white/80 backdrop-blur-xl border-b border-purple-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-purple-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">B</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Your Notes</h1>
          </div>

          <button
            onClick={signOut}
            className="px-6 py-2.5 bg-gradient-to-r from-red-500 to-rose-600 text-white font-medium 
                       rounded-lg hover:from-red-600 hover:to-rose-700 transition shadow-lg shadow-red-500/20"
          >
            Log Out
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="bg-white rounded-3xl shadow-xl border border-purple-100 p-10 mb-12 
                        bg-gradient-to-br from-purple-50/50 to-pink-50/30">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-4xl font-bold text-gray-800">
                Welcome back, <span className="text-purple-700">{user?.email.split('@')[0]}</span> 
              </h2>
              <p className="text-lg text-gray-600 mt-3">
                Are you ready to inspire the world today !
              </p>
            </div>
            <div className="text-7xl opacity-20">Let's go</div>
          </div>
        </div>


        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white rounded-2xl shadow-lg border border-purple-100 p-6 text-center">
            <p className="text-4xl font-bold text-purple-700">12</p>
            <p className="text-gray-600 mt-1">Published Posts</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg border border-purple-100 p-6 text-center">
            <p className="text-4xl font-bold text-pink-600">842</p>
            <p className="text-gray-600 mt-1">Total Views</p>
          </div>
          <div className="bg-white rounded-2xl shadow-lg border border-purple-100 p-6 text-center">
            <p className="text-4xl font-bold text-indigo-600">3</p>
            <p className="text-gray-600 mt-1">Drafts</p>
          </div>
        </div>

       
        <div className="mb-8 flex justify-between items-center">
          <h3 className="text-2xl font-bold text-gray-800">Your Recent Posts</h3>
          <button className="px-6 py-3 bg-purple-600 text-white rounded-xl hover:bg-purple-700 
                             transition font-medium shadow-lg shadow-purple-600/20">
            + New Post
          </button>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          
          <article className="bg-white rounded-2xl shadow-lg border border-purple-100 overflow-hidden 
                              hover:shadow-2xl hover:border-purple-300 transition-all duration-300 group">
            <div className="h-2 bg-gradient-to-r from-purple-500 to-pink-500"></div>
            <div className="p-6">
              <h4 className="text-xl font-bold text-gray-800 group-hover:text-purple-700 transition mb-3">
                How to build lean body
              </h4>
              <p className="text-gray-600 line-clamp-3">
                A complete step-by-step guide with experienced trainer
              </p>
              <div className="flex justify-between items-center mt-5 text-sm">
                <span className="text-gray-500">Mar 15, 2025</span>
                <span className="text-purple-600 font-medium">218 reads</span>
              </div>
            </div>
          </article>

          <article className="bg-white rounded-2xl shadow-lg border border-purple-100 overflow-hidden 
                              hover:shadow-2xl hover:border-purple-300 transition-all duration-300 group">
            <div className="h-2 bg-gradient-to-r from-indigo-500 to-purple-500"></div>
            <div className="p-6">
              <h4 className="text-xl font-bold text-gray-800 group-hover:text-purple-700 transition mb-3">
                Modern User Interface
              </h4>
              <p className="text-gray-600 line-clamp-3">
                Make your design more accurate with real life information
              </p>
              <div className="flex justify-between items-center mt-5 text-sm">
                <span className="text-gray-500">Feb 28, 2025</span>
                <span className="text-purple-600 font-medium">500 reads</span>
              </div>
            </div>
          </article>

          <article className="bg-white rounded-2xl shadow-lg border border-purple-100 overflow-hidden 
                              hover:shadow-2xl hover:border-purple-300 transition-all duration-300 group">
            <div className="h-2 bg-gradient-to-r from-pink-500 to-rose-500"></div>
            <div className="p-6">
              <h4 className="text-xl font-bold text-gray-800 group-hover:text-purple-700 transition mb-3">
                Tips for writing better video content
              </h4>
              <p className="text-gray-600 line-clamp-3">
                Master storytelling and  formatting that actually work in 2025...
              </p>
              <div className="flex justify-between items-center mt-5 text-sm">
                <span className="text-gray-500">Feb 10, 2025</span>
                <span className="text-purple-600 font-medium">156 reads</span>
              </div>
            </div>
          </article>
        </div>

      </div>
    </div>
  )
}