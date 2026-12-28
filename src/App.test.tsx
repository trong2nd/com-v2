import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

jest.mock('./pages/Dashboard', () => () => (
  <div data-testid="dashboard">Dashboard</div>
));
jest.mock('./components/user/user-list', () => ({
  UserList: () => <div data-testid="user-list">UserList</div>,
  UserListV2: () => <div data-testid="user-list-v2">UserListV2</div>,
}));
jest.mock('./pages/user/UserDetail', () => () => (
  <div data-testid="user-detail">UserDetail</div>
));
jest.mock('./pages/Todos', () => () => <div data-testid="todos">Todos</div>);
jest.mock('./pages/Advance', () => () => (
  <div data-testid="advance">Advance</div>
));
jest.mock('./pages/Permission', () => () => (
  <div data-testid="permissions">Permission</div>
));
jest.mock('./pages/NotFound', () => () => (
  <div data-testid="not-found">NotFound</div>
));

const routeCases = [
  ['/', 'dashboard'],
  ['/users', 'user-list'],
  ['/users-v2', 'user-list-v2'],
  ['/todos', 'todos'],
  ['/advance', 'advance'],
  ['/permissions', 'permissions'],
  ['/unmatched-path', 'not-found'],
];

test.each(routeCases)('%s renders the expected page', (path, testId) => {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByTestId(testId)).toBeInTheDocument();
});

test.each(['/users/1', '/users/2'])(
  '%s renders UserDetail instead of UserList',
  (path) => {
    render(
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByTestId('user-detail')).toBeInTheDocument();
    expect(screen.queryByTestId('user-list')).not.toBeInTheDocument();
  }
);
