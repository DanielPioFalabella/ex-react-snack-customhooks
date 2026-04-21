import useSwitch from "./components/UseSwitch"
import useDate from "./components/UseDate"
import useCustomPointer from "./components/UseCustomPointer";

const App = () => {
  const {isOn, toggle} = useSwitch();
  const currentDate = useDate();
  const constumerPointer = useCustomPointer("$")

  return(
    <>
      <div>
        <h1>Il valore è: {isOn ? "ON" : "OFF"}</h1>
        <button onClick={toggle}>Cambia Stato</button>
      </div>

      <div>
        <p>Data e ora attuali:</p>
        <p>{currentDate.toLocaleString()}</p>
      </div>

      <div>
        {constumerPointer}
      </div>
    </>
  )
}

export default App