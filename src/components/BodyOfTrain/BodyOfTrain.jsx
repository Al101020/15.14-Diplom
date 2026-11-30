import './BodyOfTrain.css';
import { useSelector } from 'react-redux'; //  useDispatch,

const BodyOfTrain = () => {    // console.log('kbivuyvtuc');
  const { directions } = useSelector((state) => state.direction);
  console.log(directions);
  
  return (
    <div className='BodyOfTrain'>
      {/* {directions.map((item, id) => (
        <div key={id}>
          <div>{item.Trans}</div>
        </div>
      ))}; */}
    </div>
  );
};
  
export default BodyOfTrain;