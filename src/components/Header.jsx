import React, { useState } from 'react'
import styled from 'styled-components'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTimes, faBars } from '@fortawesome/free-solid-svg-icons';
import { useSelector, useDispatch } from 'react-redux';
import { setActiveNav } from '../store/navigation/actions'


const HeaderStyle = styled.header`
  position: fixed;
  top: 0; left: 0; right: 0;
  background: var(--black);
  z-index: 1000;
  padding: 2rem 9%;
  border-bottom: .1rem solid #fff3;
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 991px){
    padding: 2rem 4%;
  }

  @media(max-width: 768px){
    position: absolute;
    top: 0; left: 0; right: 0;
    background: var(--black);
    border-top: .1rem solid #fff3;
    padding: 1rem 2rem;
  }
`

const Logo = styled.a`
  font-weight: bolder;
  color: #fff;
  font-size: 2.5rem;
`

const NavigationBar = styled.nav`
  @media (max-width: 768px){
    position: absolute;
    top: 100%; left: 0; right: 0;
    background: var(--black);
    border-top: .1rem solid #fff3;
    padding: 1rem 2rem;
    clip-path: ${({isOpen}) => isOpen ? 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' : 'polygon(0 0, 100% 0, 100% 0, 0 0)'}
  }
`

const NavigationList = styled.a`
  font-size: 2rem;
  margin-left: 2.5rem;
  color: ${({isActive}) => isActive ? 'var(--red)' : '#fff'};
  cursor: pointer;

  &:hover{
    color: var(--red)
  }

  @media (max-width: 768px){
    display: block;
    margin: 1.5rem 0;
    padding: 1rem;
    background: var(--gradient);
    text-align: center;
    border-radius: .5rem;
    color: ${({isActive}) => isActive ? 'var(--black)' : null};

    &:hover{
      color: var(--black);
    }
  }
`
const MenuBar = styled(FontAwesomeIcon)`
  font-size: 3rem;
  color: #fff;
  cursor: pointer;
  display: none;
  transform: ${({ isOpen }) => isOpen ? 'rotate(180deg)' : 'none'};
  @media(max-width: 768px){
    display: block;
  }
`;


function Header({onSelect}) {

  const [isopen, setIsOpen] = useState(false)
  const activeNav = useSelector((state) => state.navigation.activeNav);
  const dispatch = useDispatch();

  function handleMenuBar(){
    setIsOpen((prevOpen) => !prevOpen)
  }

  function handleNav(nav){
    dispatch(setActiveNav(nav))
  }

  return (
    <HeaderStyle>
        <Logo href='#'>EmoTrackR</Logo>
        <MenuBar icon={isopen ? faTimes : faBars} onClick={handleMenuBar} isOpen={isopen} />


        <NavigationBar isOpen={isopen}>
            <NavigationList onClick={() => handleNav('home')} isActive={activeNav === 'home'}>
              Home
            </NavigationList>
            <NavigationList onClick={() => handleNav('features')} isActive={activeNav === 'features'}>
              Features
            </NavigationList>
            <NavigationList onClick={() => handleNav('start')} isActive={activeNav === 'start'}>
              Start
            </NavigationList>
            <NavigationList onClick={() => handleNav('dashboard')} isActive={activeNav === 'dashboard'}>
              Dashboard
            </NavigationList>
            <NavigationList onClick={() => handleNav('contact')} isActive={activeNav === 'contact'}>
              Contact
            </NavigationList>
        </NavigationBar>
    </HeaderStyle>
  )
}

export default Header