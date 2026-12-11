import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import blackBg from  '../assets/background5.jpeg'
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';
import Note from './Note';

const DashboardSection = styled.section`
    padding: 3rem 1rem;
    background: url(${blackBg}) no-repeat;
    background-size: cover;
    background-positioin: center;
    min-height: 100vh;
    width: 100vw;
    color: #fff;
    text-shadow: 2px 2px black;
`;

const DashboardContent = styled.div`
    padding: 4.5rem 1rem;
    width: 100%;
    max-width: 70rem;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
`;

const Greeting = styled.h2`
    font-size: 5rem;
    font-shadow: 2px 2px black;
    font-weight: bold;
    margin-bottom: 2rem;
    text-align: center;
`;

const Progress = styled.div`
    width: 100%;
    display: flex;
    justify-content: space-around;
    align-items: center;
    flex-wrap: wrap;
    margin-bottom: 3rem;
`;

const ProgressCtn = styled(CircularProgressbar)`
    width: 25rem;
    padding: 2rem;
`;

const ProgressStatement = styled.div`
    width: 100%;
    text-align: center;
    font-size: 2rem;
    display: flex;
    flex-direction: column;
    gap: .1em;
`;

const History = styled.div`
    width: 100%;
    display: flex;
    flex-direction: column;
    gap: 2rem;
    align-items: center;
    font-size: 2rem;

    @media(max-width: 768px){
        font-size: 1.5rem;
      }
`;

const Table = styled.table`
    width: 100%;
    border-collapse: collapse;

    th, td {
        padding: 1rem;
        text-align: left;
        border-bottom: 1px solid #fff;
    }

    th {
        background-color: #333;
        color: #fff;
        font-weight: bold;
    }

    td {
        background-color: #555;
        color: #fff;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis; 
    }

    tr:nth-child(even) td {
        background-color: #444;
    }
`

const TableButton = styled.button`
    background: transparent;
    border: none;
    color: var(--red);
    cursor: pointer;
    font-size: 2rem;
    text-shadow: 1px 1px black;
`

const ActionColumn = styled.td`
    display: flex;
    gap: 2em;
`

function Dashboard() {
    const [savedImages, setSavedImages] = useState([]);
    const [note, setNote] = useState(false)
    const [noteIndex, setNoteIndex] = useState(null)

    useEffect(() => {
        const savedImagesData = JSON.parse(localStorage.getItem('savedImages')) || [];
        setSavedImages(savedImagesData);
    }, []);

    const happyCount = savedImages.filter((image) => image.prediction === 'happy').length;
    const sadCount = savedImages.filter((image) => image.prediction === 'sad').length;
    const totalImages = savedImages.length;
    const percentage = totalImages === 0 ? 0 : ((happyCount / totalImages) * 100).toFixed(2);

    function viewImage(index){
        setNote(true)
        setNoteIndex(index)
    }

    function deleteEntry(index) {
        const updatedImages = [...savedImages];
        updatedImages.splice(index, 1);
        setSavedImages(updatedImages);
        localStorage.setItem('savedImages', JSON.stringify(updatedImages));
    }

    function handleNameChange(index, newName) {
        const updatedImages = [...savedImages];
        updatedImages[index].image = newName;
        setSavedImages(updatedImages);
        localStorage.setItem('savedImages', JSON.stringify(updatedImages));
    }


  return (
    <DashboardSection>
        <DashboardContent>
            <Greeting>Goodday, human</Greeting>

                <Progress>
                    <ProgressCtn
                        value={percentage}
                        text={`${percentage}%`}
                        styles={buildStyles({
                        textColor: '#fff',
                        pathColor: 'green',
                        trailColor: 'red',
                        })}
                    />

                    <ProgressStatement>
                        <h3>{happyCount} happy pictures</h3><br/>
                        <h3>{sadCount} sad pictures</h3>
                    </ProgressStatement>
                </Progress>

                <History>
                    <h3>History</h3>
                    <Table>
                        <thead>
                            <tr>
                                <th>S/N</th>
                                <th>NAME</th>
                                <th>RESULT</th>
                                <th>DATE</th>
                                <th>ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody>
                            {savedImages.map((image, index) => (
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{image.image}</td>
                                <td>{image.prediction}</td>
                                <td>{image.date}</td>
                                <ActionColumn>
                                    <TableButton onClick={(e) => {
                                        e.stopPropagation()
                                        viewImage(index)
                                    }}>View</TableButton>

                                    <TableButton onClick={(e) => {
                                        e.stopPropagation()
                                        deleteEntry(index)
                                    }}>Delete</TableButton>
                                </ActionColumn>
                            </tr>
                            ))}
                        </tbody>
                    </Table>
                </History>

                {note && <Note image={savedImages[noteIndex]} index={noteIndex} handleNameChange={handleNameChange}/>}
                
        </DashboardContent>
        
    </DashboardSection>
  )
}

export default Dashboard