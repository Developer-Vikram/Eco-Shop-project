import React from 'react'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import Banner from '../Components/Banner'
import Category from '../Components/Category'
import HealthyGoods from '../Components/Healthy-goods'
import FreshCards from '../Components/FreshCards'
import Flashsale from '../Components/Flashsale'
import TopProduct from '../Components/TopProduct'
import Grocery from '../Components/Grocery'
import Drinksjuice from '../Components/Drinks&juice'
import Grocerysec from '../Components/Grocerysec'
import Popsales from '../Components/Popsales'

const Home = () => {
  return (
    <>
    <Header />
    <Banner/>
    <Category/>
    <HealthyGoods/>
    <FreshCards tit="Fresh Vegetables" />
    <Flashsale />
    <TopProduct/>
    <Grocery />
    <Drinksjuice/>
    <Grocerysec/>
    <Popsales />
    <Footer/>
    </>
  )
}

export default Home