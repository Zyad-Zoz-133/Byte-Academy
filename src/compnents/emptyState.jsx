

export default function Empty({ message, className = "" }) {
  return (
    <h2 className={`empty-mess ${className}`}>
      {message}
    </h2>
  );
}