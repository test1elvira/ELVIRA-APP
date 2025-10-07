import { cn } from '../../utils';

interface AvatarProps {
  src?: string;
  alt?: string;
  initials?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeStyles = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-16 h-16 text-lg',
};

export const Avatar = ({ src, alt, initials, size = 'md', className }: AvatarProps) => {
  return (
    <div
      className={cn(
        'rounded-full bg-black flex items-center justify-center text-white font-semibold flex-shrink-0 overflow-hidden',
        sizeStyles[size],
        className
      )}
    >
      {src ? (
        <img src={src} alt={alt || 'Avatar'} className="w-full h-full object-cover" />
      ) : (
        <span>{initials || '??'}</span>
      )}
    </div>
  );
};
