import Slider from "react-slick";
import { ChefData } from "../Layout/Datastore"
const Chef = () => {

    const settings = {
        dots: false,
        infinite: true,
        speed: 600,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2500,
        arrows: true,
        responsive: [
            {
                breakpoint: 992,
                settings: { slidesToShow: 2 }
            },
            {
                breakpoint: 576,
                settings: { slidesToShow: 1 }
            }
        ]
    };



    return (
        <>
            {
                // <div className=" background-light ">
                //     <h1 className="text-center mt-5" >Chefs</h1>

                //         <Slider {...settings}>
                //             {ChefData.map((member) => (
                //                 <div key={member.id} className="p-3">
                //                     <div className="card text-center border-0 shadow">
                //                         <img
                //                             src={member.image}
                //                             alt={member.name}
                //                             className="card-img-top"
                //                             style={{ height: "350px", objectFit: "cover" }}
                //                         />
                //                         <div className="card-body">
                //                             <h5 className="fw-bold">{member.name}</h5>
                //                             <p className="text-muted">{member.role}</p>
                //                         </div>
                //                     </div>
                //                 </div>
                //             ))}
                //         </Slider>

                // </div>
                <div className="container mt-5">
                    <h1 className="text-center mb-4">Chefs</h1>

                    <Slider {...settings}>
                        {ChefData.map((member) => (
                            <div key={member.id} className="p-3">
                                <div className="card text-center border-0 shadow">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="card-img-top"
                                        style={{ height: "350px", objectFit: "cover" }}
                                    />
                                    <div className="card-body">
                                        <h5 className="fw-bold">{member.name}</h5>
                                        <p className="text-muted">{member.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </Slider>

                </div>
            }
        </>
    )
}
export default Chef;