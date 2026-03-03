import { NavLink } from "react-router-dom";
import hero1 from "../assets/images/hero_1.jpg";
import signature from "../assets/images/signature.png"
const Resturent = () => {
    return(
        <>
         <div className="container">
            <span></span>
            <div className="row mt-5">
                <div className="col-lg-6">
                    <img src={hero1} alt="Restaurant Hero" className="img-fluid" />
                </div>
                <div className="col-lg-6 restaurant-contenyt">
                    <h1 className="">The Restaurant</h1>
                    <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ipsa ut enim quam laboriosam illum amet.</p>
                   <p> Obcaecati nisi ipsum possimus necessitatibus tempore, illo id facere magni quisquam quam quaerat accusamus dolores?</p>
                   <p><img src={signature} alt="Signature" className="img-fluid w-25" /></p>
                </div>
            </div>
         </div>
        </>
    )
}
export default Resturent