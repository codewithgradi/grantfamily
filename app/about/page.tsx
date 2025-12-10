'use client'
import {motion} from 'framer-motion'
const About = () => {
  return (
    // 1. Main Container: Add padding and a clean background
    <motion.div
       initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{duration:0.8,type:'spring',stiffness:100}}
      className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-blue-700 sm:text-5xl">
            About Our Church
          </h1>
          <p className="mt-3 text-xl text-gray-500">
            Finding a community and purpose in one place.
          </p>
        </div>

        {/* Content Grid: Uses grid to stack on mobile, and display side-by-side on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Text Section */}
          <div className="space-y-8">
            <div className="p-6 bg-gray-50 rounded-xl shadow-md">
              <h2 className="text-3xl font-bold text-gray-900 mb-4 border-b pb-2">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. 
                Unde dolor inventore voluptatem laboriosam veniam voluptas sit, 
                reiciendis soluta harum, enim culpa cum nam repudiandae! Libero 
                totam atque harum culpa quos? Lorem ipsum dolor sit, amet consectetur 
                adipisicing elit. Reprehenderit, omnis.
              </p>
            </div>
            
            {/* You could add a second section here, like "Our Vision" */}
            <div className="p-6 bg-gray-50 rounded-xl shadow-md">
              <h2 className="text-3xl font-bold text-gray-900 mb-4 border-b pb-2">
                Our Values
              </h2>
              <ul className="text-lg text-gray-600 list-disc list-inside space-y-2">
                <li>Faith in Action</li>
                <li>Community Service</li>
                <li>Humble Worship</li>
              </ul>
            </div>
          </div>

          {/* Map Section */}
          <div className="rounded-xl overflow-hidden shadow-2xl">
            <h2 className="sr-only">Our Location</h2>
            
            {/* The iframe is now responsible and fills its container */}
            <iframe 
                // !!! IMPORTANT: You MUST replace this placeholder URL with your actual Google Maps embed code
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3459.7233073529414!2d30.987969875693153!3d-29.87225252331324!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1ef7a9a41ac76177%3A0x9b0388044246e35c!2sGrant%20Family%20Church!5e0!3m2!1sen!2sza!4v1765385186375!5m2!1sen!2sza"
                title="Church Location Map"
                // Tailwind classes for 100% width and responsive aspect ratio
                className="w-full h-96 lg:h-full min-h-[400px]" 
                style={{ border: 0 }} // Use JS style object for border:0
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
          
        </div>
      </div>
    </motion.div>
  );
};

export default About;