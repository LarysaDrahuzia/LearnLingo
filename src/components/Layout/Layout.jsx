import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';

import Loader from '../Loader/Loader.jsx';

const Layout = () => {
  return (
    <>
      <Suspense fallback={<Loader />}>
        <Outlet />
      </Suspense>
    </>
  );
};

export default Layout;
