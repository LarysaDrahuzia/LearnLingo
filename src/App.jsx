import { lazy, Suspense, useEffect, useRef } from 'react';
import { Route, Routes, useLocation, Navigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Loader from './components/Loader/Loader.jsx';
import Layout from './components/Layout/Layout.jsx';
import { selectIsRefreshing } from './redux/auth/selectors.js';
import { Toaster } from 'react-hot-toast';
import { refreshUser } from './redux/auth/operations.js';

const Home = lazy(() => import('./pages/Home/Home.jsx'));
const Teachers = lazy(() => import('./pages/Teachers/Teachers.jsx'));
const RegistrationModal = lazy(() =>
  import('./pages/RegistrationModal/RegistrationModal.jsx')
);
const LoginModal = lazy(() => import('./pages/LoginModal/LoginModal.jsx'));
const FavoritesTeachers = lazy(() =>
  import('./pages/FavoritesTeachers/FavoritesTeachers.jsx')
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage/NotFoundPage.jsx')
);

function App() {
  const dispatch = useDispatch();
  const isRefreshing = useSelector(selectIsRefreshing);
  const location = useLocation();
  const background = location.state?.background;

  const didInit = useRef(false);

  useEffect(() => {
    if (didInit.current) return;
    didInit.current = true;
    dispatch(refreshUser());
  }, [dispatch]);

  if (isRefreshing) {
    return (
      <>
        <Toaster position="top-right" />
        <Loader />
      </>
    );
  }

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            backgroundColor: '#333333',
            color: '#ffffff',
            fontWeight: '500',
          },

          success: {
            style: {
              backgroundColor: '#2d6a4f',
            },
          },
          error: {
            style: {
              backgroundColor: '#9d0208',
            },
          },
        }}
      />
      <Suspense fallback={<Loader />}>
        <Routes location={background || location}>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="teachers" element={<Teachers />} />
            <Route path="favorites" element={<FavoritesTeachers />} />
            {!background && (
              <Route path="auth">
                <Route path="register" element={<RegistrationModal />} />
                <Route path="login" element={<LoginModal />} />
              </Route>
            )}
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>

        {background && (
          <Routes>
            <Route path="/auth/register" element={<RegistrationModal />} />
            <Route path="/auth/login" element={<LoginModal />} />
          </Routes>
        )}
      </Suspense>
    </>
  );
}

export default App;
