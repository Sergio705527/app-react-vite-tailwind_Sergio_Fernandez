import Boton from "./components/ui/Boton";
import Alerta from "./components/ui/Alerta";
import { useRef, useState } from "react";

function App() {
  const [mostrarAlerta, setMostrarAlerta] = useState(false);
  const [contadorAlerta, setContadorAlerta] = useState(0);
  const temporizadorAlerta = useRef(null);

  const lanzarAlerta = () => {
    if (temporizadorAlerta.current) {
      clearTimeout(temporizadorAlerta.current);
    }

    setMostrarAlerta(true);
    setContadorAlerta((contador) => contador + 1);
    temporizadorAlerta.current = setTimeout(() => {
      setMostrarAlerta(false);
    }, 3000);
  };


  return (
    <div className="bg-blue-600">
      <h1>Hola Mundo desde React</h1>
      <Boton onClick={lanzarAlerta} variant="success" size="xl">Descargar archivo</Boton>

      {mostrarAlerta && (
        <Alerta
          key={contadorAlerta}
          variant="success"
          titulo="Descarga completada."
          icon="success"
          onClose={() => setMostrarAlerta(false)}
        />
      )}

      <Boton onClick={() => alert("El PDF está limpio.")} variant= "warning" size="l">Limpiar PDF</Boton>
      <Boton onClick={() => alert("El archivo ha sido eliminado.")} variant= "error" size="m">Eliminar archivo</Boton>

      <div className="mt-4 space-y-2">
        <Alerta variant="primary" size="m">Bienvenido al sistema.</Alerta>
        <Alerta variant="success" size="m" onClose={() => console.log("Alerta cerrada")}>
          Cambio creado correctamente.
        </Alerta>
        <Alerta variant="warning" size="m">Contraseña con posibilidad a ser comprometida.</Alerta>
        <Alerta variant="error" size="m">Error al crear el cambio.</Alerta>
      </div>
    </div>
  )
}

export default App
