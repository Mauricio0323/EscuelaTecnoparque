import { useEffect, useState } from "react";
import { useTests } from "../../context/TestsContext";
import { useAuth } from "../../context/AuthContext";
import TestCard from "../../components/TestCard";
import TestDetailModal from "../../components/TestDetailModal";
import { Link } from "react-router-dom";
import exportToExcel from "../Excel_Graficos/TestsGrafico.jsx";

function TestsPage() {
  const { user } = useAuth();
  const { getTests, tests, getTest } = useTests();

  const [searchDocNumber, setSearchDocNumber] = useState("");
  const [filteredTests, setFilteredTests] = useState([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTest, setSelectedTest] = useState(null);

  const openModal = (test) => {
    setSelectedTest(test);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedTest(null);
  };

  useEffect(() => {
    getTests();
  }, [getTests]);

  useEffect(() => {
    setFilteredTests(tests);
  }, [tests]);

  const handleSearch = async () => {
    if (searchDocNumber.trim() === "") {
      setFilteredTests(tests);
    } else {
      const filtered = tests.filter(
        (test) => test.docnumber === searchDocNumber
      );
      if (filtered.length > 0) {
        const test = await getTest(filtered[0]._id);
        setFilteredTests([test]);
      } else {
        setFilteredTests([]);
      }
    }
  };

  const handleChange = (e) => {
    setSearchDocNumber(e.target.value);
    if (e.target.value.trim() === "") {
      setFilteredTests(tests);
    }
  };

  return (
    <div className="p-6 bg-white min-h-screen text-black">
      <div className="flex justify-between items-center mb-6">
        {/* Botones de acciones */}
        <div className="flex gap-2">
          {/* Crear Tests (usando blueSena) */}
          {user?.role === "admin" && (
            <Link
              to="/add-tests"
              className="px-4 py-2 bg-blueSena text-white rounded-md font-bold transition hover:bg-opacity-90"
            >
              Crear Tests
            </Link>
          )}

          {/* Excel */}
          {(user?.role === "admin" || user?.role === "consultorEmpresa") && (
            <button
              onClick={() => exportToExcel(tests, user)}
              className="px-4 py-2 bg-ester text-white rounded-md font-bold transition hover:bg-opacity-90"
            >
              Descargar Excel
            </button>
          )}
        </div>

        {/*  Buscador */}
        {(user?.role === "admin" || user?.role === "consultorEmpresa") && (
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={searchDocNumber}
              onChange={handleChange}
              placeholder="Buscar por número de documento"
              className="px-4 py-2 border border-gray-300 bg-white text-black rounded-md placeholder-gray-500"
            />
            <button
              onClick={handleSearch}
              className="px-4 py-2 bg-greenSena text-white rounded-md font-bold transition hover:bg-opacity-90"
            >
              Buscar
            </button>
          </div>
        )}
      </div>

      {filteredTests.length === 0 ? (
        <h1 className="text-black text-xl text-center mt-10">
          No se encontraron tests
        </h1>
      ) : (
        // Contenedor de las tarjetas apiladas
        <div className="space-y-4">
          {filteredTests.map((test) => (
            <TestCard key={test._id} test={test} openModal={openModal} />
          ))}
        </div>
      )}

      {/* 4. EL MODAL */}
      <TestDetailModal
        isOpen={isModalOpen}
        test={selectedTest}
        closeModal={closeModal}
      />
    </div>
  );
}

export default TestsPage;
