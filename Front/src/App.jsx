// Importaciones principales de React Router, contextos y páginas
import { BrowserRouter, Routes, Route } from "react-router-dom";
// Toastify
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Páginas principales de la aplicación
import RegisterPage from "./pages/usuarios/RegisterPage";
import LoginPage from "./pages/Login";
import ProfilePage from "./pages/ProfilePage";
import HomePage from "./pages/HomePage";
import HomeIndexPage from "./pages/HomeIndexPage";
import PeoplePage from "./pages/empleados/PeoplePage";
import VerRegister from "./pages/usuarios/VerRegister";
import EditarRegister from "./pages/usuarios/EditarRegister";
import PeopleClientePage from "./pages/empleados/PeopleClientesPage";
import AddPeopleForm from "./pages/empleados/AddPeopleForm";
import TestsFormPage from "./pages/pruebas/TestsFormPage";
import EditTestPage from "./pages/pruebas/EditTestPage";
import EditPeoplePage from "./pages/empleados/EditPeoplePage";
import TestsPage from "./pages/pruebas/TestsPage";
import TestEmpresa from "./pages/empresas/TextEmpresa";
import TestEmpleado from "./pages/empleados/TextEmpleado";
import GraficaPowerBi from "./pages/Excel_Graficos/GraficoPowerBi";

// Nuevas páginas del sistema mejorado
import CompaniesPage from "./pages/empresas/CompanyPage";
import CreateCompanyPage from "./pages/empresas/CreateCompanyPage";
import EditCompanyPage from "./pages/empresas/CompanyEdit";

// Componentes y rutas protegidas
import Navbar from "./components/Navbar";
import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";

// Proveedores de contexto global
import { TestsProvider } from "./context/TestsContext";
//import { TaskProvider } from "./context/TasksContext";
import { AuthProvider } from "./context/AuthContext";
import { PeopleProvider } from "./context/PeopleContext";
import { CompanyProvider } from "./context/CompanyContext";
import AccessCodePage from "./pages/empleados/AccessCodePage";

function App() {
  return (
    <AuthProvider>
      <CompanyProvider>
        <PeopleProvider>
          <TestsProvider>
            <BrowserRouter>
              <Navbar />

              {/* Contenedor global de Toastify */}
              <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="colored"
              />

              <Routes>
                {/* Rutas públicas */}
                <Route path="/" element={<HomePage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/acceso" element={<AccessCodePage />} />
                <Route path="/add-people" element={<PeopleClientePage />} />

                {/* Rutas protegidas */}
                <Route element={<ProtectedRoute />}>
                  {/* Ruta de inicio - accesible para todos */}
                  <Route path="/home" element={<HomeIndexPage />} />

                  {/* ========== RUTAS SOLO PARA ADMIN ========== */}
                  <Route
                    path="/register"
                    element={
                      <RoleRoute allowedRoles={["admin"]}>
                        <RegisterPage />
                      </RoleRoute>
                    }
                  />
                  <Route
                    path="/VerRegister"
                    element={
                      <RoleRoute allowedRoles={["admin"]}>
                        <VerRegister />
                      </RoleRoute>
                    }
                  />
                  <Route
                    path="/registers/:id"
                    element={
                      <RoleRoute allowedRoles={["admin"]}>
                        <EditarRegister />
                      </RoleRoute>
                    }
                  />
                  <Route
                    path="/add-people2"
                    element={
                      <RoleRoute allowedRoles={["admin"]}>
                        <AddPeopleForm />
                      </RoleRoute>
                    }
                  />
                  <Route
                    path="/companiesPage"
                    element={
                      <RoleRoute allowedRoles={["admin"]}>
                        <CompaniesPage />
                      </RoleRoute>
                    }
                  />
                  <Route
                    path="/create-company"
                    element={
                      <RoleRoute allowedRoles={["admin"]}>
                        <CreateCompanyPage />
                      </RoleRoute>
                    }
                  />
                  <Route
                    path="/companies/:id/edit"
                    element={
                      <RoleRoute allowedRoles={["admin"]}>
                        <EditCompanyPage />
                      </RoleRoute>
                    }
                  />
                  <Route
                    path="/PowerBi"
                    element={
                      <RoleRoute allowedRoles={["admin"]}>
                        <GraficaPowerBi />
                      </RoleRoute>
                    }
                  />

                  {/* ========== RUTAS PARA ADMIN Y CONSULTOR ========== */}
                  <Route
                    path="/people"
                    element={
                      <RoleRoute
                        allowedRoles={["admin", "consultorEmpresa","empleado"]}
                      >
                        <PeoplePage />
                      </RoleRoute>
                    }
                  />
                  <Route
                    path="/people/:id"
                    element={
                      <RoleRoute
                        allowedRoles={["admin", "consultorEmpresa", "empleado"]}
                      >
                        <EditPeoplePage />
                      </RoleRoute>
                    }
                  />

                  {/* ========== RUTAS PARA ADMIN, CONSULTOR Y EMPLEADO ========== */}
                  <Route
                    path="/tests"
                    element={
                      <RoleRoute
                        allowedRoles={["admin", "consultorEmpresa", "empleado"]}
                      >
                        <TestsPage />
                      </RoleRoute>
                    }
                  />
                  <Route
                    path="/tests/:id"
                    element={
                      <RoleRoute
                        allowedRoles={["admin", "consultorEmpresa", "empleado"]}
                      >
                        <EditTestPage />
                      </RoleRoute>
                    }
                  />
                  <Route
                    path="/tests/:id/detailEmpresa"
                    element={
                      <RoleRoute allowedRoles={["admin", "consultorEmpresa"]}>
                        <TestEmpresa />
                      </RoleRoute>
                    }
                  />
                  <Route
                    path="/tests/:id/detailEmpleado"
                    element={
                      <RoleRoute
                        allowedRoles={["admin", "consultorEmpresa", "empleado"]}
                      >
                        <TestEmpleado />
                      </RoleRoute>
                    }
                  />
                  <Route
                    path="/add-tests"
                    element={
                      <RoleRoute
                        allowedRoles={["admin", "consultorEmpresa", "empleado"]}
                      >
                        <TestsFormPage />
                      </RoleRoute>
                    }
                  />

                  {/* ========== RUTAS PARA TODOS LOS AUTENTICADOS ========== */}
                  <Route path="/profile" element={<ProfilePage />} />
                </Route>
              </Routes>
            </BrowserRouter>
          </TestsProvider>
        </PeopleProvider>
      </CompanyProvider>
    </AuthProvider>
  );
}

export default App;
