import React from 'react'
import { portfolioData } from '../data/portfolioData'

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-20">
      <div className="container mx-auto px-6 text-center">
        <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center">
          <span className="text-4xl font-bold text-white">FB</span>
        </div>

        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          {portfolioData.personalInfo.name}
        </h1>

        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          {portfolioData.personalInfo.title}
        </p>

        <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
          {portfolioData.personalInfo.bio}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
            Get In Touch
          </button>
          
          <button className="border border-gray-600 hover:border-gray-400 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
            Download CV
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero