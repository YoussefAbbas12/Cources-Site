import React from 'react'

const Feature = ({image ,title , content}) => {
  return (
    <div className="feature-card">
      <img src={image} alt={title} loading='lazy'/>
        <div className="feature-item">
            <h2>{title}</h2>
            <p>{content}</p>
        </div>
    </div>
  )
}

export default Feature
