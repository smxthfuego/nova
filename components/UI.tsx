import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'white';
  fullWidth?: boolean;
  withIcon?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  fullWidth = false,
  withIcon = false,
  className = '',
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 text-xs font-bold tracking-[0.15em] uppercase transition-all duration-300 rounded-full shadow-sm hover:shadow-md";

  const variants = {
    primary: "bg-accent text-white hover:bg-accent-dark border border-accent",
    secondary: "bg-gray-100 text-primary hover:bg-gray-200 border border-transparent",
    outline: "bg-transparent text-primary border border-primary hover:bg-accent hover:text-white hover:border-accent",
    white: "bg-white text-accent hover:bg-gray-50 border border-white"
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
      {withIcon && <ArrowRight size={14} className="ml-2" />}
    </button>
  );
};

// Section variants for different content types
type SectionVariant = 'default' | 'hero' | 'content' | 'cta';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
  variant?: SectionVariant;
  noPadding?: boolean;
}

export const Section: React.FC<SectionProps> = ({
  children,
  className = '',
  id,
  variant = 'content',
  noPadding = false
}) => {
  const variantClasses = {
    default: 'snap-section-content',
    hero: 'snap-section-hero',
    content: 'snap-section-content',
    cta: 'snap-section-cta'
  };

  return (
    <section
      id={id}
      className={`${variantClasses[variant]} bg-white ${className}`}
    >
      <div className={`container w-full ${noPadding ? '' : 'py-8 md:py-12'}`}>
        {children}
      </div>
    </section>
  );
};

export const SectionHeader: React.FC<{ title: string, subtitle?: string, centered?: boolean, light?: boolean, compact?: boolean }> = ({ title, subtitle, centered, light, compact }) => (
  <div className={`${compact ? 'mb-6 md:mb-8' : 'mb-10 md:mb-12'} ${centered ? 'text-center max-w-2xl mx-auto' : ''}`}>
    <h2 className={`text-2xl md:text-3xl lg:text-4xl font-light tracking-tight mb-3 ${light ? 'text-white' : 'text-primary'}`}>{title}</h2>
    {subtitle && <p className={`text-sm md:text-base leading-relaxed ${light ? 'text-gray-300' : 'text-secondary'}`}>{subtitle}</p>}
  </div>
);

export const Input: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input
    className="w-full bg-gray-50 border border-transparent rounded-lg px-5 py-3 text-sm focus:outline-none focus:bg-white focus:border-black/5 focus:ring-4 focus:ring-black/5 transition-all placeholder-gray-400"
    {...props}
  />
);

export const TextArea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = (props) => (
  <textarea
    className="w-full bg-gray-50 border border-transparent rounded-lg px-5 py-3 text-sm focus:outline-none focus:bg-white focus:border-black/5 focus:ring-4 focus:ring-black/5 transition-all placeholder-gray-400 resize-none h-32"
    {...props}
  />
);