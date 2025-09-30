import React from 'react'
import { portfolioData } from '../data/portfolioData'

const About = () => {
  return (
    <section id="about" className="py-20 bg-gray-800">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">About Me</h2>
        
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-700 rounded-lg p-8">
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              I'm a passionate frontend developer specializing in React and modern web technologies. 
              I love creating user-friendly applications that solve real-world problems.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              <div className="text-center p-4 bg-gray-600 rounded-lg">
                <h4 className="font-semibold text-white mb-2">Location</h4>
                <p className="text-gray-300">{portfolioData.personalInfo.location}</p>
              </div>
              
              <div className="text-center p-4 bg-gray-600 rounded-lg">
                <h4 className="font-semibold text-white mb-2">Email</h4>
                <p className="text-gray-300">{portfolioData.personalInfo.email}</p>
              </div>
              
              <div className="text-center p-4 bg-gray-600 rounded-lg">
                <h4 className="font-semibold text-white mb-2">Status</h4>
                <p className="text-green-400">Available for work</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About