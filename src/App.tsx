import './App.css';
import { Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import { routers, type RouteConfig } from './router/router';

const renderRoutes = (routes: RouteConfig[]) =>
  routes.map((router) =>
    router.index ? (
      <Route
        key={router.name}
        index
        element={<router.element />}
      />
    ) : (
      <Route
        key={router.path}
        path={router.path}
        element={<router.element />}
      >
        {router.children && renderRoutes(router.children)}
      </Route>
    )
  );

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>{renderRoutes(routers)}</Route>
    </Routes>
  );
}

export default App;
