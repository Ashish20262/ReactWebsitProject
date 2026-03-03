import { BlogData } from "../Layout/Datastore";

const Blog = () => {
    return (
        <section className="blog-section py-5">
            <span></span>
            <h2 className="text-center mb-5 "> Blog</h2>
            <div className="container">
                <div className="row">
                    {BlogData.map((item) => (
                        <div className="col-md-6 mb-4" key={item.id}>
                            <div className="blog-card">
                                <div className="blog-img">
                                    <img src={item.image} alt={item.title} />
                                </div>

                                <div className="blog-content p-4">
                                    <h4 className="blog-title">{item.title}</h4>
                                    <p className="text-muted small">{item.date}</p>
                                    <p>{item.desc}</p>
                                    <button className="btn btn-warning px-4">
                                        READ MORE
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Blog;