import Slider from "react-slick"
import Ourmenu from "./Ourmenu"
import Sliderui from "../Layout/sliderui"
import { RecipeData } from "../Layout/Datastore"

const Recipes = () => {
    return (
        <>


            {/* {
                RecipeData.length > 0 ?
                RecipeData.map((ele, index) =>
                    
                    
                    <div key={index} {...ele}>
                            <Sliderui heading={ele.heading} para={ele.para} buttonText={ele.buttonText} img={ele.img} />
                        </div>
                    )
                    :
                    <p>no data</p>
                } */}
                <Ourmenu />
        </>
    )
}
export default Recipes