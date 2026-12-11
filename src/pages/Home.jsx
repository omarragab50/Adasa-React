import React from 'react'
import Hero from '../components/Hero/Hero'
import CardHome from '../components/CardHome/CardHome'
import Categories from '../components/Categories/Categories'
import Articles from '../components/Articles/Articles'
import Subscribe from '../components/Subscribe/Subscribe'

export default function Home() {
  return (
    <>
    <Hero/>
    <CardHome/>
    <Categories/>
    <Articles/>
    <Subscribe/>
    </>
  )
}
