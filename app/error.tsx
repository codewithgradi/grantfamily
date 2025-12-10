'use client'
import Link from 'next/link';


const ErrorPage = () => {
  return (
    // 1. Full Screen Layout: Center content vertically and horizontally
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      
      {/* 2. Error Card: Max width, prominent styling */}
      <div className="text-center max-w-lg w-full p-10 bg-white rounded-xl shadow-2xl border-t-8 border-red-500 space-y-8">
        
        {/* Error Code & Large Header */}
        <p className="text-8xl font-extrabold text-red-500">
          404
        </p>
        
        <h1 className="text-4xl font-bold text-gray-800">
          Page Not Found
        </h1>
        
        {/* Message */}
        <p className="text-lg text-gray-600">
          We're sorry, but the page you were looking for could not be located. It might have been moved or deleted.
        </p>
      </div>
    </div>
  )
}

export default ErrorPage;