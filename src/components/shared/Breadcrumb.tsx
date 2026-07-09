import React from 'react';
import { ChevronRight, Home } from 'lucide-react';
import { Link } from 'react-router';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  return (
    <nav className="flex" aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-1 md:space-x-2">
        <li className="inline-flex items-center">
          <Link
            to="/admin"
            className="inline-flex items-center text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
          >
            <Home className="mr-2 h-3.5 w-3.5" />
            Home
          </Link>
        </li>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={index}>
              <div className="flex items-center">
                <ChevronRight className="h-4 w-4 text-muted-foreground/60 mx-1" />
                {isLast || !item.href ? (
                  <span className="text-xs font-semibold text-foreground select-none">
                    {item.label}
                  </span>
                ) : (
                  <Link
                    to={item.href}
                    className="text-xs font-medium text-muted-foreground hover:text-primary transition-colors"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
