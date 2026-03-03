import img1 from "../assets/images/Best_1.jpg"
import img2 from "../assets/images/Best_2.jpg"
import img3 from "../assets/images/Best3.jpg"

const Bestgood = () => {
    return (
        <>
            <div className="Best mt-4 ">

                <div className="container">
                    {/* <span></span> */}
                    <h1 className="text-center Best">Best&Good</h1>
                    <p>Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, <br />
                        there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the <br />
                        Semantics, a large language ocean</p>
                    <div className="container">
                        <div className="row g-4">
                            <div className="col-lg-4 col-md-6 col-sm-12 ">
                                <img src={img1} alt="" className="img-fluid w-100 rounded" />
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12">
                                <img src={img2} alt="" className="img-fluid w-100 rounded" />
                            </div>
                            <div className="col-lg-4 col-md-6 col-sm-12 ">
                                <img src={img3} alt="" className="img-fluid w-100 rounded" />
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Bestgood