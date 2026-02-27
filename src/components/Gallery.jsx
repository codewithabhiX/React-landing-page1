import gallery from "./Gallery.module.css"
import GalleryImage from "./GalleryImage.jsx"
import image1 from "../assets/01-large.jpg";
import image2 from "../assets/02-large.jpg";
import image3 from "../assets/03-large.jpg";
import image4 from "../assets/04-large.jpg";
import image5 from "../assets/05-large.jpg";
import image6 from "../assets/06-large.jpg";
import image7 from "../assets/07-large.jpg";
import image8 from "../assets/08-large.jpg";
import image9 from "../assets/09-large.jpg";


export default function Gallery(){
   return(
   <>
   <div className={gallery.g}>
           <h2>Gallery</h2>
           <span></span>
           <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit duis sed dapibus leonec.</p>
          <div className={gallery.cardContainer}>
           <GalleryImage i={image1}/>
           <GalleryImage i={image2}/>
           <GalleryImage i={image3}/>
           <GalleryImage i={image4}/>
           <GalleryImage i={image5}/>
           <GalleryImage i={image6}/>
           <GalleryImage i={image7}/>
           <GalleryImage i={image8}/>
           <GalleryImage i={image9}/>
          </div>
          </div>
   </>
   )
}