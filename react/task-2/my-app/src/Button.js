import './style.css';
export default function Button({Title='no title' , children }){
    return(
         <button className="btn">{Title} {children}</button>
    )
}