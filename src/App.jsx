import MiBoton from "./components/ui/MiBoton";

function App() {
  return (
    <div className="bg-blue-600">
      <h1>Hola Mundo desde React</h1>
      <MiBoton variant= "error" size="xl"></MiBoton>
      <MiBoton variant= "warning" size="l"></MiBoton>
      <MiBoton variant= "success" size="m"></MiBoton>
      <MiBoton variant= "secondary" size="s"></MiBoton>
      <MiBoton variant= "primary" size="xs"></MiBoton>
    
    </div>
  )
}

export default App
