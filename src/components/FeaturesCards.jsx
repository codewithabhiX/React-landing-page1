import featuresCard from "./FeaturesCards.module.css"

export default function featuresCards(props){
    return(
       <>
       <div className={featuresCard .card}>
        <div className={featuresCard .ic}><i className={props.icon}></i></div>
        <h3>Lorem ipsum</h3>
        <p>Lorem ipsum dolor sit amet placerat facilisis felis mi in tempus eleifend pellentesque natoque etiam.</p>
       </div>
    </>);
}