
import { frameworkOptions } from "../utils/codeTemplates";

export default function FrameworkSelector({ value, onChange }) {
  return (
    <label className="cs-framework-selector">
      <span>Framework:</span>
      <select value={value} onChange={(event) => onChange(event.target.value)}>
        {frameworkOptions.map((item) => (
          <option value={item.id} key={item.id}>
            {item.name}
          </option>
        ))}
      </select>
    </label>
  );
}