/** Fake browser chrome: three dots and a URL. */
export default function BrowserBar({ url }) {
  return (
    <div className="bbar">
      <span className="dots">
        <i />
        <i />
        <i />
      </span>
      <span className="url">{url}</span>
    </div>
  );
}
