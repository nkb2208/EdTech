import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useAuthStore } from './stores/auth.store';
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
import Profile from './features/auth/Profile';
import MainStudentLayout from './components/layout/MainStudentLayout';
import DashboardStudent from './features/student/dashboard/DashBoardStudent';
import StudentClass from './features/student/classes/StudentClass';
import StudentAssignment from './features/student/assignment/StudentAssignment';
import StudentSchedule from './features/student/schedule/StudentSchedule';
import StudentSubmittion from './features/student/submittion/StudentSubmittion';

function App() {
  const initAuth = useAuthStore((state) => state.initAuth);

  useEffect(() => {
    void initAuth();
  }, [initAuth]);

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


        <Route element= {<MainStudentLayout/>}>
          <Route path='/student' element= {<DashboardStudent/>}/>
          <Route path='/student/dashboard' element= {<DashboardStudent/>}/>
          <Route path='/student/classes' element= {<StudentClass/>}/>
          <Route path='/student/assignment/' element={<StudentAssignment/>}/>
          <Route path='/student/assignment/list' />
          <Route path='/student/assignment/list/'/>
          <Route path='/student/submittion' element= {<StudentSubmittion/>}/>
          <Route path='/student/schedule' element = {<StudentSchedule/>}/>
          <Route path='/student/liveroom'/>
          <Route path='/profile'/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;
