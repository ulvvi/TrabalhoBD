import { useEffect, useMemo, useState } from 'react';
import Button from './components/Button';
import QueryButton from './components/QueryButton';
import { QueryCard } from './components/QueryCard';
import Echart from './components/echarts/echarts';
import { query } from './api/service.tsx';
import { Table } from './components/Table/Table';
import './App.css';

type QueryRow = Record<string, string | number | null>;

interface QueryItem {
  id: number;
  title: string;
  subtitle: string;
  badge: string;
  detailsTitle: string;
  description: string;
  criterionLabel: string;
  defaultCriterionValue: string;
}

const formatBRL = (value: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);

const Queries: QueryItem[] = [
  {
    id: 1,
    title: '1. Sem seguro assinado',
    subtitle: '2 colunas de retorno',
    badge: '1ª CONSULTA',
    detailsTitle: 'Senadores que não assinaram seguro',
    description:
      'Encontra os senadores que não assinaram nenhum tipo de seguro. Retorno: nome do senador e número de identificação.',
    criterionLabel: 'CRITÉRIO',
    defaultCriterionValue: 'Sem apólice ativa',
  },
  {
    id: 2,
    title: '2. Viagens para a Suíça',
    subtitle: '1 coluna de retorno',
    badge: '2ª CONSULTA',
    detailsTitle: 'Senadores que viajaram para a Suíça',
    description:
      'Busca os senadores com registro de viagem para a Suíça. Retorno: apenas o nome do senador.',
    criterionLabel: 'DESTINO FILTRADO',
    defaultCriterionValue: 'Suíça (CH)',
  },
  {
    id: 3,
    title: '3. Trajetos e ordem de voos',
    subtitle: '6 colunas de retorno',
    badge: '3ª CONSULTA',
    detailsTitle: 'Passagens, trajetos e ordem ORIGEM → DESTINO',
    description:
      'Associa cada passagem ao senador, voucher, companhia aérea, ordem do trajeto e códigos de aeroporto de saída e entrada.',
    criterionLabel: 'CAMPOS EXIBIDOS',
    defaultCriterionValue: '6 atributos',
  },
  {
    id: 4,
    title: '4. Negócios com empresas/CPF',
    subtitle: '3 colunas de retorno',
    badge: '4ª CONSULTA',
    detailsTitle: 'Senadores e fornecedores (Empresa ou CPF)',
    description:
      'Retorna o nome do senador, a empresa ou CPF com quem firmou negócio e a quantidade de vezes que firmaram negócio.',
    criterionLabel: 'TOTAL DE NEGÓCIOS',
    defaultCriterionValue: '0 contratos',
  },
  {
    id: 5,
    title: '5. Senadores por partido',
    subtitle: '2 colunas de retorno',
    badge: '5ª CONSULTA',
    detailsTitle: 'Quantidade de senadores por partido',
    description:
      'Agrupa e contabiliza quantos senadores cada partido político possui na base analisada.',
    criterionLabel: 'MAIOR BANCADA',
    defaultCriterionValue: '—',
  },
  {
    id: 6,
    title: '6. Gasto total por senador',
    subtitle: '3 colunas de retorno',
    badge: '6ª CONSULTA',
    detailsTitle: 'Gasto total de cada senador no ano',
    description:
      'Retorna o nome do senador, seu número identificador e o valor total gasto no ano.',
    criterionLabel: 'SOMA EXIBIDA',
    defaultCriterionValue: 'R$ 0,00',
  },
  {
    id: 7,
    title: '7. Gastos acima da média',
    subtitle: '3 colunas de retorno',
    badge: '7ª CONSULTA',
    detailsTitle: 'Senadores que gastam acima da média',
    description:
      'Filtra apenas os senadores cujo gasto anual supera a média geral, retornando nome, ID e valor gasto.',
    criterionLabel: 'MÉDIA DE REFERÊNCIA',
    defaultCriterionValue: 'R$ 329.694,10',
  },
  {
    id: 8,
    title: '8. Gasto por partido',
    subtitle: '2 colunas de retorno',
    badge: '8ª CONSULTA',
    detailsTitle: 'Gasto total consolidado por partido',
    description:
      'Retorna o nome de cada partido junto com o valor total gasto por seus senadores.',
    criterionLabel: 'MAIOR GASTO',
    defaultCriterionValue: '—',
  },
  {
    id: 9,
    title: '9. Gasto por UF',
    subtitle: '2 colunas de retorno',
    badge: '9ª CONSULTA',
    detailsTitle: 'Gasto por Unidade Federativa (UF)',
    description:
      'Retorna o gasto consolidado por cada estado (União Federativa) do Brasil.',
    criterionLabel: 'SOMA DAS UFS',
    defaultCriterionValue: 'R$ 0,00',
  },
];

function getCriterionValue(item: QueryItem, rows: QueryRow[]): string {
  if (rows.length === 0) return item.defaultCriterionValue;

  const keys = Object.keys(rows[0]);
  const lastKey = keys[keys.length - 1];

  switch (item.id) {
    case 3:
      return `${keys.length} atributos`;
    case 4: {
      const total = rows.reduce((acc, r) => acc + Number(r[lastKey] ?? 0), 0);
      return `${total} contratos`;
    }
    case 5: {
      const maior = rows.reduce((prev, curr) =>
        Number(curr[lastKey] ?? 0) > Number(prev[lastKey] ?? 0) ? curr : prev
      );
      return `${maior[keys[0]] ?? ''} (${maior[lastKey] ?? 0})`;
    }
    case 6:
    case 9: {
      const soma = rows.reduce((acc, r) => acc + Number(r[lastKey] ?? 0), 0);
      return formatBRL(soma);
    }
    case 8: {
      const maior = rows.reduce((prev, curr) =>
        Number(curr[lastKey] ?? 0) > Number(prev[lastKey] ?? 0) ? curr : prev
      );
      return String(maior[keys[0]] ?? '—');
    }
    default:
      return item.defaultCriterionValue;
  }
}

function App() {
  const [selectedQueryId, setSelectedQueryId] = useState<number>(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [isReversed, setIsReversed] = useState(false);
  const [data, setData] = useState<QueryRow[]>([]);
  const [loading, setLoading] = useState(false);

  const activeQuery = Queries.find((q) => q.id === selectedQueryId) ?? Queries[0];

  useEffect(() => {
    let cancelled = false;

    const fetchData = async (queryId: number) => {
      setLoading(true);
      setSearchTerm('');
      setIsReversed(false);

      const result = await query(queryId);
      if (!cancelled) {
        setData(Array.isArray(result) ? result : []);
        setLoading(false);
      }
    };

    fetchData(selectedQueryId);

    return () => {
      cancelled = true;
    };
  }, [selectedQueryId]);

  const filteredData = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();

    const filtered = term
      ? data.filter((row) =>
          Object.values(row).some((val) =>
            String(val ?? '').toLowerCase().includes(term)
          )
        )
      : data;

    return isReversed ? [...filtered].reverse() : filtered;
  }, [data, searchTerm, isReversed]);

  function handleExportCSV() {
    if (filteredData.length === 0) return;
    const cols = Object.keys(filteredData[0]);

    const csvLines = [
      cols.join(';'),
      ...filteredData.map((row) =>
        cols
          .map((col) => `"${String(row[col] ?? '').replace(/"/g, '""')}"`)
          .join(';')
      ),
    ];

    const blob = new Blob(['\uFEFF' + csvLines.join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `consulta-${selectedQueryId}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-white">
      <header className="flex flex-wrap items-center justify-between gap-4 px-6 py-3 border-b-2 border-[#0a2540] bg-white">
        <div>
          <strong className="text-slate-900 text-base">
            Observatório do Senado
          </strong>
          <p className="text-xs text-slate-600">
            Consultas SQL • Apresentação dos Dados Coletados
          </p>
        </div>

        <Button
          variant="primary"
          onClick={handleExportCSV}
          disabled={filteredData.length === 0}
        >
          Exportar consulta
        </Button>
      </header>

      <main className="max-w-6xl mx-auto p-6 space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#0a2540]">
              Consultas sobre os dados do Senado
            </h1>
            <p className="text-sm text-slate-600">
              Clique em uma das 9 consultas abaixo para exibir os resultados exatos na tela.
            </p>
          </div>

          <span className="px-3 py-1 rounded-md bg-[#0a2540] text-white text-xs font-semibold shrink-0">
            Consulta {selectedQueryId} de {Queries.length}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {Queries.map((q) => (
            <QueryButton
              key={q.id}
              title={q.title}
              subtitle={q.subtitle}
              isSelected={selectedQueryId === q.id}
              onClick={() => setSelectedQueryId(q.id)}
            />
          ))}
        </div>

        <QueryCard
          badge={activeQuery.badge}
          title={activeQuery.detailsTitle}
          description={activeQuery.description}
          totalResults={filteredData.length}
          criterionLabel={activeQuery.criterionLabel}
          criterionValue={getCriterionValue(activeQuery, filteredData)}
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onInvertOrder={() => setIsReversed((prev) => !prev)}
          onClearSearch={() => setSearchTerm('')}
        />
        {selectedQueryId >= 5 && filteredData.length > 0 && (
          <Echart
            title={activeQuery.detailsTitle}
            dataName={filteredData.map((entry) =>
              String(entry[Object.keys(entry)[0]] ?? '')
            )}
            dataValue={filteredData.map((entry) =>
              Number(entry[Object.keys(entry)[1]] ?? 0)
            )}
            dataType={selectedQueryId !== 5 ? 'money' : 'people'}
          />
        )}

        {loading ? (
          <div className="p-6 text-center text-slate-600 border border-slate-300 rounded-lg">
            Carregando consulta...
          </div>
        ) : (
          <Table
            infoHeader={
              filteredData.length > 0 ? Object.keys(filteredData[0]) : undefined
            }
            dataValue={filteredData}
          />
        )}
      </main>
    </div>
  );
}

export default App;