import { MEDIDAS_DISPONIBLES, MEDIDA_PENDIENTE } from "@/lib/productos";

export function SelectorMedida({ medida, onChange }: { medida: string; onChange: (valor: string) => void }) {
  return (
    <div className="min-w-0">
      <label className="block">
        <span className="mb-1 block text-[11px] uppercase tracking-[0.15em] text-bone-dim">
          Medida (opcional)
        </span>
        <select
          value={medida}
          onChange={(e) => onChange(e.target.value)}
          className="w-full min-w-0 border border-steel-line bg-steel-base px-2 py-2 text-sm text-bone focus:border-brass focus:outline-none"
        >
          <option value={MEDIDA_PENDIENTE}>Confirmar medida después de comprar</option>
          {MEDIDAS_DISPONIBLES.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
      </label>
      {medida === MEDIDA_PENDIENTE && (
        <p className="mt-2 text-xs text-bone-dim">Después de pagar, confirmaremos la medida contigo por WhatsApp antes de fabricar tu pedido.</p>
      )}
    </div>
  );
}
