import { useEffect, useState } from "react";
import { usePeoples } from "../../context/PeopleContext";
import { useAuth } from "../../context/AuthContext"; 
import PeopleIndex from "../../components/PeopleIndex";
import { Link } from "react-router-dom";
import exportToExcel from "../Excel_Graficos/peopleGrafico.jsx";
function PeoplePage() {
  const { getPeoples, peoples, getPeople } = usePeoples();
  const { user } = useAuth(); //  obtenemos el usuario logueado

  const [searchDocNumber, setSearchDocNumber] = useState("");
  const [filteredPeoples, setFilteredPeoples] = useState([]);

  useEffect(() => {
    getPeoples();
  }, [getPeoples]);

  useEffect(() => {
    setFilteredPeoples(peoples);
  }, [peoples]);

  const handleSearch = async () => {
    if (searchDocNumber.trim() === "") {
      setFilteredPeoples(peoples);
    } else {
      const filtered = peoples.filter(
        (people) => people.docnumber === searchDocNumber
      );
      if (filtered.length > 0) {
        const person = await getPeople(filtered[0]._id);
        setFilteredPeoples([person]);
      } else {
        setFilteredPeoples([]);
      }
    }
  };

  const handleInputChange = (e) => {
    setSearchDocNumber(e.target.value);
    if (e.target.value.trim() === "") {
      setFilteredPeoples(peoples);
    }
  };

  //  Nueva función para manejar la descarga según el rol
  const handleExportExcel = () => {
    exportToExcel(peoples);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        {/* Admin y Consultor pueden ver los botones */}
        {(user?.role === "admin" || user?.role === "consultorEmpresa") && (
          <div className="flex gap-3">
            {/* Solo admin puede crear usuarios */}
            {user?.role === "admin" && (
              <Link
                to="/add-people2"
                className="px-4 py-2 bg-blueSena  text-white rounded-lg font-semibold transition-colors shadow-md"
              >
                Crear usuarios
              </Link>
            )}
            {/* Ambos pueden descargar Excel */}
            <button
              onClick={handleExportExcel}
              className="px-4 py-2 bg-ester hover:bg-green-700 text-white rounded-lg font-semibold transition-colors shadow-md"
            >
              Descargar Excel
            </button>
          </div>
        )}

        {/* Buscador solo visible para admin y consultor */}
        {user?.role !== "empleado" && (
          <div className="flex items-center gap-2 ml-auto">
            <input
              type="text"
              value={searchDocNumber}
              onChange={handleInputChange}
              placeholder="Buscar por número de documento"
              className="px-4 py-2 border border-gray-300 rounded-md text-black"
            />
            <button
              onClick={handleSearch}
              className="px-4 py-2 bg-greenSena hover:bg-green-700 text-white rounded-md font-medium transition-colors"
            >
              Buscar
            </button>
          </div>
        )}
      </div>

      {filteredPeoples.length === 0 ? (
        <h1 className="text-black">No people found</h1>
      ) : (
        <div>
          {filteredPeoples.map((people) => (
            <PeopleIndex people={people} key={people._id} />
          ))}
        </div>
      )}
    </div>
  );
}

export default PeoplePage;
