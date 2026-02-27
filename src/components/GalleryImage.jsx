import galleryImage from "./GalleryImage.module.css"


export default function GalleryImage(prop){
   return(
   <>
   <div className={galleryImage.g}>
    <img  src={prop.i}/>
   <p>Project Title</p>
   </div>
    
   </>
   )
}