import { FaFacebook, FaInstagram, FaLinkedin, FaLocationArrow, FaMobileAlt } from "react-icons/fa";
import logo from "../assets/logo_1.png"
import { FaGithub } from "react-icons/fa6";


const Footer = () => {
  return (
    <>
        <div id="Contact" className="bg-gray-100 dark:bg-gray-950">
             <div className="grid   md:grid-cols-3 py-5 ">
                  <div className="py-8 px-4 lg:px-10 dark:text-white">
                      <h1 className="flex  items-center gap-3 text-xl sm:text-3xl font-bold text-justify sm:text-left">
                        <img src={logo} alt='logo' className="max-w-[50px]"/> Banana Desserts
                      </h1> 
                      <p>
                         Bringing you the joy of banana desserts—freshly baked, lovingly crafted, and always full of flavor. 
                         From classic favorites to creative treats, every bite is pure comfort.
                      </p>
                      <br/>

                       <div className="flex items-center gap-3">
                           <FaLocationArrow/>
                           <p>Andhra Pradesh, India</p>
                       </div>

                        <div className="flex items-center gap-3">
                           <FaMobileAlt/>
                           <p>+91 7799255500</p>
                       </div>
                       <div className="flex items-center gap-3">
                           <FaGithub/>
                           <p>dev-venu</p>
                       </div>

                       <div>
                             <div className="flex items-center  gap-3 mt-6 dark:text-white">
                                   <a href="#">
                                    <FaInstagram className="text-3xl"/>
                                   </a>
                                   <a href="#">
                                    <FaFacebook className="text-3xl"/>
                                   </a>
                                   <a href="#">
                                    <FaLinkedin className="text-3xl"/>
                                   </a>
                             </div>
                       </div>

                  </div>
                  
                       <div className="m-1 lg:mx-20 lg:gap-20 ">
                            <div className="dark:text-white  flex lg:flex-row md:flex-col  gap-6 p-2 lg:text-lg ">
                                
                       <ul className="lg:m-5">
    <li><a href="#Home">Home</a></li>
    <li><a href="#About Us">About Us</a></li>
    <li><a href="#Order">All Recipes</a></li>
    <li><a href="#Order">Banana Bread</a></li>
                     </ul>
                <ul className="lg:m-5">
    <li><a href="#Order">Banana Cake</a></li>
    <li><a href="#Order">Banana Pudding</a></li>
    <li><a href="#Order">Healthy Banana Desserts</a></li>
    <li><a href="#Order">Kids Favorites</a></li>
              </ul>
              <ul className="lg:m-5">
    <li><a href="#Order">Baking Tips</a></li>
    <li><a href="#Contact">FAQs</a></li>
    <li><a href="#Contact">Blog</a></li>
    <li><a href="#Contact">Contact Us</a></li>
                </ul>
                <ul className="lg:m-5">
    <li><a href="#Contact">Terms & Conditions</a></li>
    <li><a href="#Contact">Privacy Policy</a></li>
    <li><a href="#Contact">Sitemap</a></li>
                   </ul>
                            </div>
                       </div>
                  </div>
             </div>
        
    </>
  )
}

export default Footer;