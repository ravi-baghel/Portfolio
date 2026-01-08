import { Navbar } from './Components/Navbar/Navbar'
import { Education } from './Components/Education/Education'
import { Projects } from './Components/Projects/Projects'
import { About } from './Components/About/About'
import { Contact } from './Components/Contact/Contact'
import { Skills } from './Components/Skills/Skills'
import Footer from './Components/Footer/Footer'




function App() {
  

  return (
    <div className="bg-[#050414]">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-size-[14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      <div id="About" className="relative pt-8">
        <Navbar />
        <About />  
        <Skills />   
        <Projects />    
        <Education />      
        <Contact />
        <Footer />
             
        
        


      </div>
     
    </div>
  )
}

export default App
