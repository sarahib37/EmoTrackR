import React from 'react'
import styled from 'styled-components'
import blackBg from  '../assets/background2.jpeg'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChartLine, faChartBar, faBook, faLightbulb, faShieldAlt, faLock } from '@fortawesome/free-solid-svg-icons';


const HomeSection = styled.section`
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

const Box = styled.div`
    margin: 1rem;
    border-radius: .5rem;
    text-align: center;
    background: #292828;
    padding: 1rem;
    flex: 1 1 30rem;
    cursor: pointer;
    height: 520px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 2em;

    &:hover{
        background: var(--gradient)
    }

    &:hover > *{
        color: #fff;
        text-shadow: .5px .5px black;
    }
`

const BoxContainer = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
`

const Icon = styled(FontAwesomeIcon)`
    color: var(--red);
    font-size: 5rem;
    padding: 1rem;
`

const BoxTitle = styled.h3`
    color: var(--black);
    font-size: 2.4rem;
    padding: 1rem;
    color: #fff;
    text-shadow: 2px 2px black;
`

const BoxDesc = styled.p`
    color: #666;
    font-size: 1.6rem;
    padding: 1rem;
    line-height: 1.5;
    text-shadow: .3px .3px #fff;
`

function Features() {
  return (
    <HomeSection>
        <Heading>App Features</Heading>

        <BoxContainer>
            <Box>
                <Icon icon={faChartLine}></Icon>
                <BoxTitle>Mood Detection</BoxTitle>
                <BoxDesc> 
                    EmoTrackR incorporates sophisticated mood detection algorithms that accurately identify 
                    current emotional states based on user input and contextual data. This feature allows for 
                    real-time emotional awareness, enabling users to understand and reflect on their emotions 
                    as they occur
                </BoxDesc>
            </Box>

            <Box>
                <Icon icon={faChartBar}></Icon>
                <BoxTitle>Emotional Insights Dashboard</BoxTitle>
                <BoxDesc>
                    Serving as a centralized hub for emotional data visualization and analysis, the Emotional Insights 
                    Dashboard offers users comprehensive tools to gain deeper insights into their emotional trends and 
                    patterns over time. Through interactive charts, graphs, and statistics, users can better understand 
                    their emotions and make informed decisions about their well-being
                </BoxDesc>
            </Box>

            <Box>
                <Icon icon={faBook}></Icon>
                <BoxTitle>Emotion Tracking</BoxTitle>
                <BoxDesc>
                    EmoTrackR allows users to manually log their emotions at specific times or events 
                    throughout the day. By encouraging self-reflection and awareness, this feature enables 
                    users to gain a deeper understanding of their emotional experiences and develop healthier 
                    coping strategies
                </BoxDesc>
            </Box>

            <Box>
                <Icon icon={faLightbulb}></Icon>
                <BoxTitle>Intuitive User Interface</BoxTitle>
                <BoxDesc>
                    EmoTrackR boasts an easy-to-use and intuitive user interface (UI) designed to enhance user 
                    experience. With clear navigation, user-friendly controls, and intuitive design elements, 
                    EmoTrackR ensures that users can effortlessly navigate the platform and access its 
                    features, promoting a seamless and enjoyable interaction.
                </BoxDesc>
            </Box>

            <Box>
                <Icon icon={faShieldAlt}></Icon>
                <BoxTitle>Secure Emotional Diary</BoxTitle>
                <BoxDesc>
                    EmoTrackR provides users with a private and confidential space to journal their thoughts, 
                    feelings, and experiences. With advanced encryption and security measures in place, users 
                    can trust EmoTrackR to protect their sensitive information and maintain confidentiality
                </BoxDesc>
            </Box>

            <Box>
                <Icon icon={faLock}></Icon>
                <BoxTitle>Advanced Privacy Protection</BoxTitle>
                <BoxDesc>
                    EmoTrackR prioritizes user privacy and security by offering customizable privacy settings 
                    and consent management features. Through robust security protocols, EmoTrackR ensures that 
                    users' data remains protected and secure at all times
                </BoxDesc>
            </Box>
        </BoxContainer>
    </HomeSection>
  )
}

export default Features