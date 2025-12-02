import { Link } from "react-router-dom"

const Card = ({id ,courseImage , title , desc,instactorImage ,instactorName,price , lessons=10 , students=30 , rate=4 , review}) => {
  return (
    <div className="card">
        <Link to={`/course/${id}`}>
          <img src={courseImage} alt="Course" loading="lazy"/>
        </Link>
        <div className="course-rate">
            <p><span className="stars">{Array.from({ length: rate }).map((_,i) => (
              <i key={i} className="fa-solid fa-star"></i>
            ))}</span>({review}) Reviews</p>
            <i className="fa-regular fa-bookmark"></i>
        </div>
        <h2 className='course-title'>{title}</h2>
        <div className="course-data">
            <p className="course-lessons"><i className="fa-solid fa-book"></i> {lessons} lessons</p>
            <p className="course-students"><i className="fa-solid fa-book"></i> {students} students</p>
        </div>
        <div className="course-desc">
            <p>{desc}</p>
        </div>
        <div className="course-instactor">
            <img src={instactorImage} alt="instractor" />
            <p>By <span>{instactorName}</span></p>
        </div>
        <div className="course-price">
            <p>{price}.00</p>
            <Link to={`/course/${id}`}>Learn more <i className="fa-solid fa-arrow-right"></i></Link>
        </div>
    </div>
  )
}

export default Card
