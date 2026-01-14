import React from 'react'

import { Outlet } from 'react-router-dom'
// import TopBar from '../common/TopBar'
import Header from '../common/Header'
import Footer from '../common/Footer'


const LayOut = () => {
    return (
        <>
            {/* <TopBar /> */}
            <Header />
            <main>

                <Outlet />
            </main>

            <Footer />
        </>
    )
}

export default LayOut