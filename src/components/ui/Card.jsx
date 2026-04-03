export const Card = ({ children, className = '', title, action, noPadding = false }) => {
  return (
    <div className={`bg-[var(--bg-card)] rounded-2xl shadow-[0_1px_3px_rgba(0,0,0,0.4)] flex flex-col ${className}`}>
      {(title || action) && (
        <div className="flex items-center justify-between px-5 pt-5 pb-2">
          {title && <h3 className="font-outfit font-semibold text-[1rem] text-[var(--text-primary)]">{title}</h3>}
          {action && <div>{action}</div>}
        </div>
      )}
      <div className={`flex-1 ${noPadding ? '' : 'p-5'}`}>
        {children}
      </div>
    </div>
  );
};
