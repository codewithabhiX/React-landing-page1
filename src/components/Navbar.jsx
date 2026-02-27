 import navbar from "./Navbar.module.css";

export default function Navbar(){
  return (
  <>
     <nav className={navbar .nav}>
        <div className={navbar .title}>
            <h3>React Landing Page</h3>
        </div>
        <div className={navbar .list}>
            <ol>
                <li>Features</li>
                <li>About</li>
                <li>Services</li>
                <li>Gallery</li>
                <li>Testimonials</li>
                <li>Team</li>
                <li>Contact</li>
            </ol>
        </div>
     </nav>
  </>
    )
}