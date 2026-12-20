
import { Monitor, Tablet, Smartphone } from "lucide-react";

const devices = [
  { id: "desktop", label: "Компютер", Icon: Monitor },
  { id: "tablet", label: "Планшет", Icon: Tablet },
  { id: "mobile", label: "Телефон", Icon: Smartphone }
];

export default function DevicePreview({ value, onChange }) {
  return (
    <div className="cs-device-options">
      {devices.map(({ id, label, Icon }) => (
        <button
          key={id}
          title={label}
          className={value === id ? "active" : ""}
          onClick={() => onChange(id)}
        >
          <Icon size={17} />
        </button>
      ))}
    </div>
  );
}