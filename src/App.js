import React,{useState} from 'react';
import axios from 'axios';

import './App.css';

import EmojiPicker from 'emoji-picker-react';

function App() {
  //state to store emoji info
  const [chosenEmoji, setChosenEmoji] = useState(null);
  const [emojiNickName,setEmojiNikeName] = useState(null);
  const [funText,setFunText] = useState(null);
  const [error,setError] = useState(null);

  const onEmojiClick = (event, emojiObject) => {
    let temArrInfo = emojiNickName ? [...emojiNickName] : []
    temArrInfo.push(event.names[0])
  
    setEmojiNikeName(temArrInfo)

    let tempArr = chosenEmoji ? [...chosenEmoji] : []
    tempArr.push(event?.emoji)
   
    setChosenEmoji(tempArr)
  
  }

  const clearImojis = () => {
    setChosenEmoji(null);
    setEmojiNikeName(null);
    setFunText(null);
  }

  const translateText = async () => {
    //api call to backend to get the translated text
  axios.post('http://localhost:4000/emojigenerator', {
        emojis: chosenEmoji,
        text: emojiNickName
      })
      .then(function (response) {
        setFunText(response.data);
      
      })
      .catch(function (error) {
        setError("Something went wrong! Please try again later.");
    })

  }

  return (
    <div className="App">
        <div>
            <h1>Emoji Story Generator</h1>
            {chosenEmoji ? <h2>Your Story : {chosenEmoji}</h2> : <h2>Select an emoji</h2>}
        </div>
        <div>
            {error && <h3 className="error">{error}</h3>}
        </div>
        <div>
            {funText && <h3>{funText?.funText}</h3>}
        </div>
          <div className="button-styles">
            {chosenEmoji && <button onClick={translateText}>Translate Emojis Into Funny Text</button>}<br/>
              {chosenEmoji && <button onClick={() => {clearImojis()}}>Clear Emojis</button>}
          </div>
       <div className="emoji-picker-container">
        <EmojiPicker onEmojiClick={onEmojiClick}/>
       </div>
      
    </div>
  );
}

export default App;
