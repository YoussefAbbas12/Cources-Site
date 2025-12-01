import React from 'react'
import Feature from './Feature'

const Features = () => {
  return (
    <div className='feature-container'>
      <Feature image="assets/icons-01.png" title="Fast Performance" content="Optimized for a smaller build size, faster dev compilation and dozens of other improvements."/>
      <Feature image="assets/icons-02.png" title="Perfect Responsive" content="Our template is full perfect for all device. You can visit our template all device easily."/>
      <Feature image="assets/icons-03.png" title="Fast & Friendly Support" content="We are provide 24 hours support for all clients.You can purchase without hesitation."/>
      <Feature image="assets/icons-04.png" title="Easy to Use" content="Create your own custom template or section by copying, pasting, and assembling."/>
    </div>
  )
}

export default Features
