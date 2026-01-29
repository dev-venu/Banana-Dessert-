import React, { useEffect, useState } from 'react'
import { BsSunFill } from 'react-icons/bs';
import { FaMoon } from 'react-icons/fa6';

const ThemeSwitcher = () => {

     const[theme, setTheme] = useState(null);

     useEffect(() => {
         if(window.matchMedia("prefer-color-scheme: dark").matches){
                    setTheme('dark')
         } else{
                setTheme('light')
         }
     },[]);

     useEffect(() => {
           if(theme === 'dark'){
                   document.documentElement.classList.add('dark')
           } else{
                    document.documentElement.classList.remove('dark')
           }
     },[theme]);

     const handleThemeSwitcher = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
     }

  return (

    <div>
        
         <button onClick={handleThemeSwitcher} className='bg-gray-100  rounded-full text-yellow-500 dark:text-orange-400'>
                {theme === 'dark' ? <FaMoon/> : <BsSunFill/>}
         </button>

    </div>


  );
};

export default ThemeSwitcher;