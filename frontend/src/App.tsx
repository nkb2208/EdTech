import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from './features/auth/LoginPage';
import RegisterPage from './features/auth/RegisterPage';
import AuthLayout from './components/layout/AuthLayout';
import ForgotPwdPage from './features/auth/ForgotPwdPage';
import MainLayout from './components/layout/MainLayout';
import DashBoard from './features/teacher/dashboard/DashBoard';
import Classes from './features/teacher/classes/Classes';
import Assignment from './features/teacher/assignments/Assignment';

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
          <Route path='/dashboard' element= {<DashBoard/>}/>
          <Route path='/classes' element= {<Classes/>}/>
          <Route path='/assignment' element= {<Assignment/>}/>
          <Route path='/schedule'/>
          <Route path='/liveroom'/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App;
