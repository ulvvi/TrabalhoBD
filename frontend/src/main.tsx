import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Echart from "./echarts/echarts.tsx"
import "./temp.css"

createRoot(document.getElementById('root')!).render(

  <StrictMode>
    <div className="ContainerChart">
      <div className='queryMetadata'>
        <p>Title</p>
        <p>Tamanho do retorno</p>
      </div>
      <Echart dataName={["A","B","C"]} dataValue={[100,200,300]} dataType={"money"}  />
    </div>
  </StrictMode>,
)
