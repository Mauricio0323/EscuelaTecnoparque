import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getTestRequest } from "../../api/test";
import TestDetailModal from "../../components/TestDetailModal";

export default function TestDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [test, setTest] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    setTest(null);
    setError("");
    getTestRequest(id)
      .then(({ data }) => { if (active) setTest(data); })
      .catch((error) => {
        if (active) setError(error.response?.data?.message || "No se pudo cargar la prueba.");
      });
    return () => { active = false; };
  }, [id]);

  if (error) return <div className="p-6 text-black"><p role="alert">{error}</p><Link to="/tests">Volver a pruebas</Link></div>;
  if (!test) return <p className="p-6 text-black">Cargando prueba...</p>;

  return <TestDetailModal isOpen test={test} closeModal={() => navigate("/tests")} />;
}
