
const Home = () => {
  let stars = 0
  // for (let i = 0; i < 5; i++) {
  //   stars.push(<i key={i} className="fa fa-star" aria-hidden="true"></i>)
  // }
  return (
    <section className="hero">
        <img className="light-img" src="assets/hero-shape1.png"  loading='lazy'/>
        <img className="half-cir" src="assets/hero-shape2.png"  loading='lazy'/>
        <img className="shape-4" src="assets/shape-4.png"  loading='lazy'/>
        <img className="shape-5" src="assets/shape-5.png"  loading='lazy'/>
        <img className="shape-6" src="assets/shape-6.png"  loading='lazy'/>
        <img className="shape-7" src="assets/shape-7.png"  loading='lazy'/>
        
      <div className="hero-content">
        <div className="rate">
          <p><span className="stars">{Array.from({ length: 5 }).map((_,i) => (
              <i key={i} className="fa-solid fa-star"></i>
            ))}</span> 18900+ Trust Customer</p>
          <p><i className="fa-solid fa-bars-staggered"></i>Envato Elite Author</p>
        </div>
        <h1>Have your dream site in minutes for <span>Online Course.</span></h1>
        <p>The most powerful yet the easiest template ever.</p>
      </div>
      <div className="hero-image">
        <img src="assets/hero-banner.png" alt="Hero"/>
      </div>
    </section>
  )
}

export default Home
