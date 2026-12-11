import React, { useEffect, useState } from 'react'
import styled from 'styled-components'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEdit } from '@fortawesome/free-solid-svg-icons';

const NoteSection = styled.section`
    padding-top: 3em;
`

const Image = styled.img`
    display: block; 
    width: 20vw; 
    margin: 0 auto;
`;

const Name = styled.div`
    margin-top: 1em;
    font-size: 3em;
    font-weight: bold;
    text-align: center;
`;

const EditIconName = styled.button`
    background: none;
    border: none;
    cursor: pointer;
    font-size: 1.25em;
    display: inline-block;
    margin-left: 10px;
    font-size: .6em;
    color: #666; // Grey color for the icon

    &:hover {
        color: #333; // Darker grey on hover
    }
`

const EditIconNote = styled(EditIconName)`
    align-item: center;
    width: 100vw;
    font-size: 2em;

`;

const Input = styled.input`
    font-size: 1.5em;
    margin-top: 1em;
`

const Date = styled.p`
    font-size: 1.8em;
    text-align: center;
    padding: 1em;
`

const Emotion = styled.p`
    font-size: 1.8em;
    text-align: center;
    padding: 1em;
`

const NotePad = styled.p`
    padding: 1em;
    font-size: 1.8em;
    text-align: center;
`;


function Note({image, index, handleNameChange}) {
    const [editNameMode, setEditNameMode] = useState(false);
    const [editNoteMode, setEditNoteMode] = useState(false);
    const [name, setName] = useState(image.image);
    const [note, setNote] = useState(image.note || '');
    const [savedImages, setSavedImages] = useState([]);

    useEffect(() => {
        const savedImagesData = JSON.parse(localStorage.getItem('savedImages')) || [];
        setSavedImages(savedImagesData);
    }, []);

    useEffect(() => {
        setName(image.image)
        setNote(image.note || '')
    }, [image]);

    const handleInputChange = (e) => {
        setName(e.target.value);
    };

    const handleNoteChange = (e) => {
        setNote(e.target.value);
    };

    const handleNameSave = () => {
        setEditNameMode(false);
        handleNameChange(index, name);
    };

    const handleNoteSave = () => {
        setEditNoteMode(false);
        const updatedImages = [...savedImages];
        updatedImages[index].note = note;
        setSavedImages(updatedImages);
        localStorage.setItem('savedImages', JSON.stringify(updatedImages));
    };

  return (
    <NoteSection>
        <Image src={image.imageUrl} alt="selected file" />
        {editNameMode ? (
                <Input 
                    type="text" 
                    value={name} 
                    onChange={handleInputChange} 
                    onBlur={handleNameSave}
                    autoFocus 
                />
            ) : (
                <Name>
                    {name}
                    <EditIconName onClick={() => setEditNameMode(true)}>
                        <FontAwesomeIcon icon={faEdit} />
                    </EditIconName>
                </Name>
            )
        }
        <Emotion>{image.prediction}</Emotion>
        <Date>{image.date}</Date>

        {editNoteMode ? (
                <Input
                    type="text"
                    value={note}
                    onChange={handleNoteChange}
                    onBlur={handleNoteSave}
                    autoFocus
                />
            ) : (
                <div>
                    {note ? (
                        <>
                            <NotePad>{note}</NotePad>
                            <EditIconNote onClick={() => setEditNoteMode(true)}>
                                <FontAwesomeIcon icon={faEdit} />
                            </EditIconNote>
                        </>
                    ) : (
                        <>
                            <NotePad>Write a new note</NotePad>
                            <EditIconNote onClick={() => setEditNoteMode(true)}>
                                <FontAwesomeIcon icon={faEdit} />
                            </EditIconNote>
                        </>
                    )}
                </div>
            )}
    </NoteSection>
  )
}

export default Note