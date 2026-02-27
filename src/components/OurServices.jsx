import service from "./OurServices.module.css"
import OurServicesCard from './OurServicesCard.jsx'

export default function ourServices(){
   return(
   <>
   <div className={service .our}>
    <h2>Our Services</h2>
    <span></span>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit duis sed dapibus leonec.</p>
    <div className={service .ourCard}>
   <OurServicesCard icon="fa-brands fa-wordpress"/>
    <OurServicesCard icon="fa-solid fa-cart-arrow-down"/>
    <OurServicesCard icon="fa-solid fa-cloud-arrow-down"/>
    <OurServicesCard icon="fa-solid fa-language"/>
    <OurServicesCard icon="fa-solid fa-plane"/>
    <OurServicesCard icon="fa-solid fa-chart-pie"/>
    </div>
    
   </div>
   </>
   )
}