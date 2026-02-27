import FeaturesCards from "./FeaturesCards.jsx";
import feature from "./Features.module.css"

export default function features(){
    return(
       <>
       <div className={feature .f}>
        <h2>feature</h2>
        <span></span>
       <div className={feature .cardContainer}>
        <FeaturesCards  icon="fa-solid fa-comments"/>
        <FeaturesCards  icon="fa-solid fa-bullhorn"/>
        <FeaturesCards  icon="fa-solid fa-user"/>
        <FeaturesCards  icon="fa-solid fa-wand-magic"/>
       </div>
       </div>
    </>);
}