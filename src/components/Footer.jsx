import React from 'react'

const Footer = () => {
  const date = new Date().getFullYear();
  return (
    
   <footer className='bg-gray-900 text-white text-center py-4 shadow-md'>
         <p>Muthukumar@{date}</p>
   </footer>
  )
}

export default Footer
