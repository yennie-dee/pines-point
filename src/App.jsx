import React from 'react'

function App() {
  return (
    <div className="min-h-screen bg-teal-dark">
      {/* Hero Section with Poster */}
      <section className="flex items-center justify-center min-h-screen p-4 md:p-8 lg:p-12">
        <div className="w-full max-w-6xl">
          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4 md:p-8 shadow-2xl">
            <img 
              src="/pines-point.PNG" 
              alt="Pines Point - 10 Acres" 
              className="w-full h-auto rounded-lg shadow-xl"
            />
          </div>
        </div>
      </section>
    </div>
  )
}

export default App

