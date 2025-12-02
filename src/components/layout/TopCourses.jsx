import Card from '../UI/Card'
import { useGetCourses } from '../../Service/GetCourses'
import { Link } from 'react-router-dom';

const TopCourses = () => {
  const { courses, isLoading, error } = useGetCourses('./courses.json');

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <section className="top-courses">
        <h4>Our Best Courses</h4>
        <h5>Explore our top online courses</h5>
        <div className="courses-container">
            {courses.map((course, index) => (
                <Card
                  key={index} 
                  id={index}
                  courseImage={course.image} 
                  title={course.title} 
                  desc={course.description} 
                  instactorImage={course.author_image} 
                  instactorName={course.author} 
                  price={course.current_price} 
                  lessons={course.lessons}
                  students={course.students}
                  rate={course.rating}
                  review={course.reviews}
                />
            ))}
        </div>
    </section>
  )
}

export default TopCourses;
