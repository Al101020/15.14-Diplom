import { useSelector } from 'react-redux';
// import Loading from '../../../Loading/Loading';
import Loading from '../../Loading/Loading';
import ItemTrain from '../ItemTrain';

const RightSide = () => {
  
  const { direction } = useSelector((state) => state.direction);

  const { isLoading } = useSelector((state) => state.direction);
  // console.log(isLoading); // isLoading -> загружается

  if (isLoading) {
    return (
      <div className='right-side'>
        <Loading />
      </div>
    );
  } else if (!direction.items) {
    return (
      <div className='right-side'>
        <div className='red'>Ничего не найдено</div>
      </div>
    );
  }

  return (
    <div className='right-side'>
      {direction.items  && <div className='info'>Найдено {direction.items.length}</div>}
      {direction.items && <ItemTrain items={direction.items} />}
    </div>
  );
};
  
export default RightSide;

  // console.log(direction.items);
 //  useDispatch,
// import './BodyOfTrain.css';

// import LeftSide from './leftSide/LeftSide'; 

// import ItemTrain from './ItemTrain';
