import img1 from "../assets/images/hero_1.jpg";
import img2 from "../assets/images/hero_2.jpg";

import img3 from "../assets/images/spicilmenu_1.jpg";
import img4 from "../assets/images/spiclial_2.jpg";
import img5 from "../assets/images/Best3.jpg";
import img6 from "../assets/images/Best_1.jpg";

import img7 from "../assets/images/dishes_1.jpg"
import img8 from "../assets/images/dishes_2.jpg"
import img9 from "../assets/images/dishes_3.jpg"
import img10 from "../assets/images/dishes_4.jpg"
import img14 from "../assets/images/dishes_5.jpg"

import img11 from "../assets/images/person_1.jpg"
import img12 from "../assets/images/person_2.jpg"
import img13 from "../assets/images/person_3.jpg"

import { FaUtensils, FaFish, FaCoffee, FaDrumstickBite, FaHotjar, FaWineBottle } from "react-icons/fa";


const slides = [
  {
    id: 1,
    title: "Eat, Drinks at",
    subtitle: "Gourmet",
    image: img1,
    link: "/contact",
  },
  {
    id: 2,
    title: "Delicious Food",
    subtitle: "Every Day",
    image: img2,
    link: "/contact",
  },
];

const specialMenu = [
  {
    id: 1,
    image: img6,
    price: "$11.50",
    title: "Organic tomato salad gorgonzola cheese, capers",
  },
  {
    id: 2,
    image: img1,
    price: "$12.00",
    title: "Baked broccoli",
  },
  {
    id: 3,
    image: img5,
    price: "$11.00",
    title: "Spicy meatballs",
  },
  {
    id: 4,
    image: img4,
    price: "$12.00",
    title: "Eggplant parmigiana",
  },
];


// MenuData.js
const menuData = [
  {
    id: 1,
    title: "Baked new Zealand mussels",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    price: "$12.00",
    image: img7
  },
  {
    id: 2,
    title: "Bacon wrapped wild gulf prawns",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    price: "$18.00",
    image: img8
  },
  {
    id: 3,
    title: "Spicy Calamari and beans",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    price: "$12.00",
    image: img9
  },
  {
    id: 4,
    title: "Seared ahi tuna fillet",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    price: "$16.00",
    image: img10
  },
  {
    id: 5,
    title: "Baked new Zealand mussels",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    price: "$12.00",
    image: img7
  },
  {
    id: 6,
    title: "Bacon wrapped wild gulf prawns",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    price: "$18.00",
    image: img8
  },
  {
    id: 7,
    title: "Spicy Calamari and beans",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    price: "$12.00",
    image: img9
  },
  {
    id: 8,
    title: "Seared ahi tuna fillet",
    desc: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    price: "$16.00",
    image: img10
  }
];

const TestimonialData = [
  {
    id: 1,
    quote: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean. ",
    name: "Charles White",
    position: "CEO, XYZ Company",
    image: img11

  },
  {
    id: 2,
    quote: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean. ",
    name: "Charles White",
    position: "CEO, XYZ Company",
    image: img12

  },
  {
    id: 3,
  quote: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.",
  name: "Charles White",
  position: "CEO, XYZ Company",
  image: img13

  },
]

const BlogData = [
  {
    id: 1,
    image: img7,
    title: "How To Bake A Good Taste Food",
    date: "April 22, 2018",
    desc: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
  },
  {
    id: 2,
    image: img8,
    title: "How To Bake A Good Taste Food",
    date: "April 22, 2018",
    desc: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
  },
];
const RecipeData = [
  {
    id: 1,
    heading: "Our Recipes",
    para : "A delicious and tasty food ",
    buttonText: "GET STARTED",
    img: img1,
  },
 
];

const NewsData = [
   {
    id: 1,
    image: img7,
    title: "How To Bake A Good Taste Food",
    date: "April 22, 2018",
    desc: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
  },
  {
    id: 2,
    image: img8,
    title: "How To Bake A Good Taste Food",
    date: "April 22, 2018",
    desc: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
  },
  {
    id: 3,
    image: img9,
    title: "How To Bake A Good Taste Food",
    date: "April 22, 2018",
    desc: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
  },
  {
    id: 4,
    image: img10,
    title: "How To Bake A Good Taste Food",
    date: "April 22, 2018",
    desc: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
  },
    {
    id: 5,
    image: img14,
    title: "How To Bake A Good Taste Food",
    date: "April 22, 2018",
    desc: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
  },
    {
    id: 6,
    image: img8,
    title: "How To Bake A Good Taste Food",
    date: "April 22, 2018",
    desc: "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.",
  },
]

const ServiceData = [

  {
    id: 1,
    icon:  <FaUtensils />,
    title: "ENJOY EATING",
    para: "A small river named Duden flows by their place and supplies it with the necessary regelialia."
  },
  {
    id: 2,
    icon:  <FaFish />,
    title: "FRESH SEA FOODS",
    para: "A small river named Duden flows by their place and supplies it with the necessary regelialia."
  },
  {
    id: 3,
    icon:  <FaCoffee />,
    title: "CUP OF COFFEES",
    para: "A small river named Duden flows by their place and supplies it with the necessary regelialia."
  },
   {
    id: 4,
    icon:  <FaDrumstickBite />,
    title: "MEAT EATERS",
    para: "A small river named Duden flows by their place and supplies it with the necessary regelialia."
  },
  {
    id: 5,
    icon:  <FaHotjar />,
    title: "FREE HOT SOUP",
    para: "A small river named Duden flows by their place and supplies it with the necessary regelialia."
  },
  {
    id: 6,
    icon:  <FaWineBottle />,
    title: "DRINKS & BEVERAGES",
    para: "A small river named Duden flows by their place and supplies it with the necessary regelialia."
  },
   {
    id: 7,
    icon:  <FaDrumstickBite />,
    title: "MEAT EATERS",
    para: "A small river named Duden flows by their place and supplies it with the necessary regelialia."
  },
   {
    id: 8,
    icon:  <FaCoffee />,
    title: "CUP OF COFFEES",
    para: "A small river named Duden flows by their place and supplies it with the necessary regelialia."
  },
  //  { icon: <FaUtensils />, title: "ENJOY EATING" },
  // { icon: <FaFish />, title: "FRESH SEA FOODS" },
  // { icon: <FaCoffee />, title: "CUP OF COFFEES" },
  // { icon: <FaDrumstickBite />, title: "MEAT EATERS" },
  // { icon: <FaHotjar />, title: "FREE HOT SOUP" },
  // { icon: <FaWineBottle />, title: "DRINKS & BEVERAGES" },
]

const ChefData = [
  {
    id: 1,
    name: "Mellisa Howard",
    role: "CEO, Co-Founder",
    image: img11
  },
  {
    id: 2,
    name: "Mike Richardson",
    role: "CEO, Co-Founder",
    image: img12
  },
  {
    id: 3,
    name: "Charles White",
    role: "CEO, Co-Founder",
    image: img13
  }
];


export default slides;
export { specialMenu };
export { menuData };
export { TestimonialData };
export { ChefData };
export {RecipeData};
export { BlogData };
export { ServiceData}
export {NewsData}