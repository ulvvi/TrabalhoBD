import ReactECharts from 'echarts-for-react';

type EchartProps = {
  title?: string;
  dataName: string[];
  dataValue: number[];
  dataType: 'money' | 'people';
};

const formatBRL = (value: number) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);

const Echart = (props: EchartProps) => {
  const maxVal =
    props.dataValue.length > 0 ? Math.max(...props.dataValue, 1) : 1;
  const chartHeight = Math.max(200, props.dataName.length * 48);

  const formatValue = (val: number) =>
    props.dataType === 'money' ? formatBRL(val) : `${val} senadores`;

  const option = {
    grid: {
      left: 4,
      right: 4,
      top: 24,
      bottom: 8,
      containLabel: false,
    },
    tooltip: {
      trigger: 'item',
      formatter: (params: any) => {
        const val = props.dataValue[params.dataIndex] ?? 0;
        return `<strong>${params.name}</strong><br/>${formatValue(val)}`;
      },
    },
    yAxis: {
      type: 'category',
      data: props.dataName,
      inverse: true,
      axisLine: { show: false },
      axisTick: { show: false },
      axisLabel: { show: false },
    },
    xAxis: {
      type: 'value',
      min: 0,
      max: maxVal,
      show: false,
    },
    series: [
      {
        type: 'bar',
        barWidth: 10,
        barGap: '-100%',
        silent: true,
        tooltip: { show: false },
        data: props.dataValue.map(() => maxVal),
        itemStyle: {
          color: 'transparent',
        },
        label: {
          show: true,
          position: ['100%', -18],
          align: 'right',
          color: '#334155',
          fontFamily: 'Poppins, sans-serif',
          fontSize: 12,
          formatter: (params: any) =>
            formatValue(props.dataValue[params.dataIndex] ?? 0),
        },
      },
      {
        type: 'bar',
        barWidth: 10,
        data: props.dataValue,
        showBackground: true,
        backgroundStyle: {
          color: '#f1f5f9',
          borderColor: '#cbd5e1',
          borderWidth: 1,
          borderRadius: 999,
        },
        itemStyle: {
          color: 'rgb(0, 106, 99)',
          borderRadius: 999,
        },
        label: {
          show: true,
          position: [0, -18],
          align: 'left',
          color: '#0f172a',
          fontFamily: 'Poppins, sans-serif',
          fontSize: 12,
          fontWeight: 500,
          formatter: '{b}',
        },
      },
    ],
  };

  return (
    <div className="w-full rounded-xl border border-slate-500 bg-white p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-lg font-bold text-[#0a2540]">
          {props.title ?? 'Resultado gráfico'}
        </h3>
        <span className="text-xs text-slate-600">
          {props.dataName.length} itens exibidos
        </span>
      </div>

      <ReactECharts
        style={{ height: `${chartHeight}px`, width: '100%' }}
        option={option}
      />
    </div>
  );
};

export default Echart;