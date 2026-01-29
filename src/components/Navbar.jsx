import Logo from "../assets/logo_1.png";
import { FaCartShopping } from "react-icons/fa6";
import ThemeSwitcher from "./ThemeSwitcher";

const Navbar = () => {

  

  return (
    
    <div className="shadow-md bg-white dark:bg-gray-900 dark:text-white duration-200">
          <div className="container py-3 sm:py-0">
                <div className="flex justify-between items-center">
                    <div>
                        <a href="#" className="flex items-center gap-1 text-2xl sm:text-3xl font-bold">
                              <img src={Logo} alt="Food zone" className="w-20 xl:w-30"/> Banana Desserts
                        </a>
                    </div>
      
                  <div className="flex items-center gap-4">
                      
                         <div className="hidden sm:flex gap-1">
                           <ThemeSwitcher/>
                            </div>

                     <ul className="hidden  sm:flex gap-4">
                    <li>
                        <a href="#Home"
                           className="inline-block py-4 px-4 hover:text-primary">
                        Home
                        </a>
                    </li>
                    <li>
                        <a href="#About Us" className="inline-block py-4 px-4 hover:text-primary" >About Us</a>
                        
                    </li><li>
                        <a href="#Contact" className="inline-block py-4 px-4 hover:text-primary">Contact </a>
                    </li>
                    </ul>

                  <a href="#Order">     <button className=" bg-gradient-to-r from-primary to-secondary text-white px-4 py-1 rounded-full hover:scale-105 duration-300 flex items-center gap-3">
                          Order  <FaCartShopping className="text-xl  text-white drop-shadow-sm cursor-pointer" /> 
                      </button> </a>

                  </div>

                </div>
          </div>
    </div>

  )
}

export default Navbar