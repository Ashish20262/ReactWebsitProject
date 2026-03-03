import Hero from "./Hero"
import Resturent from "./Resturent"
import Bestgood from "./Bestgood"
import Specilmenu from "./Specilmenu"
import Ourmenu from "./Ourmenu"
import Testimonial  from "./Testimonial"
import Blog from "./Blog"
const Home = () => { 
    return (
        <>
        {/* <h1>Home Page</h1> */}
        <Resturent/>
        <Bestgood/>
        <Specilmenu/>
        <Ourmenu/>
        <Testimonial/>
        <Blog/>
        </>
    )
}
export default Home