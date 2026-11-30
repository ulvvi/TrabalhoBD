import { useState, useEffect, use } from 'react';
import Button from './components/Button';
import QueryButton from './components/QueryButton';
import { QueryCard } from './components/QueryCard';
import Echart from "./components/echarts/echarts"
import {query} from "./api/service.tsx"
import { Table } from './components/Table/Table';
import "./App.css"

interface QueryItem {
  id: number;
  title: string;
  subtitle: string;
}

const Queries: QueryItem[] = [
  { id: 1, title: '1. Sem seguro assinado', subtitle: '2 colunas de retorno' },
  { id: 2, title: '2. Viagens para a Suíça', subtitle: '1 coluna de retorno' },
  { id: 3, title: '3. Trajetos e ordem de voos', subtitle: '6 colunas de retorno' },
  { id: 4, title: '4. Negócios com empresas/CPF', subtitle: '3 colunas de retorno' },
  { id: 5, title: '5. Senadores por partido', subtitle: '2 colunas de retorno' },
  { id: 6, title: '6. Gasto total por senador', subtitle: '3 colunas de retorno' },
  { id: 7, title: '7. Gastos acima da média', subtitle: '3 colunas de retorno' },
  { id: 8, title: '8. Gasto por partido', subtitle: '2 colunas de retorno' },
  { id: 9, title: '9. Gasto por UF', subtitle: '2 colunas de retorno' },
];



function App() {
  const [selectedQueryId, setSelectedQueryId] = useState<number>(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [isReversed, setIsReversed] = useState(false);
  const [data, setData] = useState<any>();

      useEffect(() => {
        const fetchData = async (queryId: number) => {
            const result = await query(queryId);
            setData(result);
            result.forEach((element:any) => {
                console.log(element[Object.keys(element)[1]])
            });
        };

        fetchData(selectedQueryId);
    }, [selectedQueryId]);

  return (
    <div
      className={"min-h-screen bg-white"}
    >
      <header className="flex flex-wrap items-center justify-between gap-4 px-6 py-3 border-b-2 border-[#0a2540] bg-white">
        <div>
          <strong className="text-slate-900 text-base">
            Observatório do Senado
          </strong>
          <p className="text-xs text-slate-600">
            Consultas SQL • Apresentação dos Dados Coletados
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-6">
        <div className="flex items-end justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-[#0a2540]">
              Consultas sobre os dados do Senado
            </h1>
            <p className="text-sm text-slate-600">
              Clique em uma das 9 consultas abaixo para exibir os resultados exatos na tela.
            </p>
          </div>

          <span className="px-3 py-1 rounded-md bg-[#0a2540] text-white text-xs font-semibold">
            Consulta {selectedQueryId} de {Queries.length}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {Queries.map((query) => (
            <QueryButton
              key={query.id}
              title={query.title}
              subtitle={query.subtitle}
              isSelected={selectedQueryId === query.id}
              onClick={() => {setSelectedQueryId(query.id);}}
            />
          ))}
        </div>
        <QueryCard
          badge="2ª CONSULTA"
          title="Senadores que viajaram para a Suíça"
          description="Busca os senadores com registro de viagem para a Suíça. Retorno: apenas o nome do senador."
          totalResults={4}
          criterionLabel="DESTINO FILTRADO"
          criterionValue="Suíça (CH)"
          searchTerm="teste"
          onSearchChange={setSearchTerm}
          onInvertOrder={() => setIsReversed((prev) => !prev)}
          onClearSearch={() => setSearchTerm('')}
        />
        {
          selectedQueryId>=5?(
            <div className="ContainerChart" >
              <div className='queryMetadata'>
                <p>{Queries[selectedQueryId-1].title}</p>
              </div>
              <Echart dataName={data.map((entry:any)=>entry[Object.keys(entry)[0]])} dataValue={data.map((entry:any)=>Math.floor(entry[Object.keys(entry)[1]]))} dataType={selectedQueryId!=5?"money":"people"}  />
            </div>
        ):(<div></div>)
        }


        <Table infoHeader={data===undefined?undefined:Object.keys(data[0])}dataValue={data}/>

      </main>
    </div>
  );
}

export default App;