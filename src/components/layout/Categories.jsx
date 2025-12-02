import React from 'react'

const Categories = () => {
  return (
    <section className="categories">
        <div className="text">
            <h2>Courses that suit all your interests.</h2>
            <p>Explore a diverse world of courses in marketing, business, languages, programming, design, video editing, photography, and other fields.</p>
        </div>
        <div className="categories-container">
        <div className="category" style={{ "--translate": 0.5 }}>
            <i className="fa-solid fa-code"></i>
            <h3>Programming</h3>
        </div>
        <div className="category" style={{ "--translate": 1 }}>
            <i className="fa-solid fa-film"></i>
            <h3>Video Editing</h3>
        </div>
        <div className="category" style={{ "--translate": -2.5 }}>
            <i className="fa-solid fa-pen-nib"></i>
            <h3>Design</h3>
        </div>
        <div className="category" style={{ "--translate": -2.5 }}>
            <i className="fa-solid fa-business-time"></i>
            <h3>Business</h3>
        </div>
        <div className="category" style={{ "--translate": 0.5 }}>
            <i className="fa-solid fa-language"></i>
            <h3>Languages</h3>
        </div>
        <div className="category" style={{ "--translate": 0.5 }}>
            <i className="fa-solid fa-bullhorn"></i>
            <h3>Digital Marketing</h3>
        </div>
        </div>

    </section>
  )
}

export default Categories
