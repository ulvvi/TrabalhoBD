import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Echart from "./echarts/echarts.tsx"

//const dataName = ["A","B","C"];
//const dataValue = [100,200,300];
//const dataType = money;


createRoot(document.getElementById('root')!).render(

  <StrictMode>
    <Echart dataName={["A","B","C"]} dataValue={[100,200,300]} dataType={"money"}  />
  </StrictMode>,
)
