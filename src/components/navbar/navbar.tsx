import { NavLink } from 'react-router-dom';
import type { NavLinkRenderProps } from 'react-router-dom';
import { routers } from '../../router/router';

const Navbar = () => {
  const linkClass = ({ isActive }: NavLinkRenderProps) =>
    `px-4 py-2 rounded ${
      isActive ? 'bg-blue-600 text-white' : 'text-gray-700 hover:bg-gray-100'
    }`;

  return (
    <nav className="flex gap-3 border-b p-4">
      {routers
        .filter((router) => !router.index && router.path !== '*')
        .map((router) => (
          <NavLink
            key={router.path}
            to={`/${router.path}`}
            className={linkClass}
          >
            {router.name}
          </NavLink>
        ))}
    </nav>
  );
};

export default Navbar;
