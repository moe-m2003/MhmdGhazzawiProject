import React from 'react';
import PropTypes from 'prop-types';
import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaChevronRight } from 'react-icons/fa';

function PageHeader({ title }) {
  const location = useLocation();
  
  // Generate breadcrumb items based on the current path
  const generateBreadcrumbs = () => {
    const pathnames = location.pathname.split('/').filter(x => x);
    
    // Create breadcrumb items
    const breadcrumbs = [
      { name: 'Home', path: '/' }
    ];
    
    // Special case for Services page - only show Home > Services
    if (pathnames[0] === 'services') {
      breadcrumbs.push({
        name: 'Services',
        path: '/services'
      });
      return breadcrumbs;
    }
    
    // For other pages, generate breadcrumbs normally
    let currentPath = '';
    pathnames.forEach(name => {
      currentPath += `/${name}`;
      breadcrumbs.push({
        name: name.charAt(0).toUpperCase() + name.slice(1),
        path: currentPath
      });
    });
    
    return breadcrumbs;
  };
  
  const breadcrumbs = generateBreadcrumbs();

  return (
    <div 
      className="relative w-full h-64 flex items-center justify-center"
      style={{
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background Image */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: 'url(/assets/images/header.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.4)'
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">{title}</h1>
        
        {/* Breadcrumb Navigation */}
        <nav className="flex justify-center items-center">
          <ol className="flex items-center space-x-2 text-sm md:text-base text-blue-100">
            {breadcrumbs.map((breadcrumb, index) => (
              <React.Fragment key={index}>
                {index === 0 ? (
                  <li className="flex items-center">
                    <Link to={breadcrumb.path} className="flex items-center hover:text-white transition-colors">
                      <FaHome className="mr-1" />
                      <span>{breadcrumb.name}</span>
                    </Link>
                  </li>
                ) : (
                  <li className="flex items-center">
                    <FaChevronRight className="mx-2 text-blue-200" />
                    {index === breadcrumbs.length - 1 ? (
                      <span className="text-white font-medium">{breadcrumb.name}</span>
                    ) : (
                      <Link to={breadcrumb.path} className="hover:text-white transition-colors">
                        {breadcrumb.name}
                      </Link>
                    )}
                  </li>
                )}
              </React.Fragment>
            ))}
          </ol>
        </nav>
      </div>
    </div>
  );
}

PageHeader.propTypes = {
  title: PropTypes.string.isRequired
};

export default PageHeader;
