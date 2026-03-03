import { NewsData } from "../Layout/Datastore";

const News = () => {
  return (
    <div className="bg-light py-5 ">
      <div className="container">
        <div className="row g-4">

          {NewsData.map((item) => (
            <div key={item.id} className="col-lg-6 col-md-12">
              
              <div className="card h-100 shadow-sm border-0">

                <img
                  src={item.image}
                  className="card-img-top News"
                  alt={item.title}
                />

                <div className="card-body d-flex flex-column">
                  
                  <h6 className="text-warning fw-bold">
                    {item.title}
                  </h6>

                  <small className="text-muted mb-2">
                    {item.date}
                  </small>

                  <p className="text-muted small flex-grow-1">
                    {item.desc}
                  </p>

                  <button className="btn btn-warning btn-sm mt-auto text-white w-25 text-center">
                    READ MORE
                  </button>

                </div>

              </div>

            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default News;