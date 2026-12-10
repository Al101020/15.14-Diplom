import './menu.css';
import { useEffect, useState} from 'react';
import { useLocation } from 'react-router-dom';

import { Link } from 'react-router-dom';

// import { useNavigate } from 'react-router-dom';

const Menu = () => {
  const [isHomePage, setIsHomePage] = useState(true);

  // const navigate = useNavigate();
  const location = useLocation();  //

  const handleSuccess = () => { // const handleSuccess = (event)
    // event.preventDefault();
    // console.log('Pathname:', location.pathname); // Текущий путь
    // console.log('Hash:', location.hash);         // Текущий хэш
    // console.log('Key:', location.key);

    // const isHome = location.pathname === '/';
    // console.log(isHome);
  };

  useEffect(() => {
    // Проверяем, что мы действительно на главной странице // console.log('Hash:', location.hash);
    if (location.pathname === '/') {      // console.log('Мы на главной странице');
      console.log('мы на HomePage'); //('мы на HomePage, hash - ' + location.hash) 
      if (location.hash !== '') {  // console.log('Hash:', location.hash);// Текущий хэш
        const hash = location.hash.split('#')[1];      
        console.log('hash есть - ' + hash);
      }
    }
  }, []);

  return (
    <nav className='menu'>
      <ul className='menu__list'>
        <li className='menu__item'>
          <Link to='/#about-us' className='menu__link' onClick={handleSuccess}>О нас</Link>
        </li>
        <li className='menu__item'>
          <Link to='/#how-it-works' className='menu__link' onClick={handleSuccess}>Как это работает</Link>
        </li>
        <li className='menu__item'>
          <Link to='/#feedback' className='menu__link' onClick={handleSuccess}>Отзывы</Link>
        </li>
        <li className='menu__item'>
          {/* <Link to='#footer' className='menu__link'>Контакты</Link> */}
          <a href='#footer' className='menu__link' onClick={handleSuccess}>Контакты</a>
        </li>
      </ul>
    </nav>
  );
};

export default Menu;
