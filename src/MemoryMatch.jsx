import React, { useEffect, useState } from 'react'
import './memory-match.css'


const MemoryMatch = () => {
    
  const initalFruits = [
  {id: 1, fruit: "🍎"},
  {id: 2, fruit: "🍎"},
  {id: 3, fruit: "🍌"},
  {id: 4, fruit: "🍌"},
  {id: 5, fruit: "🍇"},
  {id: 6, fruit: "🍇"},
  {id: 7, fruit: "🍓"},
  {id: 8, fruit: "🍓"},
  {id: 9, fruit: "🍊"},
  {id: 10, fruit: "🍊"},
  {id: 11, fruit: "🍉"},
  {id: 12, fruit: "🍉"},
];

  

  const [fruits, setFruits] = useState(shuffleArray(initalFruits));
  const [flippedFruits, setFlippedFruits] = useState([]);
  const [matchedFruits, setMatchedFruits] = useState([]);
  const [time, setTime] = useState(0);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!started || finished) return;
    const interval = setInterval(() => {
      setTime(t => t + 0.1);
    }, 100);
    return () => clearInterval(interval);
  }, [started, finished])

  useEffect(() => {
  if (matchedFruits.length === fruits.length) {
    setFinished(true);
  }
}, [matchedFruits, fruits.length]);
  
  function flipFruit(id){
    if(!started){
      setStarted(true);
    }
    if(flippedFruits.includes(id) || matchedFruits.includes(id)){return};
    if(flippedFruits.length !== 2){
      const newFlipped = [...flippedFruits, id];
      setFlippedFruits(newFlipped);
      if(newFlipped.length === 2){
        const firstFruit = fruits.find(fruit => fruit.id === newFlipped[0]);
        const secondFruit = fruits.find(fruit => fruit.id === newFlipped[1]);

        if(firstFruit.fruit === secondFruit.fruit){
          setMatchedFruits(m => [...m, ...newFlipped]);
          setFlippedFruits(f => []);
        }
        else{
          setTimeout(() => {
          setFlippedFruits(f => []);
          }, 1000)
        }
      }
    }
  }

  function shuffleArray(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
      const randomIndex = Math.floor(Math.random() * (i + 1));

      [shuffled[i], shuffled[randomIndex]] =
        [shuffled[randomIndex], shuffled[i]];
    }

    return shuffled;
  }

  function handleReset(){
    setFruits(shuffleArray(initalFruits));
    setFlippedFruits([]);
    setMatchedFruits([]);
    setStarted(false);
    setFinished(false);
    setTime(0);
  }

  return (
    <div className='page'>
      <p stu>Time: {time.toFixed(1)}</p>
    <div className='card-container'>
        <div className='cards'>
        <ul>
           {fruits.map(fruit => 
            <li key={fruit.id} style={{backgroundColor: matchedFruits.includes(fruit.id) ? "#00C853" : undefined}} onClick={() => flipFruit(fruit.id)}>{
              (flippedFruits.includes(fruit.id) || matchedFruits.includes(fruit.id)) ? fruit.fruit : "❓"}</li>
          )}
        </ul>
        </div>
    </div>
          <button onClick={handleReset}>Reset</button>
    </div>
  )
}

export default MemoryMatch