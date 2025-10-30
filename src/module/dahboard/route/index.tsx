import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";

const DashboardLayout = lazy(() => import('../page/MainDashboard/DashboardLayout'));
const InicioReporte = lazy(() => import('../page/InicioReporte'));   // si tienes una portada
const Planificacion = lazy(() => import('../page/Planificacion'));   // si tienes una portada




const Loading = () => <div>Loading...</div>;

const DashboardRoutes = () => (
  <Routes>
    {/* ---------- RUTA PADRE CON LAYOUT ---------- */}
    <Route
      path="/"
      element={
        <Suspense fallback={<Loading />}>
          <DashboardLayout />
        </Suspense>
      }
    >
      <Route
        index
        element={
          <Suspense fallback={<Loading />}>
            <InicioReporte />
          </Suspense>
        }
      />

      {/* hija  →  /dashboard/postulantes */}
      <Route
        path="postulantes"
        element={
          <Suspense fallback={<Loading />}>
            <Planificacion />
          </Suspense>
        }
      />
     

    </Route>
  </Routes>
);

export default DashboardRoutes;
