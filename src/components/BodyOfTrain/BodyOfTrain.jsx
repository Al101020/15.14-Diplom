import './BodyOfTrain.css';

import LeftSide from './side/LeftSide';
import RightSide from './side/RightSide';

const BodyOfTrain = () => {

  return (
    <div className='BodyOfTrain'>
      <LeftSide />
      <RightSide />
    </div>
  );
};
  
export default BodyOfTrain;

// import { useSelector } from 'react-redux'; //  useDispatch,

// import ItemTrain from './ItemTrain';
  
  // const { direction } = useSelector((state) => state.direction);  // console.log(direction.items);

  // const { isLoading } = useSelector((state) => state.direction);
  // console.log(isLoading);

