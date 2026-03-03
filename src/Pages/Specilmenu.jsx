import React from "react";
import Slider from "react-slick";
import { specialMenu } from "../Layout/Datastore";
import img1 from "../assets/images/spicilmenu_1.jpg"
import img2 from "../assets/images/spiclial_2.jpg"
import img3 from "../assets/images/Best3.jpg"
import img4 from "../assets/images/Best_1.jpg"

const Specilmenu = () => {

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
  };

  return (
   <div className="container background-light p-5 my-5 spiclimenu">
    <span></span>
    <h2 className="text-center text-dark font-weight-bold ">Special Menu</h2>
     <div>
     <Slider {...settings}>
  {specialMenu.map((item) => (
    <div key={item.id} className="px-3">
      <div className="menu-card">
        <div className="img-box">
          <img src={item.image} alt={item.title} />
        </div>
          <div className="price">{item.price}</div>
            <h5>{item.title}</h5>
            {/* <div className="price">{item.price}</div> */}
      </div>
    </div>
  ))}
</Slider>

    </div>
   </div>
  );
};

export default Specilmenu;
