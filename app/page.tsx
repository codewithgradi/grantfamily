'use client'
import {motion } from 'framer-motion'
export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{duration:0.8, type:'spring',stiffness:100}}
      className='min-h-screen bg-gray-50 flex flex-col'> 
      
      
      
      <main className="flex grow items-center justify-center p-4">
        
        <div className="max-w-6xl w-full">
          
          <div className="my-10 text-center space-y-4">
            <h1 className="font-extrabold text-7xl md:text-8xl text-blue-700 leading-tight">
              Welcome Home
            </h1>
            <p className="font-medium text-xl md:text-2xl text-gray-600">
              Finding a community and purpose in one place
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            
            <div className="flex flex-col items-center p-10 rounded-xl bg-white shadow-xl hover:shadow-2xl transition duration-300 transform hover:scale-[1.02] border border-gray-100">
              <h1 className="text-2xl font-bold text-blue-600 mb-2">Obedience</h1>
              <p className="text-sm font-semibold text-gray-400 mb-4">Mark 4 : 13</p>
              <p className="text-center text-gray-600 italic">"Lorem ipsum dolor, sit amet consectetur..."</p>
            </div>
            
            <div className="flex flex-col items-center p-10 rounded-xl bg-white shadow-xl hover:shadow-2xl transition duration-300 transform hover:scale-[1.02] border border-gray-100">
              <h1 className="text-2xl font-bold text-blue-600 mb-2">Sacrifice</h1>
              <p className="text-sm font-semibold text-gray-400 mb-4">John 14 : 13</p>
              <p className="text-center text-gray-600 italic">"Lorem ipsum dolor sit amet consectetur,"</p>
            </div>            
            <div className="flex flex-col items-center p-10 rounded-xl bg-white shadow-xl hover:shadow-2xl transition duration-300 transform hover:scale-[1.02] border border-gray-100">
              <h1 className="text-2xl font-bold text-blue-600 mb-2">Forgiveness</h1>
              <p className="text-sm font-semibold text-gray-400 mb-4">Joshua 9 : 10</p>
              <p className="text-center text-gray-600 italic">"Lorem ipsum dolor sit amet consectetur"</p>
            </div>
          </div>
          
        </div>
      </main>
      
    </motion.div>
  );
}