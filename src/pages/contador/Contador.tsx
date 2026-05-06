import { useState } from "react"

function Contador() {

  const[contador, setContador] = useState<number>(0);

  /*function incrementar() {
    setContador(contador + 1);
  }*/

  return (
    <div>
      <p>Valor inicial {contador}</p>
      <button onClick={() => setContador(contador + 1)}>Adiconar 1</button>
    </div>
  )
}

export default Contador