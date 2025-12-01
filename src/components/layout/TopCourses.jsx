import React from 'react'
import Card from '../UI/Card'

const TopCourses = () => {
  return (
    <section className="top-courses">
        <h4>Our Best Courses</h4>
        <h5>Explore our top online courses</h5>
        <div className="courses-container">

            <Card courseImage="https://rainbowit.net/html/histudy/assets/images/course/course-online-01.jpg" title="React Front To Back" desc="It is a long established fact that a reader will be distracted." instactorImage="https://rainbowit.net/html/histudy/assets/images/client/avatar-02.png" instactorName="Martin Smith" price="15"/>
            <Card courseImage="https://rainbowit.net/html/histudy/assets/images/course/course-online-01.jpg" title="React Front To Back" desc="It is a long established fact that a reader will be distracted." instactorImage="https://rainbowit.net/html/histudy/assets/images/client/avatar-02.png" instactorName="Martin Smith" price="15"/>
            <Card courseImage="https://rainbowit.net/html/histudy/assets/images/course/course-online-01.jpg" title="React Front To Back" desc="It is a long established fact that a reader will be distracted." instactorImage="https://rainbowit.net/html/histudy/assets/images/client/avatar-02.png" instactorName="Martin Smith" price="15"/>

        </div>
    </section>
  )
}

export default TopCourses
