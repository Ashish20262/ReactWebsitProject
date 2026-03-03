// import { menuData } from "../Layout/Datastore"

// const Ourmenu = () => {
//     return (
//         <>
//         <h1 className="text-center f-4 mt-4">Our Menu</h1>
//         <div className="container">
//             <div className="row ">
//                 {
//                     menuData.map((item) => (
//                     <div className="col-lg-6 mb-4  " key={item.id}>
//                         <div className="row shadow">
//                            <div className="col-lg-6">
//                             <h4>{item.title}</h4>
//                             <p>{item.desc}</p>
//                             <h5 className="text-warning">{item.price}</h5>
//                            </div>
//                            <div className="col-lg-6">
//                             <img src={item.image} alt={item.title} className="img-fluid menuimg" />
//                            </div>
//                         </div>

//                     </div>
//                     ))
//                 }
//             </div>
//         </div>
//         </>
//     )
// }
// export default Ourmenu
import { menuData } from "../Layout/Datastore";

const Ourmenu = () => {
  return (
    <div className=" p-4 Ourmenu ">
        <div className="container my-5 ">
          <span></span>
        <h2 className="text-center mb-4">Our Menu</h2>
      <div className="row g-0">

        {menuData.map((item, index) => {

          // First 2 items normal
          const group = Math.floor(index / 2);
          const isReverse = group % 2 !== 0;


          return (
            <>
              {!isReverse ? (
                <>
                  {/* TEXT */}
                  <div className="col-lg-3 col-md-6 bg-light p-4 d-flex flex-column justify-content-center">
                    <h5>{item.title}</h5>
                    <p>{item.desc}</p>
                    <h6 className="text-warning">{item.price}</h6>
                  </div>

                  {/* IMAGE */}
                  <div className="col-lg-3 col-md-6">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="img-fluid w-100"
                      style={{ height: "250px", objectFit: "cover" }}
                    />
                  </div>
                </>
              ) : (
                <>
                  {/* IMAGE */}
                  <div className="col-lg-3 col-md-6">
                    <img src={item.image}alt={item.title}   className="img-fluid w-100" style={{ height: "250px", objectFit: "cover" }}/>
                  </div>

                  {/* TEXT */}
                  <div className="col-lg-3 col-md-6 bg-light p-4 d-flex flex-column justify-content-center">
                    <h5>{item.title}</h5>
                    <p>{item.desc}</p>
                    <h6 className="text-warning">{item.price}</h6>
                  </div>
                </>
              )}
            </>
          );
        })}

      </div>
    </div>
    </div>
  );
};

export default Ourmenu;