
// import { useEffect, useState} from 'react';
// import { useLocation } from 'react-router-dom';


const ScrollToSection = (location) => {  // preventDefault();
  const pathname = location.pathname;
  const hash = location.hash;
  console.log(hash);
  const id = hash.replace(/^#/, '');
  
  
  if (pathname === '/') {
    const element = document.getElementById(id);
    console.log('мы на домашней странице');
    console.log(element);
    element.scrollIntoView({
      behavior: 'smooth' // 'smooth' для анимации, 'auto' для мгновенного перехода
    });
  } else {
    console.log('мы НЕ домашней странице');
  };
  
  
  // console.log(element);
  // scrollIntoView(element);
  

// console.log('Pathname:', pathname); // Текущий путь
// console.log('Hash:', hash);         // Текущий хэш

  

  // console.log('Hash:', location.hash);         // Текущий хэш
  // console.log('Key:', location.key);

  // console.log('ScrollToSection');

//   useEffect(() => {}, []);

  // return (
  //   <div className='scroll-to-section'></div>
  // );
};

export default ScrollToSection;
