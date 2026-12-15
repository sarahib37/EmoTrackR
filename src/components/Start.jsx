import React, { useState } from 'react'
import styled from 'styled-components'
import blackBg from '../assets/background3.jpeg'
import startImg from '../assets/collage.jpeg'
import axios from 'axios';

const StartSection = styled.section`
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

const SectionDesc = styled.div`
  display: flex;
  margin-top: 3rem;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;
  gap: 3rem;

  @media (max-width: 768px){
    gap: 3rem;
  }
`

const ImageCtn = styled.div`
  flex: 1 1 40rem;
`

const Image = styled.img`
  width: 80%;
`

const ContentCtn = styled.div`
  flex: 1 1 40rem;

  @media(max-width: 768px){
    text-align: center;
  }
`

const ContentTitle = styled.h3`
  font-size: 3.5rem;
  padding: 1rem;
  color: #fff;
  text-shadow: 2px 2px black;
`

const ContentDesc = styled.p`
  color: #fff;
  font-size: 2rem;
  padding: 1rem 0;
  line-height: 1.5;
  text-shadow: .3px .3px #666;
`

const Buttons = styled.div`
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding: 1rem;
    margin: 0 auto;
    gap: 3rem;
    &:hover{
      opacity: .7;
    }
    &:last-child{
      margin-left: 2rem;
    }
`

const Input = styled.input`
    display: none;
`;

const StyledLabel = styled.label`
    padding: 12px 24px;
    background-color: var(--black);
    font-style: inherit;
    font-size: 1.5rem;
    color: #fff;
    cursor: pointer;
    border-radius: 4px;
    transition: background-color 0.3s ease;

    &:hover {
        background-color: #fff;
        color: var(--black)
    }
`;

const Button = styled.button`
    padding: 12px 24px;
    background-color: var(--black);
    color: #fff;
    cursor: pointer;
    border: none;
    font-style: inherit;
    border-radius: 4px;
    transition: background-color 0.3s ease;

    &:disabled {
        background-color: #ccc;
        cursor: not-allowed;
    }

    &:hover:disabled {
        background-color: #ccc;
    }
`;

const TextDesc = styled.p`
  margin-top: 1rem;
  color: #fff;
  font-size: 1.5rem;
`


function Start(){
  const [selectedFile, setSelectedFile] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
      setPrediction(null)
      setSelectedFile(e.target.files[0]);
  };

  const handleImageUpload = async () => {
    
    if (!selectedFile) {
      setError('Please select an image.');
      return;
    }

    const reader = new FileReader();
    reader.onload = async (e) => {
      const imageUrl = e.target.result; 

      const formData = new FormData();
      formData.append('image', selectedFile);

      setLoading(true);
      try {
        const response = await axios.post('https://emo-track-r-backend.vercel.app/predict', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        const emoPrediction = response.data.predicted_class

        const currentDate = new Date().toLocaleDateString();

        const imagePrediction = {
          image: selectedFile.name,
          imageUrl: imageUrl,
          prediction: emoPrediction,
          note: null,
          date: currentDate
        };

        const savedImages = JSON.parse(localStorage.getItem('savedImages')) || [];
        savedImages.push(imagePrediction);

        localStorage.setItem('savedImages', JSON.stringify(savedImages));

        setPrediction(emoPrediction);

      } catch (error) {
        setError('An error occurred. Please try again later.');
      }
      setLoading(false)
    }
    reader.readAsDataURL(selectedFile);
  };

  return (
    <StartSection id="start">
        <Heading>Start Emotion Recognition</Heading>
        <SectionDesc>
          <ImageCtn>
            <a href='https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.etsy.com%2Flisting%2F1172650576%2Fhow-i-feel-emotion-board&psig=AOvVaw07rma1s9HktQC9NyV-j_kv&ust=1715682869622000&source=images&cd=vfe&opi=89978449&ved=0CBIQjRxqFwoTCMDTt_K2ioYDFQAAAAAdAAAAABAE'>
              <Image src={startImg} alt='collage of people' />
            </a>
          </ImageCtn>
          
          <ContentCtn>
            <ContentTitle>Welcome to EmoTrackR! </ContentTitle>
            <ContentDesc>
              You can upload an image to analyze its emotional expression. Our advanced algorithm will process 
              the image and provide insights into the detected emotions. This tool can be helpful for 
              self-reflection, understanding emotional cues in photos, or simply exploring the capabilities of 
              emotion recognition technology.
            </ContentDesc>
            <Buttons>
              <StyledLabel htmlFor="upload-button">Choose Image</StyledLabel>
              <Input type="file" accept="image/*" id="upload-button" onChange={handleFileChange}/>
              <Button disabled={!selectedFile ? true : false} onClick={handleImageUpload}>Upload</Button>
            </Buttons>
            {selectedFile ? <Image src={URL.createObjectURL(selectedFile)} alt="selected file" /> : null}
            {selectedFile ? <TextDesc>{selectedFile.name}</TextDesc> : undefined}
            {loading && <TextDesc>Loading...</TextDesc>}
            {error && <TextDesc style={{ color: 'red' }}>{error}</TextDesc>}
            {prediction && (prediction === 'happy' ? <TextDesc style={{ color: 'green' }}>Predicted Emotion: Happy</TextDesc> : <TextDesc style={{ color: 'red' }}>Predicted Emotion: Sad</TextDesc>)}

          </ContentCtn>
          
        </SectionDesc>
     
        
        
    </StartSection>
  )
}

export default Start