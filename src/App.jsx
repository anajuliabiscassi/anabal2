import { useState } from 'react'
import './App.css'
import logo from './assets/logo.png'

export default function App() { 

  const EXERCICIOS = [
    { nome: "Corrida", emoji: "🏃‍♂️", unidade: "min", meta: 30 },
    { nome: "Musculação", emoji: "💪", unidade: "reps", meta: 50 },
    { nome: "Yoga", emoji: "🧘‍♀️", unidade: "min", meta: 20 },
    { nome: "Abdominais", emoji: "🏋️", unidade: "reps", meta: 100 },
  ];

  const [nome, setNome] = useState(""); //texto
  const [progresso, setProgresso] = useState({
    "Corrida": 30,
    "Musculação": 45,
    "Yoga": 20,
    "Abdominais": 80 }); //objeto
  const [exercicio, setExercicio] = useState(EXERCICIOS[0]);
  const progressoAtual = progresso[exercicio.nome];
  const metaAtingida = progressoAtual >= exercicio.meta;

 
  return (
    <>
      <main>
        <section>

          <img src={logo} alt="Logo Smart Fit" className="logo" />

          <div className="thumb">
            {exercicio.emoji}
          </div>

          <input
            type="text"
            className='nome'
            placeholder='Nome do Membro'
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />

          <div className="status">
            <p>{exercicio.nome}</p>
            <p>Progresso: {progressoAtual}/{exercicio.meta} {exercicio.unidade}</p>
            <span>{metaAtingida ? "META ATINGIDA" : "META NÃO ATINGIDA"}</span>
            <span>{metaAtingida ? "ACIMA DA META" : "ABAIXO DA META"}</span>
          </div>

          <div className="classes">
            <button onClick={() => setExercicio(EXERCICIOS[0])}>🏃‍♂️ Corrida</button>
            <button onClick={() => setExercicio(EXERCICIOS[1])}>💪 Musculação</button>
            <button onClick={() => setExercicio(EXERCICIOS[2])}>🧘‍♀️ Yoga</button>
            <button onClick={() => setExercicio(EXERCICIOS[3])}>🏋️ Abdominais</button>
          </div>

        </section>
      </main>
    </>
  )
}