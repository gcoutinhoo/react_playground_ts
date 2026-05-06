import { useEffect, useState } from "react";

function Tarefa() {

  const[completo, setCompleto] = useState<boolean>(false);
  const[tarefa, setTarefa] = useState<string>('');

  useEffect(() => {
    if (completo) {
      setTarefa('Tarefa Completa');
    } else {
      setTarefa('Tarefa Incompleta');
    }
  }, [completo])

  return (
    <div style={{marginTop: '100px'}}>
      <h2>Componente Tarefa</h2>
      <h3>{tarefa}</h3>
      <p>Conclua a Tarefa</p>
      <button onClick={() => setCompleto(!completo)}>Concluir</button>
    </div>
  )
}

export default Tarefa