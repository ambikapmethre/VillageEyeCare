import './OptionSwitch.css';

/* Review tool: swaps the whole homepage between the two designs */
export default function OptionSwitch({ value, onChange }) {
  return (
    <div className="opt-switch" role="group" aria-label="Homepage design">
      {['a', 'b'].map((id) => (
        <button key={id} type="button" aria-pressed={value === id} onClick={() => onChange(id)}>
          <span>Option </span>{id.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
