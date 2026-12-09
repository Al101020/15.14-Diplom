import './menu.css';
import { useEffect} from 'react';
import { useLocation } from 'react-router-dom';

import { Link } from 'react-router-dom';

import { useNavigate } from 'react-router-dom';



const Menu = () => {
  const navigate = useNavigate();
  const location = useLocation();

  
  // useEffect(() => {
  //   const handleClick = (event) => {
  //     event.preventDefault();
  //     const href = event.target.href;
  //     console.log(href);
  //     const targetElement = document.getElementById(href.substring(1));
  //     if (targetElement) {
  //       targetElement.scrollIntoView({ behavior: 'smooth' });
  //     }
  //   };

  //   targetElement.addEventListener('click', handleClick);
  // }, [navigate, targetElement]);

  // function handleSuccess(e) {

  //   console.log(e.target.href);
  //   console.log('Pathname:', location.pathname); // Текущий путь
  //   console.log('Hash:', location.hash);         // Текущий хэш
  //   console.log('Key:', location.key);

  //   // const isHomePage = window.location.pathname === '/';
  //   // console.log(isHomePage);


  //   // // Получаем все ссылки с якорным href
  //   // const anchors = document.querySelectorAll('a[href^="#"]');
  //   // console.log(anchors);
  //   // const anchorsLink = document.querySelectorAll('Link[to^="#"]');
  //   // console.log(anchorsLink);

  //   // navigate('/#how-it-works');
  // };  // onClick={handleSuccess} // onNavigate={handleClick}

  return (
    <nav className='menu'>
      <ul className='menu__list'>
        <li className='menu__item'>
          {/* <Link to='/#about-us' className='menu__link' onNavigate={handleClick}>О нас</Link> */}
          <Link to='/#about-us' className='menu__link'>О нас</Link>
          {/* <a href='/#about-us' className='menu__link'>О нас</a> */}
        </li>
        <li className='menu__item'>
          <Link to='/#how-it-works' className='menu__link'>Как это работает</Link>
        </li>
        <li className='menu__item'>
          <Link to='/#feedback' className='menu__link'>Отзывы</Link>
        </li>
        <li className='menu__item'>
          {/* <Link to='#footer' className='menu__link'>Контакты</Link> */}
          <a href='/#footer' className="menu__link">Контакты</a>
        </li>
      </ul>
    </nav>
  );
};

export default Menu;
