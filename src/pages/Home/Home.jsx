import React from 'react'
import Hero from '../../components/layOut/Hero'
import ViewAllBooks from '../../components/layOut/ViewAllBooks'
import SearchBooks from '../../components/layOut/SearchBooks'
import IssueBookRequest from '../../components/layOut/IssueBookRequest'
import ViewIssuedBooks from '../../components/layOut/ViewIssuedBooks'
import ReturnBookRequest from '../../components/layOut/ReturnBookRequest'
const Home = () => {
    return (
        <>
            <Hero />
            <ViewAllBooks/>
            <SearchBooks/>
            <IssueBookRequest/>
            <ViewIssuedBooks/>
            <ReturnBookRequest/>
        </>
    )
}

export default Home