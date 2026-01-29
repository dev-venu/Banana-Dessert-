import React from 'react'
import img4 from "../assets/deserts/img4.png";
import { GrSecure } from 'react-icons/gr';
import { IoFastFood } from 'react-icons/io5';
import { GiFoodTruck } from 'react-icons/gi';
import { FaShoppingCart } from 'react-icons/fa';

const Banner = () => {
  return (
    <div>

          <div className=" min-h-[550px] dark:bg-gray-950">
              <div>
                  <div data-aos="slide-up"
                       data-aos-duration="300"
                       className="container "
                            >
                             
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <img 
                                         src={img4}
                                          alt=''
                                          className="max-w-[430px] w-full mx-auto drop-shadow-[-10px_10px_12px_rgba(0,0,0,0.1)]"
                                    />
                                 </div>
                                  <div className="flex justify-center items-center">
                                    <div className="flex flex-col justify-center  gap-6 sm:pt-0">
                                       <h1 className="text-3xl sm:text-4xl font-bold dark:text-white">
                                             Gourmet Banana Dessert Symphony
                                       </h1>
                                       <p className="text-sm text-gray-900 tracking-wide leading-5 dark:text-white">
                                             An elegant chef-style dessert featuring 
                                               roasted banana, banana ice cream, vanilla quenelle,
                                                  berry compote, crunchy nuts, and light cream textures. 
                                        A modern fusion of flavors and textures in every bite.
                                       </p>
                                       
                                       <div className="flex gap-6">
                                       
                                       <div>
                                             <GrSecure className="text-4xl h-20 w-20 shadow-sm p-5 rounded-full bg-violet-100 dark:bg-violet-500"/>
                                       </div>
                                       <div>
                                             <IoFastFood className="text-4xl h-20 w-20 shadow-sm p-5 rounded-full bg-orange-100 dark:bg-orange-500"/>
                                       </div>
                                        <div>
                                             <GiFoodTruck className="text-4xl h-20 w-20 shadow-sm p-5 rounded-full bg-green-100 dark:bg-green-500"/>
                                       </div>
                                          </div>

                                          <div>
                                            <button className="flex gap-2 bg-gradient-to-r from-primary to-secondary text-white px-6 py-3 rounded-full hover:scale-105 duration-200">
                                                Order Now <FaShoppingCart className="text-xl text-white drop-shadow-sm cursor-pointer" />
                                            </button>
                                          </div>

                                         </div>

                                         </div>
                                    
                                     </div>

                                </div>
                       </div>   

                  </div>
              </div>
          

    
  )
}

export default Banner;