/** Wraps text in the template's violet { } accent. */
export default function Braces({ children }) {
  return (
    <>
      <span className="br">{'{'}</span>
      {children}
      <span className="br">{'}'}</span>
    </>
  );
}
