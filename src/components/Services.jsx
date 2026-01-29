import React from 'react';
//import img1 from "../assets/deserts/img1.png";
import img2 from "../assets/deserts/img2.png";
import img3 from "../assets/deserts/img3.png";


  const ServicesData = [
       {
        id:1,
        Image: img3,
        name: "Caramelized Banana Royal",
        description:  `Golden pan-seared banana slices layered on a crisp biscuit base
 finished with silky vanilla cream caramel sauce and a delicate scoop of banana ice cream.
 A perfect balance of warm caramel and cool creaminess.`,
       },
        {
        id:2,
        Image: img2,
        name: "Classic Banana Split Trio",
        description:  `Fresh banana halves topped with three scoops of ice cream—vanilla,
 chocolate, and strawberry—drizzled with rich chocolate sauce.
 A timeless dessert loved by all ages.`,
       },
        {
        id:3,
        Image: img3,
        name: "Gourmet Banana Dessert Symphony",

   description:  `An elegant chef-style dessert featuring 
   roasted banana, banana ice cream, vanilla quenelle,
    berry compote, crunchy nuts, and light cream textures. 
    A modern fusion of flavors and textures in every bite.`,
       },
  ]

const Services = () => {
  return (
    <div>
           <div id="Order" className="py-10 dark:bg-gray-950">
            <div className="container">
                <div className="text-center mb-20 max-w-[400px] mx-auto">
                    <p className="text-sm bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                        Our Services  
                    </p>
                    <h1 className="text-3xl font-bold dark:text-primary"> Services </h1>
                    <p className="text-xs text-gray-400 dark:text-white">
                        {" "}
                        Banana Desert is a dessert studio dedicated to banana-inspired creations.
                         We combine fresh bananas, refined flavors, and careful craftsmanship to create 
                         desserts that are rich, comforting, and unforgettable. 
                        From classic favorites to modern banana treats, every dessert is made fresh and served with care.
                    </p>
                </div>
                  <div>

                     <div className="flex flex-col lg:flex-row justify-center items-center  gap-20 " >
                        {ServicesData.map(({id,Image,name,description}) => {
                            return (
                                <div key={id} className=" max-w-[300px] group rounded-2xl bg-white dark:bg-gray-800
                                 dark:hover:bg-primary hover:text-white duration-300 p-4 shadow-xl">
                                    <div className="h-[100px]">
                                        <img src={Image} alt=""  className="max-w-[200px] mx-auto block 
                                        transform -translate-y-14 group-hover:rotate-6 duration-300"/>
                                    </div>
                                    <div className="p-4 text-center">
                                        <h1 className="group-hover:text-gray-500  text-xl font-bold">{name}</h1>
                                        <p className="text-gray-500 group-hover:text-black text-sm line-clamp-2 ">{description}</p>
                                    </div>
                                </div>
                            )
                        })}
                     </div>
                    </div>
                </div>
           </div>
    </div>
  )
}

export default Services;