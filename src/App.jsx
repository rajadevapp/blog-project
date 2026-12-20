
import './App.css';
import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginForm from './form/login/loginForm';
import SignUpForm from './form/signUp/signUpForm';
import Dashboard from './dashboard';
import AppLayout from './layout/layout';
import BlogForm from './form/blog/blogForm';
import BlogTable from './blog/blogTable';
import useUserStore from './store/userStore';
import BlogList from './blog/blogList';
function App() {
  const user = useUserStore((state) => state.user);
  console.log('user in app jsx: ', user);
  return (
    <>
      <BrowserRouter>
        <AppLayout>
          <Routes>
             <Route path="/" element={<Dashboard />} />
              <Route path="/blog" element={user?.role == 'admin' ? <BlogTable/> : <BlogList/>} />
              <Route path="/blog/add" element={<BlogForm/>} />
              <Route path="/login" element={<LoginForm />} />
              <Route path="/signUp" element={<SignUpForm />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </>
  )

}

export default App
