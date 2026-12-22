
import { Monitor, Tablet, Smartphone } from "lucide-react";

const devices = [
  { id: "desktop", label: "Компютер", Icon: Monitor },
  { id: "tablet", label: "Планшет", Icon: Tablet },
  { id: "mobile", label: "Телефон", Icon: Smartphone }
];

export default function DevicePreview({ value, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
      <span className="px-2 text-xs font-bold text-slate-500">
        Намоиш:
      </span>

      <div className="flex gap-1 rounded-lg bg-slate-100 p-1">
        {devices.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            title={label}
            aria-label={label}
            aria-pressed={value === id}
            onClick={() => onChange(id)}
            className={`flex h-9 w-10 items-center justify-center rounded-lg transition ${
              value === id
                ? "bg-white text-indigo-600 shadow-sm ring-1 ring-slate-200"
                : "text-slate-500 hover:bg-white hover:text-indigo-600"
            }`}
          >
            <Icon size={18} />
          </button>
        ))}
      </div>

      <span className="pr-2 text-xs font-medium text-slate-400">
        {devices.find((item) => item.id === value)?.label || "Компютер"}
      </span>
    </div>
  );
}
