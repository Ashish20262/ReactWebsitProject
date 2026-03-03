// import Slider from "react-slick";
// import { TestimonialData } from "../Layout/Datastore";

// // import Slider from "react-slick";

// const Testimonial = () => {

//     const settings = {
//         dots: true,
//         infinite: true,
//         speed: 500,
//         slidesToShow: 1,
//         slidesToScroll: 1,
//     };

//     return (
//         <>
//             <div className="testimonial">
//                 <div className="container my-5 text-center">
//                 <Slider {...settings}>
//                     {TestimonialData.map((item) => (
//                         <div key={item.id}>
//                             <p className="fs-4 fst-italic">"{item.quote}"</p>

//                             <img src={item.image} alt={item.name} className="rounded-circle my-3" width="100" height="100" />
//                             <h5>{item.name}</h5>
//                             <p className="text-muted">{item.position}</p>
//                         </div>
//                     ))}
//                 </Slider>
//             </div>
//             </div>
//         </>
//     )
// }
// export default Testimonial 
import Slider from "react-slick";
import { TestimonialData } from "../Layout/Datastore";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
// import "./Testimonial.css";

const Testimonial = () => {

  const settings = {
  dots: true,
  arrows: false,
  infinite: true,
  speed: 1000,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000,
  pauseOnHover: false,
  pauseOnFocus: false
};

  return (
    <section className="testimonial-section ">
      
      <div className="section-title">
        <span></span>
        <h2>Testimonial</h2>
      </div>

      <div className="container">
        <Slider {...settings}>
          {TestimonialData.map((item) => (
            <div key={item.id} className="testimonial-item">

              <p className="testimonial-text">
                “ {item.quote} ”
              </p>

              <div className="testimonial-user">
                <img src={item.image} alt={item.name} />
                <div>
                  <h5>{item.name}</h5>
                  <p>{item.position}</p>
                </div>
              </div>

            </div>
          ))}
        </Slider>
      </div>

    </section>
  );
};

export default Testimonial;