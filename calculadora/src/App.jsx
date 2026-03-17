import { useState } from 'react'
import './App.css'
import logoCombustivel from './assets/Bomba_combustivel_2.png'
function App() {
  const [alcool, setAlcool] = useState(0)
  const [gasolina, setGasolina] = useState(0)
  const [resultado, setResultado] = useState("")
  const [loading, setLoading] = useState(false) 
  
  
  function Calcular(){
    const valor = alcool / gasolina
    if(alcool <= 0 || gasolina <= 0){
      setResultado("Digite um valor Válido")
      return
    }

    setLoading(true)
    setResultado("")
   setTimeout( () => {
        if(valor <= 0.7){
          setResultado("Abasteça com alcool!!!")
        }else{
          setResultado("Abasteça com gasolina")
        }
        setLoading(false)

      }, 1500)
  }


  return (
    <>
      <div className='Container'>
        <img src={logoCombustivel} alt="Bomba de combustivel" />
        <h1>Qual a Melhor opção</h1>
        <span>
            Alcool preço por litro
        </span>
        <input 
          type="number" 
          value={alcool} 
          onChange={(event) => setAlcool(event.target.value)}/>
        <span>
            Gasolina preço por litro
        </span>
        <input 
          type="number" 
          value={gasolina} 
          onChange={(event) => setGasolina(event.target.value)}/>   
        <button onClick={Calcular}> Calcular </button>
        
        {loading && (
          <div className="loading-container">
            <span>Carregando... ⏳</span>
          </div>
        )}

        {!loading && resultado && (
          <div className="result-container">
            <h3>{resultado}</h3>
          </div>
        )}
      </div>
    </>
  )
}

export default App
