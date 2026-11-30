export default function ContactChannels({ channels }) {
  return (
    <div className="chan">
      {channels.map((c) => (
        <div key={c.label}>
          <span>{c.label}</span>
          <b>{c.href ? <a href={c.href}>{c.value}</a> : c.value}</b>
        </div>
      ))}
    </div>
  );
}
