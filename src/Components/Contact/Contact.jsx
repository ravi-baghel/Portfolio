
import React, { useRef, useState } from 'react'
import {ToastContainer, toast} from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import emailjs from '@emailjs/browser'

export const Contact = () => {

  const form = useRef();
  const [isSent, setIsSent] = useState(false);

  const sendEmail = (e) =>
  {
    e.preventDefault();

    emailjs.sendForm(
      "service_fuw8o77",
      "template_m3htszh",
      form.current,
      "9xEm3LLtqN0FdSmiW"
    )
    .then( ()=> {
      setIsSent(true);
      form.current.reset(); 
      toast.success("Message sent succesfully",{
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true, 
        pauseOnHover: true,
        draggable: true,
        theme: 'dark',
      });
  }, (error) => {
    console.error("Error sending message!!", error)
    toast.error("Cant send message right now. Please try again",{
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true, 
        pauseOnHover: true,
        draggable: true,
        theme:'dark',
        
      });
    
  }
);
  };

  return (
    <section id="Contact" className='flex flex-col items-center justify-center py-16 px-[12vw] md:px-[7vw] lg:px-[20vw]'>
      
      <ToastContainer/>

       <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">Contact</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          Having queries??
        </p>
      </div>

      <div className=' w-full max-w-md bg-[#0d081f] p-6 rounded-lg shadow-lg border border-gray-700'>
        <h3 className='text-xl font-semibold text-white text-center'>
          Connect with me
        </h3>

        <form ref={form} onSubmit={sendEmail} className='mt-4 flex flex-col space-y-4'>
          <input type="email" name='useremail' placeholder='Your Email' required className='w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-600 ' />

          <input type="text" name='username' placeholder='Your Name' required className='w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-600 ' />

          <input type="text" name='subject' placeholder='Subject' required className='w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-600 ' />

          <textarea name="message" placeholder='message' rows="4" className='w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-600'></textarea>

          <button type='submit' className='w-full bg-linear-to-r from-purple-600 to-pink-500 py-3 text-white font-semibold  rounded-md hover:opacity-90 transition cursor-pointer'>Submit</button>
        </form>
      </div>

    </section>
  )
}
