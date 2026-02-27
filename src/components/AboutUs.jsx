import aboutus from "./AboutUs.module.css"
import image from "../assets/about.jpg";

export default function AboutUs(){
    return(
       <>
       <div className={aboutus.about}>
        <div><img src={image}/></div> 
        <div>
         <h2>About Us</h2>
         <span></span>
         <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
         <div>
            <h3>Why Choose Us?</h3>

            <ul className={aboutus.checkmarklist}>
                <li>Lorem ipsum dolor</li>
                <li>Tempor incididunt</li>
                <li>Incididunt ut labore</li>
                <li> Aliquip ex ea commodo</li>
                <li>Lorem ipsum dolor</li>
                <li> Lorem ipsum dolor</li>
                <li>Lorem ipsum dolor</li>
                <li> Lorem ipsum dolor</li>
            </ul>
         </div>
        </div>
       </div>
    </>);
}