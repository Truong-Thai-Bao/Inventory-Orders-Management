import React, { Fragment } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment } from './redux/slices/counterSlice'
import { styled } from 'styled-components';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { routes } from './routes';
import HeaderComponent from './components/HeaderComponent/HeaderComponent';
import DefaultComponent from './components/DefaultComponent/DefaultComponent';

function App() {  

  return (
    <div>
      <Router>
        <Routes>
          {routes.map((route) => {
            const Page = route.page;
            //Sử dụng cho 404 
            const Layout = route.isShowHeader ? DefaultComponent : Fragment;  
            return(
              <Route path={route.path} element={
                <Layout>
                  <Page/>
                </Layout>               
              } />
            )
          })}
        </Routes>
      </Router>
    </div>
  )
}
export default App