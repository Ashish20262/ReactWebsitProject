import { NavLink } from "react-router-dom";
import slides from "../Layout/Datastore";

const Hero = () => {
    return (
        <>
            <div className="containe">
                <div className="row">
                    {slides.map((ele, index) => (
                        <div key={index} className="col-lg-4 col-md-6 col-sm-12 mt-4">
                            <div className="card h-100 shadow">
                                <img src={ele.image} alt={ele.title} className="card-img-top" />
                                <div className="card-body d-flex flex-column">
                                    <h3 className="card-title">{ele.title}</h3>
                                    <p className="card-text">{ele.subtitle}</p>
                                    <NavLink to={ele.link} target="_blank" rel="noopener noreferrer" className="btn btn-danger rounded-pill mt-auto" >
                                        Read more{" "}
                                        <i className="fa-solid fa-arrow-right"></i>
                                    </NavLink>
                                </div>
                            </div>
                        </div>

                    ))}
                </div>
            </div>

        </>

    );

};

export default Hero;
