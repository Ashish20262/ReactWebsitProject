import { Link, NavLink } from "react-router-dom"
import hero1 from "../assets/images/hero_1.jpg";
import hero2 from "../assets/images/hero_2.jpg";


const Header = () => {
    return (
        <>
            <header className="header ">
                <nav className="navbar navbar-expand-lg navbar-dark   py-3">
                    <div className="container">
                        <NavLink className="navbar-brand fw-bold fs-3" to="/">
                            Gourmet
                        </NavLink>
                        <button
                            className="navbar-toggler"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#gourmetNavbar"
                        >
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse" id="gourmetNavbar">
                            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 gap-lg-3">
                                <li className="nav-item">
                                    <NavLink className="nav-link active text-warning" to="/">Home</NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink className="nav-link" to="/recipes">Recipes</NavLink>
                                </li>
                                {/* <li className="nav-item dropdown"> */}
                                {/* <NavLink
                                        className="nav-link dropdown-toggle services" to="/services" role="button" data-bs-toggle="dropdown"  >
                                        Services
                                        
                                    </NavLink> */}
                                {/* <NavLink
                                        className="nav-link dropdown-toggle services"
                                        to="/services"
                                        role="button"
                                        data-bs-toggle="dropdown"
                                    >
                                        Services
                                    </NavLink>
                                    <ul className="dropdown-menu dropdown-menu-dark text-dark bg-light shadow">
                                        <li><NavLink className="dropdown-item text-dark bg-light" to="#">Dlicious Food</NavLink></li>
                                        <li><NavLink className="dropdown-item text-dark bg-light" to="#">Enjoy Drink</NavLink></li>
                                        <li><NavLink className="dropdown-item text-dark bg-light" to="#">Eat All you Can</NavLink></li>
                                    </ul> */}

                                {/* </li> */}
                                <li className="nav-item dropdown">
                                    <NavLink className="nav-link dropdown-toggle" to="/services" >
                                        Services
                                    </NavLink>

                                    <ul className="dropdown-menu">
                                        <li>
                                            <NavLink className="dropdown-item" to="/services">
                                                Delicious Food
                                            </NavLink>
                                        </li>
                                        <li>
                                            <NavLink className="dropdown-item" to="/services">
                                                Enjoy Drink
                                            </NavLink>
                                        </li>
                                        <li>
                                            <NavLink className="dropdown-item" to="/services">
                                                Eat All You Can
                                            </NavLink>
                                        </li>
                                    </ul>
                                </li>
                                <li className="nav-item">
                                    <NavLink className="nav-link" to="/about">About</NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink className="nav-link" to="/news">News</NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink className="nav-link" to="/contact">Contact</NavLink>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
                <div id="carouselExampleDark" className="carousel  slide" data-bs-ride="carousel">
                    <div className="carousel-indicators">
                        <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
                        <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="1" aria-label="Slide 2"></button>
                        {/* <button type="button" data-bs-target="#carouselExampleDark" data-bs-slide-to="2" aria-label="Slide 3"></button> */}
                    </div>
                    <div className="carousel-inner ">
                        <div className="carousel-item active " data-bs-interval="10000">
                            <img src={hero1} className=" w-100" alt="..." />
                            <div className="carousel-caption d-none d-md-block hero">
                                <h1>Eat, Drinks at <br /> Gourmet</h1>
                                {/* <NavLInk>GET STARTED</NavLInk> */}
                                <button className="btn hero-btn">GET STARTED</button>
                                {/* <p>Some representative placeholder content for the first slide.</p> */}
                            </div>
                        </div>
                        <div className="carousel-item" data-bs-interval="2000">
                            <img src={hero2} className="d-block w-100" alt="..." />
                            <div className="carousel-caption d-none d-md-block hero">
                                <h1>Enjoy delicious food <br /> at Gourmet</h1>
                                <button className="btn hero-btn">GET STARTED</button>
                            </div>
                        </div>
                    </div>
                    <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="prev">
                        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span className="visually-hidden">Previous</span>
                    </button>
                    <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleDark" data-bs-slide="next">
                        <span className="carousel-control-next-icon" aria-hidden="true"></span>
                        <span className="visually-hidden ">Next</span>
                    </button>
                </div>
            </header>
        </>
    )
}
export default Header