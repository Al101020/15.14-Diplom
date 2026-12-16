import {  useSelector } from 'react-redux'; // useDispatch,
import './tooltip.css';
import Loading from '../../../Loading/Loading';


const Tooltip1 = (props) => {
  //
  // console.log(props);
  //
  const cities = props.cities;
  const onClickA = props.onClickA;  

  const { isLoading, isError, error } = useSelector(state => state.cities1);

  //
  // const inputWhereFrom = props.inputWhereFrom;
  // // console.log(inputWhereFrom);
  // if (!inputWhereFrom === '') {
  //   console.log(inputWhereFrom);
  // }

  const { theSearchIsEqualToZero } = useSelector(state => state.cities1);

  if (theSearchIsEqualToZero) {
    return (
      <div className='tooltip'>
        <div style={{color: 'red'}}>Ничего не найдено</div>
      </div>    
    );
  } else if (isLoading) {
    return (
      <div className='tooltip'>
        <Loading />
      </div>    
    );
  } else if (isError) {
    return (
      <div className='tooltip'>
        <div>{error}</div>
      </div>    
    );
  } else if (cities.length === 0 ) {
    return (
      <div className='tooltip'>
        <div className='tooltip__info'>Начните вводить</div>
      </div>    
    );
  } else if (cities.length > 0 ) {    // console.log(cities);
    return (
      <ul className='tooltip'>
        {cities.map((city, idC) => (
          <li key={idC}>
            <div
              className='tooltip__city-name'
              id={city.id} 
              onClick={onClickA}
              >{city.name}</div>
            <div style={{ display: 'none' }}>{city._id}</div>
          </li>
        ))}
      </ul> 
    );
  } else {
    return (
      <>
        <p>Сработала последняя "Else"</p>
      </>
    );
  };
};

export default Tooltip1;
