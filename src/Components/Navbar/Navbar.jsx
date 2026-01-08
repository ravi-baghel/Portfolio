import React, { useEffect, useState } from 'react'
import {FiMenu, FiX} from 'react-icons/fi'
import {FaGithub, FaLinkedin} from 'react-icons/fa'
import { FaK } from 'react-icons/fa6'

export const Navbar = () => {
    const [isOpen, setIsopen] = useState(false)
    const [activeSection, setActiveSection] = useState("")
    const [isScrolled, setIsscrolled] = useState(false)



   useEffect(() => {
  const handleScroll = () => {
    setIsscrolled(window.scrollY > 50);

    const sections = menuItems.map(item =>
      document.getElementById(item.id)
    );

    const scrollPosition = window.scrollY + 120; // offset for navbar height

    sections.forEach(section => {
      if (!section) return;

      const top = section.offsetTop;
      const height = section.offsetHeight;

      if (scrollPosition >= top && scrollPosition < top + height) {
        setActiveSection(section.id);
      }
    });
  };

  window.addEventListener("scroll", handleScroll);
  return () => window.removeEventListener("scroll", handleScroll);
}, []);


    const handleMenuItemClick = (secId) => {
        setActiveSection(secId);
        setIsopen(false)

         const section = document.getElementById(secId);
        if (section) {
         section.scrollIntoView({ behavior: "smooth" });
             }
        };
    

    const menuItems = [
        {id: "About", label: "About"},
        {id: "Skills", label: "Skills"},     
        {id: "Projects", label: "Projects"},
        {id: "Education", label: "Education"},
        {id: "Contact", label:"Contact"}
        
    ]






  return (
    <nav className={`fixed top-0 w-full z-50 transition duration-300 px-[7vw] md:px-[7vw]
 lg:px-[20vw] ${isScrolled? "bg-[#050414]/60 backdrop-blur-md shadow-md":"bg-[#050414]/0" }`}>
        <div className="text-white py-5 flex justify-between items-center ">
            <div className="text-lg font-semibold cursor-pointer">
                <span className="text-[#8245ec]">&lt;</span>
                <span className="text-white">Ravi</span>
                <span className="text-[#8245ec]">/</span>
                <span className="text-white">Baghel</span>
                <span className="text-[#8245ec]">&gt;</span>
            </div>


            <ul className="hidden md:flex space-x-8 text-gray-300">
              {menuItems.map((item) => 
               <li key={item.id} className={`cursor-pointer hover:text-[#8245ec] ${
                 activeSection === item.id ? "text-[#8245ec]" : "" 
                }`}>
                <button onClick={() => handleMenuItemClick(item.id)}>  {item.label}</button></li>
               )}
            </ul>
        
         {/* Social Media Icons */}
        <div className="hidden md:flex space-x-4"> 
        
            <a href="https://github.com/ravi-baghel" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#8245ec]"> <FaGithub size={24} /></a>
           

        
            <a href="https://www.linkedin.com/in/baghelravi/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#8245ec]"> <FaLinkedin size={24} /></a>
        
        </div>

        <div className='md:hidden'>
               {
                isOpen?(
                    <FiX className="text-3xl text-[#8245ec] cursor-pointer " onClick={()=> setIsopen(false)} /> 
                ) : (
                    <FiMenu className="text-3xl text-[#8245ec] cursor-pointer" onClick={() => setIsopen(true)} />
                )               }


        </div>

        
        </div>
        {/* Mobile menu items */}
        { isOpen && (
            <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-4/5 bg-[#050414]/40 bg-opacity-50 backdrop-blur-lg z-50 shadow-lg rounded-lg">
                <ul className="flex flex-col items-center py-4 space-y-4 text-gray-300">
                    {menuItems.map((item)=> (
                        <li key={item.id} className={`cursor-pointer hover:text-[#8245ec]
                         ${activeSection === item.id ? "text-[#8245ec]" : "" 
                        }`}> 
                            <button onClick={() => handleMenuItemClick(item.id)}>{item.label}</button>   
                        </li>)
                    )}
                
                    <div className="space-x-4 ">
                        <a href="https://github.com/ravi-baghel" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#8245ec]"> <FaGithub size={24} /></a> 
           

        
                        <a href="https://www.linkedin.com/in/baghelravi/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#8245ec]"> <FaLinkedin size={24} /></a>


                    </div>
                    
                </ul>
            </div>
        )}


    </nav>

  )
}
