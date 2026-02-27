import service from "./OurServicesCard.module.css"

export default function ourServicesCard(prop){
   return(
   <>
   <div className={service.card}>
     <div className={service.ic}><i class={prop.icon}></i></div>
    <h3>Lorem ipsum dolor</h3>
    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis sed dapibus leo nec ornare diam sedasd commodo nibh ante facilisis bibendum dolor feugiat at.</p>
   </div>
   </>
   )
}