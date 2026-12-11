import React, { useEffect, useRef } from 'react'
import './App.css'
import Header from './components/Header'
import Home from './components/Home'
import Features from './components/Features'
import Start from './components/Start'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Dashboard from './components/Dashboard'
import { useSelector, useDispatch } from 'react-redux';
import styled from 'styled-components'

const Wrapper = styled.div`
  margin: 0
  margin-bottom: -1em;
`

function App() {
  const activeNav = useSelector((state) => state.navigation.activeNav);
  const homeRef = useRef(null)
  const featuresRef = useRef(null);
  const startRef = useRef(null);
  const dashboardRef = useRef(null)
  const contactRef = useRef(null)
  const dispatch = useDispatch()


  useEffect(() => {
    if (activeNav === 'home'){homeRef.current.scrollIntoView({behavior: 'smooth'})}
    if (activeNav === 'features') {featuresRef.current.scrollIntoView({ behavior: 'smooth' })}
    if (activeNav === 'start') {startRef.current.scrollIntoView({ behavior: 'smooth' })}
    if (activeNav === 'dashboard') {dashboardRef.current.scrollIntoView({ behavior: 'smooth' })}
    if (activeNav === 'contact') {contactRef.current.scrollIntoView({ behavior: 'smooth' })}
  }, [activeNav]);

  useEffect(() => {
    const sections = [
      { ref: homeRef, name: 'home' },
      { ref: featuresRef, name: 'features' },
      { ref: startRef, name: 'start' },
      { ref: dashboardRef, name: 'dashboard' },
      { ref: contactRef, name: 'contact' },
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            dispatch({ type: 'SET_ACTIVE_NAV', payload: entry.target.getAttribute('data-nav') });
          }
        });
      },
      {
        root: null, 
        rootMargin: '0px',
        threshold: 0.7, 
      }
    );

    sections.forEach((section) => {
      if (section.ref.current) {
        section.ref.current.setAttribute('data-nav', section.name)
        observer.observe(section.ref.current);
      }
    });

    return () => observer.disconnect(); 
  }, [dispatch]);

  if(activeNav === 'dashboard'){
    return(
      <Wrapper>
        <Header/>
        <div ref={dashboardRef}><Dashboard/></div>
        <Footer/>
      </Wrapper>
    )
  }

  return (
    
    <Wrapper>
     <Header/>
      <div ref={homeRef}><Home/></div>
      <div ref={featuresRef}><Features id='features'/></div>
      <div ref={startRef}><Start/></div>
      <div ref={contactRef}><Contact/></div>
     <Footer/>
    </Wrapper>
   
  )
}

export default App