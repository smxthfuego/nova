import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

interface BreadcrumbItem {
  label: string;
  path?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className = '' }) => {
  return (
    <nav 
      aria-label="Breadcrumb" 
      className={`flex items-center gap-2 text-xs ${className}`}
      itemScope 
      itemType="https://schema.org/BreadcrumbList"
    >
      {/* Home */}
      <div itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
        <Link 
          to="/" 
          className="flex items-center gap-1.5 text-secondary/60 hover:text-primary transition-colors"
          itemProp="item"
        >
          <Home size={14} />
          <span itemProp="name" className="hidden sm:inline">Home</span>
          <meta itemProp="position" content="1" />
        </Link>
      </div>

      {items.map((item, index) => (
        <React.Fragment key={index}>
          <ChevronRight size={14} className="text-secondary/30" />
          <div 
            itemProp="itemListElement" 
            itemScope 
            itemType="https://schema.org/ListItem"
          >
            {item.path ? (
              <Link 
                to={item.path} 
                className="text-secondary/60 hover:text-primary transition-colors"
                itemProp="item"
              >
                <span itemProp="name">{item.label}</span>
                <meta itemProp="position" content={String(index + 2)} />
              </Link>
            ) : (
              <span className="text-primary font-medium" itemProp="name">
                {item.label}
                <meta itemProp="position" content={String(index + 2)} />
              </span>
            )}
          </div>
        </React.Fragment>
      ))}
    </nav>
  );
};

export default Breadcrumbs;
