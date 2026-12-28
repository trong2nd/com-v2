import type { ComponentType } from 'react';
import { UserList, UserListV2 } from '../components/user/user-list';
import UserDetail from '../pages/user/UserDetail';
import PermissionPage from '../pages/Permission';
import Dashboard from '../pages/Dashboard';
import NotFound from '../pages/NotFound';
import Advance from '../pages/Advance';
import Todos from '../pages/Todos';
import Users from '../pages/user/Users';
import LoginUserTestingPermission from '../pages/LoginUserTestingPermission';

export interface RouteConfig {
  path: string;
  element: ComponentType;
  name: string;
  index?: boolean;
  children?: RouteConfig[];
}

export const routers: RouteConfig[] = [
  {
    path: '*',
    element: NotFound,
    name: '',
  },
  {
    path: '',
    element: Dashboard,
    name: 'Dashboard',
  },
  {
    path: 'users',
    element: Users,
    name: 'User',
    children: [
      {
        path: '',
        index: true,
        element: UserList,
        name: 'User List',
      },
      {
        path: ':id',
        element: UserDetail,
        name: 'User Detail',
      },
    ],
  },
  {
    path: 'users-v2',
    element: UserListV2,
    name: 'User Version 2',
  },

  {
    path: 'todos',
    element: Todos,
    name: 'Todos',
  },
  {
    path: 'advance',
    element: Advance,
    name: 'Advance',
  },
  {
    path: 'permissions',
    element: PermissionPage,
    name: 'Permission',
  },
  {
    path: 'login-test',
    element: LoginUserTestingPermission,
    name: 'Login Test',
  },
];
