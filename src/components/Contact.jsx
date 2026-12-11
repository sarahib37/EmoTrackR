import React from 'react'
import styled from 'styled-components'
import blackBg from '../assets/background4.jpeg'

const ContactSection = styled.section`
    padding: 3rem 9%;
    background: url(${blackBg}) no-repeat;
    background-size: cover;
    background-positioin: center;
    min-height: 100vh;
    text-align: center;
`

const Heading = styled.h1`
    text-align: center;
    color: transparent;
    background: var(--gradient);
    --webkit-background-clip: text;
    background-clip: text;
    font-size: 5rem;
    text-transform: uppercase;
    padding: 1rem;

    @media (max-width: 400px){
        font-size: 3.5rem;
    }
`

const Form = styled.form`
  padding: 3.5rem 3rem;
  position: relative;
  background: ash;
  border: 2px solid rgba(255, 255, 255, .5);
  box-shadow: 0 0 30px #666;
  display: flex;
  flex-direction: column;
  justify-content: space-around;
  align-items: center;
  width: 70%;
  border-radius: 20px;
  margin: 0 auto;
  gap: 2em;
  backdrop-filter: blur(20px);
`

const Label = styled.label`
    display: flex;
    flex-direction: column-reverse;
    text-align: left;
    width: 100%;
    gap: 1em;
    position: relative;
`

const Input = styled.input`
    position: relative;
    width: 100%;
    margin: 1.5rem 0;
    padding: 1rem;
    padding-bottom: 0;
    margin-bottom: 0;
    border-bottom: .2rem solid #6b6868;
    font-size: 1.7rem;
    text-transform: none;
    background: inherit;
    color: #fff;

    &:focus{
      border-color: var(--red)
    }
`

const Textarea = styled.textarea`
    width: 100%;
    margin: 1.5rem 0;
    padding: 1rem;
    padding-bottom: 0;
    margin-bottom: 0;
    border-bottom: .2rem solid #6b6868;
    font-size: 1.7rem;
    text-transform: none;
    background: inherit;  
    resize: none;
    height: 10rem;
    color: #fff;

    &:focus{
      border-color: var(--red)
    }
`

const LabelTitle = styled.p`
    font-size: 1.7rem;
    position: absolute;
    top: 2.3rem; left: 0;
    color: #fff;

    ${Input}:focus ~ &,
    ${Textarea}:focus ~ & {
        top: -.8rem;
        font-size: 1.5rem;
        color: var(--red);
    }
`

const FormBtn = styled.input`
  display: inline-block;
  padding: .7rem 3rem;
  margin-top: 1rem;
  border-radius: 5rem;
  background: var(--gradient);
  color: #fff;
  cursor: pointer;
  font-size: 1.7rem;

  &:hover{
      transform: scale(1.1);
  }
`

function Contact() {
  return (
    <ContactSection>
      <Form>
        <Heading>Contact us</Heading>

        <Label>
          <Input type='text' required></Input>
          <LabelTitle>Name</LabelTitle>
        </Label>

        <Label>
          <Input type='email' required></Input>
          <LabelTitle>E-mail</LabelTitle>
        </Label>

        <Label>
          <Input type='number' required></Input>
          <LabelTitle>Number</LabelTitle>
        </Label>

        <Label>
          <Textarea required name='' id='' cols='30' rows='10'></Textarea>
          <LabelTitle>Message</LabelTitle>
        </Label>

        <FormBtn type='submit' value='send message'/>
      </Form>
    </ContactSection>
  )
}

export default Contact