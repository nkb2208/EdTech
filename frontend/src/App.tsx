import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from './features/auth/LoginPage';
import RegisterPage from './features/auth/RegisterPage';
import AuthLayout from './components/layout/AuthLayout';
import ForgotPwdPage from './features/auth/ForgotPwdPage';
import MainLayout from './components/layout/MainLayout';
import DashBoard from './features/teacher/dashboard/DashBoard';
import Classes from './features/teacher/classes/Classes';
import Assignment from './features/teacher/assignments/Assignment';
import QuestionBank from './features/teacher/questionbank/QuestionBank';
import Schedule from './features/teacher/timetable/Schedule';
import ListSubmit from './features/teacher/assignments/ListSubmit';
import Submittion from './features/teacher/assignments/Submittion';
import Profile from './features/teacher/profile/Profile';

function App() {
  return (
    <BrowserRouter>
      {/* Auth */}
      <Routes >
        <Route element= {<AuthLayout/>}>
          <Route  path='/login' element= {<LoginPage/>}/>
          <Route path='/register' element= {<RegisterPage/>}/>
          <Route path='/forgot' element= {<ForgotPwdPage/>}/>
        </Route>

        <Route element= {<MainLayout/>}>
          <Route path='/' element= {<DashBoard/>}/>
          <Route path='/dashboard' element= {<DashBoard/>}/>
          <Route path='/classes' element= {<Classes/>}/>
          <Route path='/assignment/' element= {<Assignment/>}/>
          <Route path='/assignment/list' element= {<ListSubmit/>}/>
          <Route path='/assignment/list/submition' element= {<Submittion/>}/>
          <Route path='/questionbank' element={<QuestionBank/>}/>
          <Route path='/schedule' element= {<Schedule/>}/>
          <Route path='/liveroom'/>
          <Route path='/profile' element={<Profile/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;
