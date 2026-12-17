import { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { analyzeTestRequest } from "../api/test.js";

function ProfessionRecommendation({ testId }) {
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const fetchRecommendations = async () => {
      try {
        const res = await analyzeTestRequest(testId);
        if (isMounted) setRecommendations(res.data);
      } catch (err) {
        if (isMounted) setError("No se pudieron cargar las recomendaciones.");
        console.error(err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchRecommendations();
    return () => {
      isMounted = false;
    };
  }, [testId]);

  if (loading)
    return <p className="text-gray-600">Cargando recomendaciones...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!recommendations?.recommendedProfessions?.length)
    return (
      <p className="text-gray-500">
        No se encontraron profesiones recomendadas para este test.
      </p>
    );

  const { recommendedProfessions, bestTestFields } =
    recommendations;

  return (
    <div className="bg-white border border-gray-100 rounded-lg p-4 w-full max-w-3xl mx-auto shadow-md text-black">
      <h3 className="font-bold text-xl mb-3 text-center">
        Profesiones Recomendadas
      </h3>

      <p className="mb-1 p-2">
        <strong>Mejores prueba(s):</strong> {bestTestFields.join(", ")}
      </p>

      <ul className="list-disc pl-5 space-y-2">
        {recommendedProfessions.map((profession) => (
          <li
            key={profession._id}
            className="bg-gray-50 border border-gray-200 rounded-md p-2 text-sm"
          >
            <strong className="text-blueSena">{profession.name}</strong>:{" "}
            {profession.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

ProfessionRecommendation.propTypes = {
  testId: PropTypes.string.isRequired,
};

export default ProfessionRecommendation;
