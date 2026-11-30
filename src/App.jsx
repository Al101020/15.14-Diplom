import { Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ChoiceOfTrain from './pages/choiceOfTrain';
import './App.css';

export const App = () => {
  return (
    <Routes>
      <Route path='/' element={<HomePage />} />
      <Route path='/ChoiceOfTrain' element={<ChoiceOfTrain />} />
    </Routes>
)};
