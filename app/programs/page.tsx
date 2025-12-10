'use client'
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { motion } from 'framer-motion'



const Programs = () => {
  return (
    // 1. Main Container: Full viewport height, clean background, centered content
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{duration:0.8,type:'spring',stiffness:100}}
      className="min-h-screen bg-blue-50 flex items-center justify-center p-4 sm:p-8">
      
      {/* 2. Content Wrapper: Reduced max width and padding for a smaller footprint */}
      <div className="max-w-3xl w-full p-8 bg-white rounded-2xl shadow-xl space-y-8">
        
        {/* Title is reduced from 8xl to 4xl/5xl */}
        <h1 className="text-center text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-700 leading-snug">
          Weekly Programs Schedule
        </h1>

        {/* 3. Program Schedule: Maintains flex layout and blue accents */}
        <div className="flex flex-col md:flex-row justify-around space-y-6 md:space-y-0 md:space-x-6 text-center">
          
          {/* Pray Meeting Card */}
          <div className="p-6 bg-blue-100 rounded-lg shadow-md border border-blue-200 flex-1 transition duration-200 hover:bg-blue-200">
            {/* Reduced text size */}
            <p className="text-2xl font-bold text-blue-800 mb-1">Pray Meeting</p>
            <p className="text-xl font-semibold text-blue-600">18:00</p>
          </div>
          
          {/* Bible Study Card */}
          <div className="p-6 bg-blue-100 rounded-lg shadow-md border border-blue-200 flex-1 transition duration-200 hover:bg-blue-200">
            {/* Reduced text size */}
            <p className="text-2xl font-bold text-blue-800 mb-1">Bible Study</p>
            <p className="text-xl font-semibold text-blue-600">18:00</p>
          </div>

        </div>

        {/* 4. Action Buttons: Centered and standard size */}
        <div className="flex justify-center space-x-4 pt-4">
          
          {/* Buttons are now standard 'default' size but retain color */}
          <Link href={'/about'}>
          <Button 
            className="px-6 py-3 text-lg bg-blue-600 hover:bg-blue-700 text-white shadow-md transition duration-200"
            size="default" 
          >
            Learn More
            </Button>
            </Link>
          
          
          
        </div>
      </div>
    </motion.div>
  )
}

export default Programs