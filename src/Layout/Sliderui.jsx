// import img from "../assets/images/hero_1.jpg"

const Sliderui = (props) => {
    return (
        <>
        <div>
            <img src={props.img} alt={props.alt || "Slider Image"} />
            <h1>{props.heading || "Default Title"}</h1>
            <span>{props.para || "Default Paragraph"}</span>
            <button>{props.buttonText || "Default Button"}</button>
        </div>
        </>
    )
}

export default Sliderui