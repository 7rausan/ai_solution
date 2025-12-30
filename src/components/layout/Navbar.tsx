// ...existing code...
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/ai-icon.png';
import { ThemeToggle } from '../ThemeToggle';


export const Navbar = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/portfolio', label: 'Portfolio' },
    { path: '/blog', label: 'Blog' },
    { path: '/client-testimonials', label: 'Client Testimonials' },
    { path: '/articles', label: 'Articles' },
    { path: '/contact', label: 'Contact' },
    { path: '/events', label: 'Events' },
    { path: '/about', label: 'About' },
    { path: '/gallery', label: 'Gallery' },
  ];

  return (
    <aside
      className="h-full w-64 bg-white/30 dark:bg-gray-900/30 backdrop-blur-md shadow-lg flex flex-col items-center py-8 px-4 sticky top-0 z-20 border-r border-gray-200/30 dark:border-gray-800/30"
      style={{ minWidth: '16rem', maxHeight: '100vh' }}
    >
      <Link to="/" className="flex flex-col items-center mb-10 select-none">
        <img src={logo} alt="Logo" className="h-14 w-14 mb-2 drop-shadow-lg" />
        <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100 tracking-wide drop-shadow-md">Solutions</h1>
      </Link>
      <nav className="flex-1 w-full flex flex-col gap-2">
        {navLinks.map(({ path, label }) => (
          <Link
            key={path}
            to={path}
            className={`w-full px-4 py-2 rounded-lg text-left transition-colors text-lg font-semibold drop-shadow-md
              ${isActive(path)
                ? 'bg-sky-300/60 dark:bg-gray-800/60 text-blue-900 dark:text-sky-200 font-bold ring-2 ring-sky-400/60'
                : 'text-gray-800 dark:text-gray-200 hover:bg-sky-200/40 dark:hover:bg-gray-800/40 hover:text-blue-700'}
            `}
            style={{textShadow: isActive(path) ? '0 2px 8px #fff, 0 0 2px #3a86ff' : '0 1px 4px #fff'}}
          >
            {label}
          </Link>
        ))}
      </nav>
      <div className="mt-8">
        <ThemeToggle />
      </div>
    </aside>
  );
};
