import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { 
  Home, 
  Upload, 
  BarChart3, 
  Calculator 
} from 'lucide-react';

const Navbar = () => {
  const location = useLocation();

  const navigationItems = [
    {
      path: '/',
      name: 'الرئيسية',
      icon: Home
    },
    {
      path: '/upload',
      name: 'رفع الملف',
      icon: Upload
    },
    {
      path: '/analysis',
      name: 'التحليل المالي',
      icon: Calculator
    },
    {
      path: '/charts',
      name: 'الرسوم البيانية',
      icon: BarChart3
    }
  ];

  return (
    <Card className="sticky top-0 z-50 bg-white shadow-lg border-0 rounded-none">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-8 w-8 text-blue-600" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              محلل البيانات المالية
            </h1>
          </div>
          
          <div className="flex items-center gap-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link key={item.path} to={item.path}>
                  <Button
                    variant={isActive ? "default" : "ghost"}
                    size="sm"
                    className={`flex items-center gap-2 px-4 py-2 transition-all duration-200 ${
                      isActive 
                        ? "bg-blue-600 text-white shadow-lg" 
                        : "text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.name}
                  </Button>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </Card>
  );
};

export default Navbar;