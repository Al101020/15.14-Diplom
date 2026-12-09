import './menu.css';

import { Link } from 'react-router-dom';

import { useNavigate } from 'react-router-dom';


const Menu = (e) => {
  // function handleSuccess() {    // console.log(e);
  //   // navigate('/#how-it-works')
  // };  // onClick={handleSuccess}
  return (
    <nav className='menu'>
      <ul className='menu__list'>
        <li className='menu__item'>
          <Link to='/#about-us' className='menu__link'>О нас</Link>
          {/* <a href='/#about-us' className="menu__link">О нас</a> */}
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
