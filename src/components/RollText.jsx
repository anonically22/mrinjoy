const RollText = ({ text, className = '', charDelayMs = 18 }) => {
  const chars = Array.from(text);

  return (
    <span className={`inline-flex flex-wrap ${className}`} aria-label={text}>
      {chars.map((ch, i) => {
        const displayChar = ch === ' ' ? '\u00A0' : ch;
        const delayStyle = { transitionDelay: `${i * charDelayMs}ms` };
        return (
          <span key={i} aria-hidden="true" className="roll-char-wrap">
            <span className="roll-char-main" style={delayStyle}>
              {displayChar}
            </span>
            <span className="roll-char-copy" style={delayStyle}>
              {displayChar}
            </span>
          </span>
        );
      })}
    </span>
  );
};

export default RollText;
