import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.tsx'
import ListCourse from './btvn/b1'
import Calculation from './btvn/b2'
import UserInfo from './btvn/b3'
import ColorBox from './btvn/b4'
import FormatName from './btvn/b5'
// import AdminIndex from './btvn/b6'
import UserLayout from './btvn/b7'
import UserTable from './btvn/b8'
import TodoListIndex from './btvn/b9'
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ListCourse/>
    <Calculation/>
    <UserInfo/>
    <ColorBox color="red" />
    <ColorBox color="blue" />
    <ColorBox color="green" />
    <FormatName/>
    {/* <AdminIndex/> */}
    <UserLayout/>
    <UserTable/>
    <TodoListIndex/>
  </StrictMode>,
)
