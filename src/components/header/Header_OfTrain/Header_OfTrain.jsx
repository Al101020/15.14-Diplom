// import '../header.css';
// import Logo from '../../components/logo/Logo';
import Logo from '../../logo/Logo';
import Menu from '../menu/Menu';
// import Menu from './menu/Menu';
// import Header_content from './header-content/Header_content';

//Header-OfTrain
const Header_OfTrain = () => {  // console.log(store.getState());
  return (
    <header className='header'>
      <div className='header-logo'>
        <Logo />
      </div>
      <Menu />
    </header>
  );
};

export default Header_OfTrain;
