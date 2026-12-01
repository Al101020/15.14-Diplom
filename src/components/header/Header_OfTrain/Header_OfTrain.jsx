import './Header_OfTrain.css';

import Logo from '../../logo/Logo';
import Menu from '../menu/Menu';
import TrainSearchForm from '../header-content/TrainSearchForm';

//Header-OfTrain
const Header_OfTrain = () => {  // console.log(store.getState());
  return (
    <header className='header-of-train'>
      <div className='header-logo'>
        <Logo />
      </div>
      <Menu />
      <TrainSearchForm />
    </header>
  );
};

export default Header_OfTrain;
