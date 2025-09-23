import { lazy, Suspense } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Layout from './components/Layout/Layout.jsx';
import { Toaster } from 'react-hot-toast';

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
  const location = useLocation();

  // 1) БЕЗ деструктуризації — щоб не впасти, коли state = undefined
  //    Ім'я ключа "background" має збігатися з тим, що ти передаєш у <NavLink state={{ background: location }}>
  const background = location.state?.background;

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          // застосовується до всіх типів тостів
          style: {
            backgroundColor: '#333333',
            color: '#ffffff',
            fontWeight: '500',
          },
          // для різних варіантів (success, error) можна перевизначати:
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
      <Suspense fallback={null}>
        {/* 1) Основний шар: рендеримо або реальну location, або background */}
        <Routes location={background || location}>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="teachers" element={<Teachers />} />
            <Route path="favorites" element={<FavoritesTeachers />} />

            <Route path="auth">
              <Route path="register" element={<RegistrationModal />} />
              <Route path="login" element={<LoginModal />} />
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>

        {/* 2) Шар модалок: показуємо лише якщо є background */}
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
