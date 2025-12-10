import Link from 'next/link'

const Footer = () => {
  return (
    <div className='fixed inset-x-0 bottom-0 z-50 bg-gray-600 text-white p-3 text-center shadow-lg'>
      <p className='text-sm mb-1'>May our God be with You</p>
      
      <p className='text-xs'>
        developed by{' '}
        <Link href="https://www.linkedin.com/in/gradi-puata/" target='_blank' className='underline hover:text-gray-200 transition-colors'>
          Gradi Puata
        </Link>
      </p>
    </div>
  )
}

export default Footer