 import './style.css';
 export default function Post({ Title='No title' , content='No content'}){
    
    return (
        <div className="post">
        <h3>{Title}</h3>
        <hr/>
        <p style={{color:"gray"}}>{content}</p>
        </div>
     );
 }