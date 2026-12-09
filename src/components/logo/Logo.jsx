import logo from '../../assets/logo.svg';
import './Logo.css';
import { useNavigate } from 'react-router-dom';


const Logo = () => {

  const navigate = useNavigate();

  const onClick = () => {    // console.log('onClick');
    navigate('/');
  };
  
  return (
    <div className='logo'>
      <img src={logo} alt='Логотип' onClick={onClick} />
    </div>
  );
};

export default Logo;
