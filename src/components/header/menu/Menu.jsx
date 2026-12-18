import { useEffect, useState } from 'react'; //
import { Link } from 'react-router-dom';

import { useLocation } from 'react-router-dom';

import './menu.css';
import ScrollToSection from './ScrollToSection';

const Menu = () => {
  const location = useLocation();
  const [clickMemu, setClickMemu] = useState(false);

  useEffect(() => {
    if (clickMemu) {      // console.log('Кликнули по меню');
      setClickMemu(false);
      ScrollToSection(location);// ScrollToSection(location);
    }
  }, [clickMemu]);

  const handleSuccess = () => { //  //const handleSuccess => (event)
    // event.preventDefault();
    setClickMemu(true);
  };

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
          <Link to='#footer' className='menu__link' onClick={handleSuccess}>Контакты</Link>
        </li>
      </ul>
    </nav>
  );
};

export default Menu;
