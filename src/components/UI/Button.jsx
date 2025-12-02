import React from 'react'

const Button = ({className,text}) => {
  if (!text) return null;
  return (
    <button className={"custom-button " + (className ? ` ${className}` : '')}>
      {text}
    </button>
  )
}

export default Button
