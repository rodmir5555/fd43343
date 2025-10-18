const logoImage = '/figma-assets/19bafaa48a4279ecb4a76422dad44cbaf71a19f2.png';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Logo({ size = 'md', className = '' }: LogoProps) {
  const sizeClasses = {
    sm: 'w-20 h-20',
    md: 'w-28 h-28',
    lg: 'w-40 h-40',
  };

  return (
    <div className={`relative ${className}`}>
      <div className="relative group">
        {/* Purple gradient glow effect */}
        <div className={`absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500 rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity ${sizeClasses[size]}`} />
        
        {/* Logo image */}
        <div className={`relative ${sizeClasses[size]} transition-transform group-hover:scale-105`}>
          <img
            src={logoImage}
            alt="tg.go"
            className="w-full h-full object-contain drop-shadow-xl"
          />
        </div>
      </div>
    </div>
  );
}


