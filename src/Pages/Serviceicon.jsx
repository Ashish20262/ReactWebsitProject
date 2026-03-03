// import { ServiceData} from "../Layout/Services"
import { ServiceData } from "../Layout/Datastore";
const Serviceicon = () => {
    return (
        <>
            <div className="container py-5">
                <div className="row">

                    {ServiceData.map((item, index) => (
                        <div key={index} className="col-md-3 text-center mb-5">

                            <div className="d-flex align-items-center justify-content-center mx-auto mb-3 service"> {item.icon} </div>

                            <h6 className="text-uppercase fw-bold text-warning">{item.title}</h6>

                            <p className="text-muted"> {item.para} </p>

                        </div>
                    ))}

                </div>
            </div>
        </>
    )
}
export default Serviceicon;