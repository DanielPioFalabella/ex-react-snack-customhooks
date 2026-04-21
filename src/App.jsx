import useSwitch from "./components/UseSwitch"

const App = () => {
  const {isOn, toggle} = useSwitch()

  return(
    <div>
      <h1>Il valore è: {isOn ? "ON" : "OFF"}</h1>
      <button onClick={toggle}>Cambia Stato</button>
    </div>
  )
}

export default App