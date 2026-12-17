import { useState, useEffect } from "react";
import { useCompanies } from "../../context/CompanyContext";
import CompanyCard from "../../components/CompanyCard";
import exportCompanyToExcel from "../Excel_Graficos/companyGrafico.jsx";
import { Link } from "react-router-dom";

function CompaniesPage() {
  const { companies, getAllCompanies, getCompanyStats, deleteCompany } =
    useCompanies();

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    Promise.all([getAllCompanies(), getCompanyStats()])
      .catch((error) => console.error("Error cargando empresas:", error))
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [getAllCompanies, getCompanyStats]);

  const handleDeleteCompany = async (companyRef) => {
    try {
      await deleteCompany(companyRef);
      // La lista se actualizará automáticamente a través del contexto
      // No es necesario llamar a loadData() aquí
    } catch (error) {
      console.error("Error eliminando empresa:", error);
    }
  };

  if (loading) {
    return <p className="text-center text-text-senaGrisMedio">Cargando...</p>;
  }

  return (
    <div className="bg-senaGrisClaro shadow overflow-hidden sm:rounded-md p-4 font-sena">
      <div className="flex gap-3 mb-6">
        <Link
          to="/create-company"
          className="px-4 py-2 bg-blueSena text-white rounded-lg font-semibold transition-colors shadow-md"
        >
          Crear Empresa
        </Link>

        <button
          onClick={() => exportCompanyToExcel(companies)}
          className="px-4 py-2 bg-ester hover:bg-green-700 text-white rounded-lg font-semibold transition-colors shadow-md"
        >
          Descargar Excel
        </button>
      </div>

      {companies?.length === 0 ? (
        <p className="text-center text-blueSena font-semibold">
          No hay empresas registradas
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          {companies.map((company, i) => (
            <CompanyCard
              key={company._id || company.id || i}
              company={company}
              onDelete={handleDeleteCompany}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default CompaniesPage;
