import Button from './Button';

interface QueryCardProps {
  badge: string;            // Numero da consulta
  title: string;            // titulo da consulta
  description: string;      // desc da consulta
  totalResults: number;     // Total de tuplas (eu acho)
  criterionLabel: string;   // Criterio/outras coisa
  criterionValue: string;   // Valor do filtro
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onInvertOrder: () => void;
  onClearSearch: () => void;
}

export function QueryCard({
  badge,
  title,
  description,
  totalResults,
  criterionLabel,
  criterionValue,
  searchTerm,
  onSearchChange,
  onInvertOrder,
  onClearSearch,
}: QueryCardProps) {
  return (
    <section className="w-full bg-white border-2 border-[#0a2540] rounded-xl p-5 shadow-xs">
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <span className="bg-teal-700 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
              {badge}
            </span>
            <h2 className="text-xl font-bold text-[#0a2540] leading-tight">
              {title}
            </h2>
          </div>

          <p className="text-sm text-slate-700">{description}</p>
        </div>

        <div className="flex flex-wrap items-stretch gap-3 shrink-0">
          <div className="bg-slate-100 border border-slate-400 rounded-lg px-4 py-2 min-w-37.5">
            <span className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider">
              Registros retornados
            </span>
            <strong className="block text-xl font-bold text-[#0a2540] mt-0.5">
              {totalResults}
            </strong>
          </div>

          <div className="bg-slate-100 border border-slate-400 rounded-lg px-4 py-2 min-w-42.5">
            <span className="block text-[10px] font-bold text-slate-600 uppercase tracking-wider">
              {criterionLabel}
            </span>
            <strong className="block text-xl font-bold text-teal-700 mt-0.5">
              {criterionValue}
            </strong>
          </div>
        </div>
      </div>

      <hr className="border-t border-slate-400 my-4" />

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none">
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Filtrar nos resultados desta consulta..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-white text-slate-900 placeholder:text-slate-400 border border-slate-400 rounded-md focus:outline-none focus:border-[#0a2540]"
          />
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" onClick={onInvertOrder}>
            Inverter ordem
          </Button>

          <Button
            variant="outline"
            onClick={onClearSearch}
            disabled={searchTerm.trim() === ''}
          >
            Limpar busca
          </Button>
        </div>
      </div>
    </section>
  );
}

export default QueryCard;