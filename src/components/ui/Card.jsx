import { clsx } from 'clsx';

export default function Card({ children, className = '', padding = 'p-6', ...props }) {
  return (
    <div
      className={clsx(
        'bg-white rounded-lg shadow-sm border border-gray-200',
        padding,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

