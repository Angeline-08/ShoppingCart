import React from 'react'
import Header from '../components/Header'
import Banner from '../components/Banner'
import Collections from '../components/Collections'
import Footer from '../components/Footer'
import {Gents,Ladies} from '../Data'
import { useState } from 'react'
import WomenCollection from '../components/WomenCollection'


const MainPage = () => {
  const[gentsFashion, setgentsFashion]=useState(Gents)
  const[ladiesFashion,setladiesfashion]=useState(Ladies)
  return (
    <div>
        <Header/>
        <Banner/>
        <Collections gentsFashion={gentsFashion}/>
        <WomenCollection ladiesFashion={ladiesFashion}/>
        <Footer/>
    </div>
  )
}

export default MainPage


