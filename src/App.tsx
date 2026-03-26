import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from '@/store/index';
import  Navbar  from '@/components/layout/Navbar';
import  ProtectedRoute  from '@/components/layout/ProtectedRoute';
import { useAppDispatch } from '@/hooks/redux';
import { fetchProfile } from '@/store/slices/authSlice';

// Pages — auth
import SigninPage from '@/pages/auth/SigninPage';
import SignupPage from '@/pages/auth/SignupPage';

// Pages — student
import BrowseCoursesPage from '@/pages/student/BrowseCoursesPage';
import CourseDetailPage from '@/pages/student/CourseDetailPage';
import CoursePlayerPage from '@/pages/student/CoursePlayerPage';
import MyCoursesPage from '@/pages/student/MyCoursesPage';
import ProfilePage from '@/pages/student/ProfilePage';

// Pages — instructor
import InstructorDashboardPage from '@/pages/instructor/DashboardPage';
import CreateCoursePage from '@/pages/instructor/CreateCoursePage';
import EditCoursePage from '@/pages/instructor/EditCoursePage';
import ManageLecturesPage from '@/pages/instructor/ManageLecturesPage';

// ─── Session initialiser — runs once inside the Provider ─────────────────────
function AppInit() {
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(fetchProfile()); // restore JWT session from HTTP-only cookie
  }, [dispatch]);
  return null;
}

// ─── Layout wrapper ───────────────────────────────────────────────────────────
function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex-1">{children}</main>
    </div>
  );
}

// ─── Routes ───────────────────────────────────────────────────────────────────
function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/signin" element={<SigninPage />} />
      <Route path="/signup" element={<SignupPage />} />

      {/* Public course pages */}
      <Route
        path="/"
        element={
          <Layout>
            <BrowseCoursesPage />
          </Layout>
        }
      />
      <Route
        path="/courses/:courseId"
        element={
          <Layout>
            <CourseDetailPage />
          </Layout>
        }
      />

      {/* Protected — all logged-in users */}
      <Route element={<ProtectedRoute />}>
        <Route
          path="/courses/:courseId/learn"
          element={
            <Layout>
              <CoursePlayerPage />
            </Layout>
          }
        />
        <Route
          path="/profile"
          element={
            <Layout>
              <ProfilePage />
            </Layout>
          }
        />
      </Route>

      {/* Protected — student only */}
      <Route element={<ProtectedRoute allowedRoles={['student']} />}>
        <Route
          path="/my-courses"
          element={
            <Layout>
              <MyCoursesPage />
            </Layout>
          }
        />
      </Route>

      {/* Protected — instructor only */}
      <Route element={<ProtectedRoute allowedRoles={['instructor']} />}>
        <Route
          path="/instructor"
          element={
            <Layout>
              <InstructorDashboardPage />
            </Layout>
          }
        />
        <Route
          path="/instructor/create"
          element={
            <Layout>
              <CreateCoursePage />
            </Layout>
          }
        />
        <Route
          path="/instructor/courses/:courseId/edit"
          element={
            <Layout>
              <EditCoursePage />
            </Layout>
          }
        />
        <Route
          path="/instructor/courses/:courseId/lectures"
          element={
            <Layout>
              <ManageLecturesPage />
            </Layout>
          }
        />
      </Route>

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

// ─── Root ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppInit />
        <AppRoutes />
      </BrowserRouter>
    </Provider>
  );
}