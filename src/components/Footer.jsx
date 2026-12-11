import React from 'react'
import styled from 'styled-components'

const FooterCredit = styled.p`
    text-align: center;
    background: rgb(56, 55, 55);
    padding: 2em;
    font-size: 1.5em;
    font-weight: bold;
    color: #fff;
    margin-bottom: -1em;
`

const Name = styled.span`
    color: var(--red);
    text-shadow: 1px 1px black;
    font-size: 1.7rem; 
`

function Footer() {
  return (
    <FooterCredit>Created by <Name>IGWE-BENSON IZIBEDIOMZE SARAH</Name> | All Rights Reserved</FooterCredit>
  )
}

export default Footer