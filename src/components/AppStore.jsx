import React from 'react'
import  AppStores  from "../assets/AppStore/AppStores.png";
import PlayStore from "../assets/AppStore/PlayStore.png";
import DeliveryBoy from "../assets/AppStore/DeliveryBoy.png";



const AppStore = () => {
  return (
  <>

       <div className="bg-gray-100 dark:bg-gray-950 py-14">
           <div className="container">
           <div className="flex flex-col lg:flex-row">
              <div className="flex flex-col items-center gap-4">
                    <div className="  space-y-6 max-w-xl mx-auto">
                    <h1 className="text-2xl text-center sm:text-left sm:text-4xl font-semibold dark:text-gray-300 text-gray-700">
                        Desserts are Available in Android and IOS
                    </h1>
                    </div>
                       <div className="flex flex-col  justify-center sm:justify-start items-center">
                            <a href="#">
                                <img 
                                   src={PlayStore}
                                   alt="PlayStore"
                                   className="max-w-[155px] sm:max-w-[125px] md:max-w-[205px]"
                                />
                            </a>
                             <a href="#">
                                <img 
                                   src={AppStores}
                                   alt="AppStore"
                                   className="max-w-[180px] sm:max-w-[150px] md:max-w-[230px]"
                                />
                            </a>
                       </div>
                     </div>


                          <div className="">
                            <img src={DeliveryBoy} alt="gif"
                             className="max-w-[300px] mx-auto"/>
                          </div>
                      </div>    

              </div>
           </div>
       

    </>
  )
}

export default AppStore;