import React from "react";
import review1 from "../assets/Testimonials/review1.png";
import review2 from "../assets/Testimonials/review2.jpg";
import review3 from "../assets/Testimonials/review3.jpg";


const testimonialData = [
  {
    id: 1,
    name: "Samuel",
    des: `Absolutely love this place! Every dessert tastes homemade and perfectly 
    balanced—not too sweet, just right. You can tell a lot of care goes into each item.
     This website is now my go-to whenever I’m craving something special.`,
    img: review1,
  },
  {
    id: 2,
    name: "John Doe",
    des: `The desserts are not only delicious but beautifully presented.
     Ordering was easy, and everything arrived fresh and full of flavor.
      I’ve recommended this site to friends and family, and everyone has been impressed!`,
    img: review2,
  },
  {
    id: 3,
    name: `Smith`,
    des: `I’m obsessed! From the first bite, you can taste the quality and creativity.
     There’s a great variety, and each dessert feels unique.
      It’s clear this team is passionate about what they do.`,
    img: review3,
  },
];

const Testimonials = () => {

  return (
    <>
    
      <div id="About Us" className="py-10 dark:bg-gray-950">
          
        <div className="text-center mb-20 max-w-[400px] mx-auto">
          <p className="text-sm bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
            Testimonials
          </p>
          <h1 className="text-3xl font-bold dark:text-primary">
            {" "}
            Testimonials{" "}
          </h1>
          <p className="text-xs text-gray-400 dark:text-white">
            {" "}
            Baked with Love, Reviewed with Joy These testimonials come straight
            from our customers’ hearts—and taste buds. Nothing makes us happier
            than knowing our desserts made someone’s day a little sweeter.
          </p>
        </div>
      
         <div className="grid grid-cols-1 max-w-[600px] mx-auto gap-6">
        {testimonialData.map((item) => (
          <div key={item.id} className="my-6 ">
            <div
              className="flex flex-col justify-center items-center p-4 gap-4 text-center shadow-lg 
                 mx-4 rounded-xl dark:bg-gray-800 bg-primary/10 relative">
             
              <img
                src={item.img}
                alt=""
                className="rounded-full block mx-auto h-24 w-24"
              />

              <p className="text-gray-500 text-sm ">{item.des}</p>

              <h1 className="text-xl font-bold">{item.name}</h1>

              <p className="text-black/20 text-9xl font-serif absolute top-0 right-0">
                ,,
              </p>
            </div>
            </div>
          
        ))}
        </div>
        
      </div>
    </>
  );
};

export default Testimonials;
