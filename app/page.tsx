import { Parkinsans } from 'next/font/google'
import About from './sections/About'
import Hero from './sections/Hero'
import Services from './sections/Services'
import Why from './sections/Why'
import Partner from './sections/Partner'

export default function page() {
  return (
    <div>

    <Hero/>
    <About/>
    <Services />
    <Why/>
    <Partner/>
    
      
    </div>
  )
}
