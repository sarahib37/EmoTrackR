import React, { useRef } from 'react'
import styled from 'styled-components'
import blackBg from '../assets/background.jpeg'
// import slider1 from '../assets/slider1.jpeg'
// import slider2 from '../assets/slider2.jpeg'
// import slider4 from '../assets/slider4.jpeg'
// import slider5 from '../assets/slider5.jpeg'
// import slider6 from '../assets/slider6.jpeg'
// import slider7 from '../assets/slider7.jpeg'
// import slider8 from '../assets/slider8.jpeg'
// import slider9 from '../assets/slider9.jpeg'
// import slider10 from '../assets/slider10.jpeg'
// import { Swiper, SwiperSlide } from 'swiper/react';
// import 'swiper/css'; // core Swiper
// import 'swiper/css/navigation'; // Navigation styles
// import 'swiper/css/pagination'; // Pagination styles
// import 'swiper/css/scrollbar'; // Scrollbar styles
import { useDispatch } from 'react-redux'
import { setActiveNav } from '../store/navigation/actions'

const HomeSection = styled.section`
    padding: 9rem 5vw;
    background: url(${blackBg}) no-repeat;
    background-size: cover;
    background-position: center;
    min-height: 100vh;
    text-align: center;
    display: flex;
    flex-direction: column;
    justify-content: space-around;
    gap: 3em;  
`

const Content = styled.div`
    padding-top: 5rem;
    width: 100%;
    max-width: 70rem;
    margin: 0 auto;
`

const ContentTitle = styled.h3`
    font-size: 4rem;
    color: #fff;
    line-height: 1.5;
    text-shadow: 2px 2px black;
`

const ContentSubtitle = styled.span`
    font-size: 3.5rem;
`

const ContentDesc = styled.p`
    font-size: 1.7rem;
    color: #eee;
    padding: 1rem 0;
    line-height: 1.3;
`

const ContentBtn = styled.a`
    display: block;
    max-width: 25vw;
    margin: 0 auto;
    padding: .7rem 3rem;
    margin-top: 1rem;
    border-radius: 5rem;
    background: var(--gradient);
    color: #fff;
    cursor: pointer;
    font-size: 1.7rem;
    font-style: inherit;
    align-self: auto;

    &:hover{
        transform: scale(1.1);
    }
`

// const SwiperImage = styled.img`
//     width: 100%;
//     height: 250px;
//     object-fit: cover;
// `

// const SwiperDiv = styled(Swiper)`
//     margin-top: 1.5rem;
// `

function Home({onSelect}) {
    // const sliderImages = [slider1, slider2, slider4, slider5, slider6, slider7, slider8, slider9, slider10];
    const startRef = useRef(null);
    const dispatch = useDispatch();

    function handleCheckMood(nav){
        dispatch(setActiveNav(nav));
        if (startRef.current) {
            document.getElementById('start').scrollIntoView({ behavior: 'smooth' });
          }
    };
  return (
    <HomeSection>
        <Content>
            <ContentTitle>
                Welcome to EmoTrackR <br/>
                <ContentSubtitle>your personal emotion tracking platform</ContentSubtitle>
            </ContentTitle>

            <ContentDesc>EmoTrackR helps you understand your emotions better by analyzing whether you're 
                feeling happy or sad. With just a click, you can upload an image, and EmoTrackR will provide 
                insights into your current emotional state.
            </ContentDesc>

            {/* <ContentBtn href=''>Get Started</ContentBtn> */}

            
{/* 
            <SwiperDiv
                spaceBetween={30}
                slidesPerView={1}
                centeredSlides={true}
                breakpoints={{
                    768: {
                        slidesPerView: 3,
                    },
                    576: {
                        slidesPerView: 2,
                    },
                }}
            >
                {sliderImages.map((slider, index) => (
                    <SwiperSlide key={index}>
                        <SwiperImage src={slider} alt={`slider${index + 1}`}/>
                    </SwiperSlide>
                ))}
                
            </SwiperDiv>        */}
        </Content>

        <ContentBtn onClick={() => handleCheckMood('start')}>Check Mood</ContentBtn>
    </HomeSection>
  )
}

export default Home