
import Logo from '../../logo/Logo';
import Menu from '../menu/Menu';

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
