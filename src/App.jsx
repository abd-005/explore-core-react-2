import './App.css'
import Counter from './Counter';
function App() {

  
    // function btn1 () {
    //   alert('button 1 clicked');
    // }
    // const btn2 =function () {
    //   alert('button 2 clicked');
    // }

    // const btn3 = () => {
    //   alert('button 3 clicked');
    // }
    // const btn5 = (num) => {
    //   alert(`button ${num} clicked`);
    // }
  
    // __________________________________


  return (
    <>

      <h1>React Core Concept<sup style={{fontWeight: 400, fontSize: 14}}>(Part 2)</sup></h1>

      {/* <button onClick={btn1}>Button 1</button>
      <button onClick={btn2}>Button 2</button>
      <button onClick={btn3}>Button 3</button>
      <button onClick={()=>{alert('button 4 clicked')}}>Button 4</button>
      <button onClick={()=>{btn5("5")}}>Button 5</button> */}
      
      {/* ---------------------------- */}

      <Counter></Counter>
      
    </>
  )
}

export default App
