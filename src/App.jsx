
import './App.css'
import Resorts from "./Components/Output"
function App() {


  return (
    <>
      <h1>Resorts lite</h1>
      <hr></hr>
      <div id="mainBody">
      
      <Resorts image="src\assets\images\1.jpg" name="Indonesia"/>  
      <Resorts image="src\assets\images\2.jpg" name="Syechelles"/>
      <Resorts image="src\assets\images\3.jpg" name="Us Virgin Islands"/>
      <Resorts image="src\assets\images\4.jpg" name="Bohomas"/>
      <Resorts image="src\assets\images\5.jpg" name="Mauritius"/>
      <Resorts image="src\assets\images\6.jpg" name="Bermuda"/>
      </div>
    </>
  )
}

export default App
