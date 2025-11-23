
import "./SideBar.css";
import Logo from "../assets/Image/Logo.png"

export function SideBar()
{
    return (
       <div className="Sidebar">
        
          <div className="Logo">
             <img src={Logo}></img>
             <span>
                Sh<span>o</span>ps
             </span>
          </div>

       </div>
    )
}