import React from 'react'
import { Typewriter } from 'react-simple-typewriter'
import Tilt from 'react-parallax-tilt'
import profileImage from '../../assets/profile2.png'

export const About = () => {
  return (
    <section id="About" className='py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32'>
      <div className='text-center flex flex-col-reverse md:flex-row justify-center items-center'>
        {/* Left side */}
        <div className='md:w-1/2 text-center md:text-left mt-8 md:mt-0'>
          {/* Greetings */}
          <h1 className='text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-2 leading-tight'>
            Hii, I am
          </h1>
          <h2 className='text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight'>
            Ravi Baghel
          </h2>

          {/* skill typing */}
          <h3 className='text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight'>
            <Typewriter
            words={["React Developer", "Backend Developer"]}
            loop={0}
            cursor
            cursorStyle="|"
            typeSpeed={100}
            deleteSpeed={50}
            delaySpeed={2000}
            />       
          </h3>

          {/* about me */}
          <p className='text-xs sm:text-base md:text-base text-gray-300 mb-10 leading-relaxed '>I am a passionate frontend developer who enjoys turning ideas into interactive and responsive web experiences. I work primarily with React and Tailwind CSS, focusing on clean design, usability, and performance. I love learning new technologies, experimenting with UI animations, and improving my skills through real-world projects. My goal is to build applications that are both visually appealing and easy to use.</p>

          <a href='https://drive.google.com/file/d/1I_1Qoiwi5n4Nc805sCEmBIXWznrpHMdW/view?usp=sharing' target='_blank' rel='noopener noreferrer' className='inline-block text-white py-1.5 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105'
          style={{
            background: 'linear-gradient(90deg, #8245ec, #a855f7)',
            boxShadow: '0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec'
          }}>Download CV</a>

        </div>

        {/* right */}
        {/* check here ml-24 */}
       <div className="md:w-1/2 flex justify-center md:justify-end">
  <Tilt
    className="w-44 h-44 sm:w-64 sm:h-64 md:w-[20rem] md:h-[20rem]"
    tiltMaxAngleX={20}
    tiltMaxAngleY={20}
    perspective={1000}
    scale={1.05}
    transitionSpeed={1000}
    gyroscope={true}
  >
    {/* Image Wrapper */}
    <div className="relative w-full h-full group flex items-center justify-center">

      {/* PNG Image */}
      <img
        src={profileImage}
        alt="Ravi Baghel"
        className="w-full h-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)] z-10"
      />

      {/* Hover Circle (linear expansion) */}
      <div
        className="
          absolute
          w-0 h-0
          rounded-full
          border-4 border-purple-500
          group-hover:w-[115%]
          group-hover:h-[130%]
          group-hover:mr-10
          transition-all duration-300 ease-out
        "
      ></div>
      

    </div>
  </Tilt>
</div>



          





















        
      </div> 
      
                
           
         
                  
    </section>
  )
}
