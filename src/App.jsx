import React from 'react'
import LayOut from './components/layOut/LayOut'
import Home from './pages/Home/Home'
import { Route, Routes } from 'react-router-dom'
import Books from './pages/Books/Books'
import MyBooksList from './pages/MyBooks/MyBookList'
import WhoWeAre from './pages/AboutUs/WhoWeAre'
import ContactUs from './pages/Contact/ContactUs'

const App = () => {
  return (
    <>
      <div>
        <Routes>
          {/* Main User Layout */}
          <Route path="/" element={<LayOut />}>
            <Route index element={<Home />} />
            <Route path="/books" element={<Books />} />
            <Route path="/my-books" element={<MyBooksList />} />
            <Route path="/about" element={<WhoWeAre />} />
            <Route path="/contact" element={<ContactUs />} />
          </Route>

          {/* Admin Panel Routes under AdminLayout */}
          {/* <Route path="/adminportal" element={<AdminLayout />}>
          <Route index element={<DashBoard />} />

       </Route> */}
        </Routes>
      </div>
    </>
  )
}

export default App