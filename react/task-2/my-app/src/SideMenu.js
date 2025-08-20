import './style.css';
import Button from './Button.js'
export default function SideMenu(){
    return(
        <div className="sideMenu">
           < Button Title='btn1'><div><span>content</span></div></Button>
           < Button > 
           <img src='https://i0.wp.com/www.alphr.com/wp-content/uploads/2019/02/How-to-post-portrait-photos-on-Instagram-without-cropping1.jpg?fit=900%2C600&ssl=1' 
           alt='girl' style={{ display:'flex' , width:'100px'}}></img></Button>
           < Button />
           < Button />
         
        </div>
    )
}