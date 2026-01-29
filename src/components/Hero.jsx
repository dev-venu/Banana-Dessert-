import React from "react";
import img1 from "../assets/deserts/img1.png";
import img2 from "../assets/deserts/img2.png";
import img3 from "../assets/deserts/img3.png";
 // import img4 from "../assets/deserts/img4.png";

   
       const ImageList = [
            {
              id: 1,
              image: img1,
            },
            {
              id: 2,
              image: img2,
            },
            {
              id: 3,
              image: img3,
            },
           
           
           
          
       ]

    { /*  const bgImage = {
            backgroundImage:`url(${bgImg})`,
            backgroundPosition: "center",
            backgroundSize:"over",
            backgroundRepeat:"no-repeat",
            width: "100%",
            height:"100%",
       };  */}

  const Hero = () => {
     
    const [imageId,setImageId] = React.useState(img1);
      
    

  return (
    <div>
            <div id="Home" className="min-h-[550px] sm:min-[600px] bg-gray-100 dark:bg-gray-950 
             dark:text-white duration-200 flex justify-center items-center">
                  <div className="container pb-8 sm:pb-0">
                  <div className="grid grid-cols-1 sm:grid-cols-2">
                         <div className="flex flex-col justify-center gap-4 pt-12 sm:pt-0 
                         text-center sm:text-left order-2 sm:order-1">
                            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold">
                             Welcome to the Banana Desserts
                              </h1>
                              <p className="text-sm"> 
                                   A luscious banana dessert made with ripe, golden bananas, layered with smooth,
                                    creamy sweetness and a hint of warmth. Each bite melts in your mouth, balancing 
                                   natural fruitiness with rich, indulgent flavors for a comforting yet irresistible treat.
                              </p>
                              <div>
                                <button className="bg-gradient-to-r from-primary to-secondary
                                 text-white px-4 py-2 rounded-full hover:scale-105 duration-200">
                                  Order Now
                                </button>
                              </div>
                         </div>
                         <div className= "order-1 sm:order-1 min-h-[450px] sm:min-h-[450px] flex justify-center items-center relative" >
                                 <div className="flex justify-center items-center h-[300px] sm:h-[450px] overflow-hidden">
                                   <img 
                                      src={imageId}
                                      alt=""
                                      className="w-[300px] sm:w-[450px] mx-auto spin"
                                   />
                                 </div>
                            <div className="flex lg:flex-col lg:top-1/2 lg:translate-y-1/2 lg:py-2 justify-center
                             gap-4 absolute bottom-[0px] lg:right-10 bg-white/30 rounded-full">
                            
                                  {ImageList.map((item) => (
                                     <img 
                                      key={item.id}
                                      src={item.image}
                                      className="max-w-[80px] h-[80px] object-contain inline-block hover:scale-105 duration-200"
                                        onClick={() => {
                                            setImageId(
                                              item.id === 1 ? 
                                              img1 : item.id ===
                                              2 ? img2 : img3
                                            );
                                        }}
                                     />
                                  ))}

                            </div>
                          </div>
                      </div>
                  </div>
            </div>
    </div>
  )
}

export default Hero;