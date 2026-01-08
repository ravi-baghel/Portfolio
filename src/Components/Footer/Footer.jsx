import React from 'react'
import { FaLinkedin, FaGithub } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className='text-white py-8 px-[12vw] md:px-[7vw] lg:px-[20vw]'>
      <div className='container mx-auto text-center flex flex-row justify-center'>
        <span className='text-xl font-semibold text-white'>Created by</span>&nbsp;<h2 className='text-xl font-semibold text-purple-600'>
          Ravi Baghel
        </h2>

      </div>
      <div className='flex flex-wrap justify-center space-x-4 mt-6'>

        {[
          {icon:<FaLinkedin/>, link:"https://www.linkedin.com/in/baghelravi/"},
          {icon:<FaGithub/>, link:"https://github.com/ravi-baghel"},
        ].map((item, index) => (
          <a href={item.link} key={index} target='_blank' rel='noopener noreferrer' className='text-xl hover:text-purple-500 transition-transform transform hover:scale-105'>
            {item.icon}
          </a>
        ))}

      </div>

    </footer>
  )
}

export default Footer;