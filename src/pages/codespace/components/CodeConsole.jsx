
import { Terminal, Trash2 } from "lucide-react";

export default function CodeConsole({ messages = [], onClear }) {
  return (
    <section className="cs-console">
      <div className="cs-panel-heading">
        <span><Terminal size={16} /> Консол</span>
        <button onClick={onClear} title="Тоза кардан">
          <Trash2 size={15} />
        </button>
      </div>

      <div className="cs-console-content">
        {messages.length === 0 ? (
          <p>Паёмҳои консол дар ин ҷо нишон дода мешаванд.</p>
        ) : (
          messages.map((message, index) => (
            <div className="cs-console-line" key={index}>
              {message}
            </div>
          ))
        )}
      </div>
    </section>
  );
}