import bgImage from './backgroundImage.module.css'
import BackgroundImageParagraph from './BackgroundImageParagraph.jsx'
import BackgroundImageHeader from "./BackgroundImageHeader.jsx"
import BackgroundImageButton from "./BackgroundImageButton.jsx"

export default function backgroundImage(){
   return(
   <>
   <div className={bgImage .gImage}>
    <BackgroundImageHeader/>
    <BackgroundImageParagraph/>
    <BackgroundImageButton/>
   </div>
   </>
   )
}