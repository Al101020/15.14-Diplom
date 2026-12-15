
import { useEffect, useState} from 'react';
import { useLocation } from 'react-router-dom';


const ScrollToSection = () => {
  console.log('ScrollToSection');
  const location = useLocation();
  console.log('Pathname:', location.pathname); // Текущий путь
  //   console.log('Hash:', location.hash);         // Текущий хэш
  //   console.log('Key:', location.key);
  

//   useEffect(() => {}, []);

//   return (
//     <div className='scroll-to-section'></div>
//   );
};

export default ScrollToSection;
