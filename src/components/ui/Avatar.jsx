export const Avatar = ({ name, url, className = '', colorClass = 'bg-gray-600' }) => {
  const initials = name
    .split(' ')
    .map(n => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <div 
      className={`relative flex items-center justify-center shrink-0 rounded-full text-white font-mono font-medium text-xs overflow-hidden ${colorClass} ${className}`}
      title={name}
    >
      {url ? (
        <img src={url} alt={name} className="w-full h-full object-cover" />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  );
};
