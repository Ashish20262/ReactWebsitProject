import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import Testimonial from "./Testimonial";

const Contact = () => {
    return (
        <>
        <div className="bg-light py-5">
            <div className="container">
                <div className="row">
                    <div className="col-lg-7 mb-4">
                        <form>
                            <div className="row mb-3">
                                <div className="col-md-6">
                                    <label className="form-label">Name</label>
                                    <input type="text" className="form-control" />
                                </div>
                                <div className="col-md-6">
                                    <label className="form-label">Phone</label>
                                    <input type="text" className="form-control" />
                                </div>
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Email</label>
                                <input type="email" className="form-control" />
                            </div>
                            <div className="mb-3">
                                <label className="form-label">Write Message</label>
                                <textarea
                                    rows="6"
                                    className="form-control"
                                ></textarea>
                            </div>
                            <button className="btn btn-warning px-4 text-white">
                                SEND MESSAGE
                            </button>
                        </form>
                    </div>
                   
                    <div className="col-lg-5">
                        <h4 className="fw-bold mb-4">Contact Details</h4>

                        <div className="d-flex mb-4">
                            <FaMapMarkerAlt className="text-warning fs-4 me-3 mt-1" />
                            <p className="mb-0">
                                34 Street Name, City Name <br />
                                Here, United States
                            </p>
                        </div>
                        <div className="d-flex mb-4">
                            <FaPhoneAlt className="text-warning fs-4 me-3 mt-1" />
                            <p className="mb-0">+1 242 4942 290</p>
                        </div>
                        <div className="d-flex">
                            <FaEnvelope className="text-warning fs-4 me-3 mt-1" />
                            <p className="mb-0">info@yourdomain.com</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <Testimonial />
        </>
    );
};

export default Contact;