import { useState, useEffect } from "react";
import { useTests } from "../../context/TestsContext";
import { getPeopleByDocNumberRequest } from "../../api/people.js";
import { useNavigate } from "react-router-dom";
import {
  getMinnesotaScale,
  getPurdueScale,
  getReactionScale,
  getFingersScale,
  getStarsScale,
  getWireGameScale,
  getLumosityScale,
  getVisualAcuityCategory,
  getActivityJScale,
} from "../../utils/normalization.js";
import { toast } from "react-toastify";
const TestsFormPage = () => {
  const { createTests } = useTests();
  const [form, setForm] = useState({
    user: "",
    date: "",
    docnumber: "",
    names: "",
    company: "",
    dominanthand: "",
    observaciones: "",

    // Minnesota - subdocumento
    minnesota: {
      placement: { attempt1: "", attempt2: "", total: "", scale: "" },
      rotation: { attempt1: "", attempt2: "", total: "", scale: "" },
      displacement: { attempt1: "", attempt2: "", total: "", scale: "" },
    },

    // Purdue - subdocumento
    purdue: {
      dominantHand: { value: "", scale: "" },
      nonDominantHand: { value: "", scale: "" },
      bothHands: { value: "", scale: "" },
      assembly: { value: "", scale: "" },
    },

    // Stars - subdocumento
    stars: {
      time: { value: "", scale: "" },
      errorResults: { value: "", scale: "" },
    },

    // Wire Game - subdocumento
    wireGame: {
      time: "",
      errorsCount: "",
      scale: "",
    },

    // Ishihara - subdocumento
    ishihara: {
      normalVision: "",
      protanopia: "",
      deuteranopia: "",
      totalColorBlindness: "",
    },

    // Lumosity - subdocumento
    lumosity: {
      train: { value: "", scale: "" },
      seaMemory: { value: "", scale: "" },
      birds: { value: "", scale: "" },
    },

    // Visual Acuity - subdocumento
    visualAcuity: {
      value: "",
      category: "",
    },

    // Activity J - subdocumento
    activityJ: {
      value: "",
      scale: "",
    },

    // Fingers - subdocumento
    fingers: {
      time: "",
      scale: "",
    },

    reaction: {
      attempt1: "",
      attempt2: "",
      total: "",
      scale: "",
    },
  });

  const [searchId, setSearchId] = useState("");

  // Minnesota - Placement
  useEffect(() => {
    const attempt1 = parseFloat(form.minnesota.placement.attempt1) || 0;
    const attempt2 = parseFloat(form.minnesota.placement.attempt2) || 0;
    const total = attempt1 + attempt2;

    setForm((prevForm) => ({
      ...prevForm,
      minnesota: {
        ...prevForm.minnesota,
        placement: {
          ...prevForm.minnesota.placement,
          total: total.toString(),
          scale: getMinnesotaScale(total, "placement"),
        },
      },
    }));
  }, [form.minnesota.placement.attempt1, form.minnesota.placement.attempt2]);

  // Minnesota - Rotation
  useEffect(() => {
    const attempt1 = parseFloat(form.minnesota.rotation.attempt1) || 0;
    const attempt2 = parseFloat(form.minnesota.rotation.attempt2) || 0;
    const total = attempt1 + attempt2;

    setForm((prevForm) => ({
      ...prevForm,
      minnesota: {
        ...prevForm.minnesota,
        rotation: {
          ...prevForm.minnesota.rotation,
          total: total.toString(),
          scale: getMinnesotaScale(total, "rotation"),
        },
      },
    }));
  }, [form.minnesota.rotation.attempt1, form.minnesota.rotation.attempt2]);

  // Minnesota - Displacement
  useEffect(() => {
    const attempt1 = parseFloat(form.minnesota.displacement.attempt1) || 0;
    const attempt2 = parseFloat(form.minnesota.displacement.attempt2) || 0;
    const total = attempt1 + attempt2;

    setForm((prevForm) => ({
      ...prevForm,
      minnesota: {
        ...prevForm.minnesota,
        displacement: {
          ...prevForm.minnesota.displacement,
          total: total.toString(),
          scale: getMinnesotaScale(total, "displacement"),
        },
      },
    }));
  }, [
    form.minnesota.displacement.attempt1,
    form.minnesota.displacement.attempt2,
  ]);

  // ==================== PURDUE ====================
  // Purdue - Dominant Hand
  useEffect(() => {
    const value = parseFloat(form.purdue.dominantHand.value);

    if (isNaN(value) || form.purdue.dominantHand.value === "") {
      setForm((prevForm) => ({
        ...prevForm,
        purdue: {
          ...prevForm.purdue,
          dominantHand: {
            ...prevForm.purdue.dominantHand,
            scale: "NO APLICA",
          },
        },
      }));
    } else {
      setForm((prevForm) => ({
        ...prevForm,
        purdue: {
          ...prevForm.purdue,
          dominantHand: {
            ...prevForm.purdue.dominantHand,
            scale: getPurdueScale(value, "dominantHand"),
          },
        },
      }));
    }
  }, [form.purdue.dominantHand.value]);

  // Purdue - Non-Dominant Hand
  useEffect(() => {
    const value = parseFloat(form.purdue.nonDominantHand.value);

    if (isNaN(value) || form.purdue.nonDominantHand.value === "") {
      setForm((prevForm) => ({
        ...prevForm,
        purdue: {
          ...prevForm.purdue,
          nonDominantHand: {
            ...prevForm.purdue.nonDominantHand,
            scale: "NO APLICA",
          },
        },
      }));
    } else {
      setForm((prevForm) => ({
        ...prevForm,
        purdue: {
          ...prevForm.purdue,
          nonDominantHand: {
            ...prevForm.purdue.nonDominantHand,
            scale: getPurdueScale(value, "nonDominantHand"),
          },
        },
      }));
    }
  }, [form.purdue.nonDominantHand.value]);

  // Purdue - Both Hands
  useEffect(() => {
    const value = parseFloat(form.purdue.bothHands.value);

    if (isNaN(value) || form.purdue.bothHands.value === "") {
      setForm((prevForm) => ({
        ...prevForm,
        purdue: {
          ...prevForm.purdue,
          bothHands: {
            ...prevForm.purdue.bothHands,
            scale: "NO APLICA",
          },
        },
      }));
    } else {
      setForm((prevForm) => ({
        ...prevForm,
        purdue: {
          ...prevForm.purdue,
          bothHands: {
            ...prevForm.purdue.bothHands,
            scale: getPurdueScale(value, "bothHands"),
          },
        },
      }));
    }
  }, [form.purdue.bothHands.value]);

  // Purdue - Assembly
  useEffect(() => {
    const value = parseFloat(form.purdue.assembly.value);

    if (isNaN(value) || form.purdue.assembly.value === "") {
      setForm((prevForm) => ({
        ...prevForm,
        purdue: {
          ...prevForm.purdue,
          assembly: {
            ...prevForm.purdue.assembly,
            scale: "NO APLICA",
          },
        },
      }));
    } else {
      setForm((prevForm) => ({
        ...prevForm,
        purdue: {
          ...prevForm.purdue,
          assembly: {
            ...prevForm.purdue.assembly,
            scale: getPurdueScale(value, "assembly"),
          },
        },
      }));
    }
  }, [form.purdue.assembly.value]);

  // ==================== ACTIVITY J ====================
  useEffect(() => {
    const value = parseFloat(form.activityJ.value);

    if (isNaN(value) || form.activityJ.value === "") {
      setForm((prevForm) => ({
        ...prevForm,
        activityJ: {
          ...prevForm.activityJ,
          scale: "NO APLICA",
        },
      }));
    } else {
      setForm((prevForm) => ({
        ...prevForm,
        activityJ: {
          ...prevForm.activityJ,
          scale: getActivityJScale(value),
        },
      }));
    }
  }, [form.activityJ.value]);

  // ==================== REACTION ====================
  useEffect(() => {
    const attempt1 = parseFloat(form.reaction.attempt1);
    const attempt2 = parseFloat(form.reaction.attempt2);

    // 1. Verificar si AMBOS intentos son números válidos (no nulos ni NaN)
    const areAttemptsValid = !isNaN(attempt1) && !isNaN(attempt2);

    if (!areAttemptsValid) {
      // Si la entrada está incompleta o es inválida, limpiamos 'total' y 'scale'.
      setForm((prevForm) => ({
        ...prevForm,
        reaction: {
          ...prevForm.reaction,
          total: null,
          scale: "NO APLICA",
        },
      }));
      return;
    }

    // 2. Calcular el total como el promedio de los dos intentos
    const calculatedTotal = (attempt1 + attempt2) / 2;

    // 3. Calcular la escala usando el nuevo total
    const calculatedScale = getReactionScale(calculatedTotal);

    // 4. Actualizar el estado con los valores calculados
    setForm((prevForm) => ({
      ...prevForm,
      reaction: {
        ...prevForm.reaction,
        total: calculatedTotal,
        scale: calculatedScale,
      },
    }));

    // 5. El hook debe ejecutarse cuando cambie cualquiera de los dos intentos
  }, [form.reaction.attempt1, form.reaction.attempt2]);
  // ==================== FINGERS ====================
  useEffect(() => {
    const time = parseFloat(form.fingers.time);

    if (isNaN(time) || form.fingers.time === "") {
      setForm((prevForm) => ({
        ...prevForm,
        fingers: {
          ...prevForm.fingers,
          scale: "NO APLICA",
        },
      }));
    } else {
      setForm((prevForm) => ({
        ...prevForm,
        fingers: {
          ...prevForm.fingers,
          scale: getFingersScale(time),
        },
      }));
    }
  }, [form.fingers.time]);

  // ==================== STARS ====================
  // Stars - Time
  useEffect(() => {
    const time = parseFloat(form.stars.time.value);

    if (isNaN(time) || form.stars.time.value === "") {
      setForm((prevForm) => ({
        ...prevForm,
        stars: {
          ...prevForm.stars,
          time: {
            ...prevForm.stars.time,
            scale: "NO APLICA",
          },
        },
      }));
    } else {
      setForm((prevForm) => ({
        ...prevForm,
        stars: {
          ...prevForm.stars,
          time: {
            ...prevForm.stars.time,
            scale: getStarsScale(time, "time"),
          },
        },
      }));
    }
  }, [form.stars.time.value]);

  // Stars - Errors
  useEffect(() => {
    const errors = parseFloat(form.stars.errorResults.value);

    if (isNaN(errors) || form.stars.errorResults.value === "") {
      setForm((prevForm) => ({
        ...prevForm,
        stars: {
          ...prevForm.stars,
          errorResults: {
            ...prevForm.stars.errorResults,
            scale: "NO APLICA",
          },
        },
      }));
    } else {
      setForm((prevForm) => ({
        ...prevForm,
        stars: {
          ...prevForm.stars,
          errorResults: {
            ...prevForm.stars.errorResults,
            scale: getStarsScale(errors, "errorResults"),
          },
        },
      }));
    }
  }, [form.stars.errorResults.value]);

  // ==================== WIRE GAME ====================
  useEffect(() => {
    const time = parseFloat(form.wireGame.time);
    const errors = parseInt(form.wireGame.errorsCount, 10);

    // Si alguno de los valores no es número válido → reset
    if (
      isNaN(time) ||
      isNaN(errors) ||
      form.wireGame.time === "" ||
      form.wireGame.errorsCount === ""
    ) {
      setForm((prevForm) => ({
        ...prevForm,
        wireGame: {
          ...prevForm.wireGame,
          scale: "NO APLICA",
        },
      }));
      return; // para evitar que siga al else
    }

    // Si todo está OK → calcula la escala
    setForm((prevForm) => ({
      ...prevForm,
      wireGame: {
        ...prevForm.wireGame,
        scale: getWireGameScale(time, errors),
      },
    }));
  }, [form.wireGame.time, form.wireGame.errorsCount]);

  // ==================== LUMOSITY ====================
  // Lumosity - Train
  useEffect(() => {
    const value = parseFloat(form.lumosity.train.value);

    if (isNaN(value) || form.lumosity.train.value === "") {
      setForm((prevForm) => ({
        ...prevForm,
        lumosity: {
          ...prevForm.lumosity,
          train: {
            ...prevForm.lumosity.train,
            scale: "NO APLICA",
          },
        },
      }));
    } else {
      setForm((prevForm) => ({
        ...prevForm,
        lumosity: {
          ...prevForm.lumosity,
          train: {
            ...prevForm.lumosity.train,
            scale: getLumosityScale(value, "train"),
          },
        },
      }));
    }
  }, [form.lumosity.train.value]);

  // Lumosity - Sea Memory
  useEffect(() => {
    const value = parseFloat(form.lumosity.seaMemory.value);

    if (isNaN(value) || form.lumosity.seaMemory.value === "") {
      setForm((prevForm) => ({
        ...prevForm,
        lumosity: {
          ...prevForm.lumosity,
          seaMemory: {
            ...prevForm.lumosity.seaMemory,
            scale: "NO APLICA",
          },
        },
      }));
    } else {
      setForm((prevForm) => ({
        ...prevForm,
        lumosity: {
          ...prevForm.lumosity,
          seaMemory: {
            ...prevForm.lumosity.seaMemory,
            scale: getLumosityScale(value, "seaMemory"),
          },
        },
      }));
    }
  }, [form.lumosity.seaMemory.value]);

  // Lumosity - Birds
  useEffect(() => {
    const value = parseFloat(form.lumosity.birds.value);

    if (isNaN(value) || form.lumosity.birds.value === "") {
      setForm((prevForm) => ({
        ...prevForm,
        lumosity: {
          ...prevForm.lumosity,
          birds: {
            ...prevForm.lumosity.birds,
            scale: "NO APLICA",
          },
        },
      }));
    } else {
      setForm((prevForm) => ({
        ...prevForm,
        lumosity: {
          ...prevForm.lumosity,
          birds: {
            ...prevForm.lumosity.birds,
            scale: getLumosityScale(value, "birds"),
          },
        },
      }));
    }
  }, [form.lumosity.birds.value]);

  // ==================== VISUAL ACUITY ====================
  useEffect(() => {
    const snellenValue = form.visualAcuity.value;

    setForm((prevForm) => ({
      ...prevForm,
      visualAcuity: {
        ...prevForm.visualAcuity,
        category: snellenValue
          ? getVisualAcuityCategory(snellenValue)
          : "NO APLICA",
      },
    }));
  }, [form.visualAcuity.value]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    // Si el name contiene un punto, es un campo anidado
    if (name.includes(".")) {
      const keys = name.split(".");

      setForm((prevForm) => {
        const newForm = { ...prevForm };
        let current = newForm;

        // Navegar hasta el penúltimo nivel
        for (let i = 0; i < keys.length - 1; i++) {
          current[keys[i]] = { ...current[keys[i]] };
          current = current[keys[i]];
        }

        // Asignar el valor en el último nivel
        current[keys[keys.length - 1]] = value;

        return newForm;
      });
    } else {
      // Campo de nivel superior
      setForm((prevForm) => ({
        ...prevForm,
        [name]: value,
      }));
    }
  };

  const handleSearchInputChange = (e) => {
    setSearchId(e.target.value);
  };

  const navigate = useNavigate();

  const handleSearchPerson = async () => {
    try {
      const res = await getPeopleByDocNumberRequest(searchId);
      const people = res.data;

      if (!people) {
        toast.error("Persona no encontrada. Redirigiendo a crear nueva.");
        navigate("/add-people2");
        return;
      }

      setForm((prevForm) => ({
        ...prevForm,
        names: people.names || "",
        docnumber: people.docnumber || "",
        company: people.company ? people.company._id : "", //  aquí va el _id
        companyLabel: people.company
          ? `${people.company.name} - ${people.company.headquarters || ""}`
          : "-", // solo para mostrar
        dominanthand: people.dominanthand || "",
        user: people._id,
      }));

    } catch (error) {
      toast.error("Error al buscar la persona. Redirigiendo a crear nueva.");
      navigate("/add-people2");
    }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Crear el test con los datos (el backend ya maneja la normalización)
      await createTests(form);

      // Restablecer el formulario a su estado inicial con subdocumentos
      setForm({
        user: "",
        date: "",
        docnumber: "",
        names: "",
        company: "",
        dominanthand: "",

        minnesota: {
          placement: { attempt1: "", attempt2: "", total: "", scale: "" },
          rotation: { attempt1: "", attempt2: "", total: "", scale: "" },
          displacement: { attempt1: "", attempt2: "", total: "", scale: "" },
        },

        purdue: {
          dominantHand: { value: "", scale: "" },
          nonDominantHand: { value: "", scale: "" },
          bothHands: { value: "", scale: "" },
          assembly: { value: "", scale: "" },
        },

        stars: {
          time: { value: "", scale: "" },
          errorResults: { value: "", scale: "" },
        },

        wireGame: {
          time: "",
          errorsCount: "",
          scale: "",
        },

        ishihara: {
          normalVision: "",
          protanopia: "",
          deuteranopia: "",
          totalColorBlindness: "",
        },

        lumosity: {
          train: { value: "", scale: "" },
          seaMemory: { value: "", scale: "" },
          birds: { value: "", scale: "" },
        },

        visualAcuity: {
          value: "",
          category: "",
        },

        activityJ: {
          value: "",
          scale: "",
        },

        fingers: {
          time: "",
          scale: "",
        },

        reaction: {
          attempt1: "",
          attempt2: "",
          total: "",
          scale: "",
        },
      });


      // Limpiar el ID de búsqueda
      setSearchId("");

      // Redirigir a la página de tests
      toast.success("Test creado con éxito");
      navigate("/tests");
    } catch (error) {
      toast.error("Error al crear el test");
      console.error("Error al crear el test:", error);
    }
  };
  return (
    <div className="flex items-center justify-center my-2 px-4">
      <div className="bg-blueSena max-w-6xl w-full p-6 md:p-10 rounded-md">
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
            {/* Sección para búsqueda */}
            <div className="col-span-2">
              <h2 className="text-lg font-semibold">Ingrese Documento</h2>
              <input
                type="text"
                name="searchId"
                placeholder="Ingrese documento"
                value={searchId || ""}
                onChange={handleSearchInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
              <div className="flex col-span-1">
                <button
                  type="button"
                  onClick={handleSearchPerson}
                  className="px-4 py-2 bg-greenSena text-white rounded-md mt-2 w-1/2"
                >
                  Buscar
                </button>
              </div>
            </div>

            <div className="col-span-2">
              <h2 className="text-lg font-semibold">Fecha de prueba</h2>
              <input
                type="date"
                name="date"
                placeholder="Date"
                value={form.date || ""}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>

            <hr className="col-span-4 my-4" />

            <h1 className="col-span-4 text-center text-xl font-bold">
              INFORMACION DEL USUARIO
            </h1>

            <div className="col-span-1">
              <input
                type="text"
                name="names"
                placeholder="Nombre"
                value={form.names || ""}
                disabled
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <input
                type="text"
                name="docnumber"
                placeholder="Documento"
                value={form.docnumber || ""}
                disabled
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <input
                type="text"
                name="company"
                placeholder="Empresa"
                value={form.companyLabel || ""}
                disabled
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <input
                type="text"
                name="dominanthand"
                placeholder="Mano Dominante"
                value={form.dominanthand || ""}
                disabled
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>

            <hr className="col-span-4 my-4" />

            {/* ==================== MINNESOTA ==================== */}
            <h1 className="col-span-4 text-center text-xl font-bold">
              MINNESOTA
            </h1>

            <h2 className="col-span-4 text-lg font-semibold">COLOCACION</h2>
            <div className="col-span-1">
              <h2>Intento 1</h2>
              <input
                type="number"
                name="minnesota.placement.attempt1"
                placeholder="Tiempo 1"
                value={form.minnesota.placement.attempt1}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>Intento 2</h2>
              <input
                type="number"
                name="minnesota.placement.attempt2"
                placeholder="Tiempo 2"
                value={form.minnesota.placement.attempt2}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>Total</h2>
              <input
                type="text"
                name="minnesota.placement.total"
                placeholder="Total"
                value={form.minnesota.placement.total}
                readOnly
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>Escala</h2>
              <input
                type="text"
                name="minnesota.placement.scale"
                placeholder="Escala"
                value={form.minnesota.placement.scale}
                readOnly
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>

            <h2 className="col-span-4 text-lg font-semibold">ROTACION</h2>
            <div className="col-span-1">
              <h2>Intento 1</h2>
              <input
                type="number"
                name="minnesota.rotation.attempt1"
                placeholder="Tiempo 1"
                value={form.minnesota.rotation.attempt1}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>Intento 2</h2>
              <input
                type="number"
                name="minnesota.rotation.attempt2"
                placeholder="Tiempo 2"
                value={form.minnesota.rotation.attempt2}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>Total</h2>
              <input
                type="text"
                name="minnesota.rotation.total"
                placeholder="Total"
                value={form.minnesota.rotation.total}
                readOnly
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>Escala</h2>
              <input
                type="text"
                name="minnesota.rotation.scale"
                placeholder="Escala"
                value={form.minnesota.rotation.scale}
                readOnly
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>

            <h2 className="col-span-4 text-lg font-semibold">DESPLAZAMIENTO</h2>
            <div className="col-span-1">
              <h2>Intento 1</h2>
              <input
                type="number"
                name="minnesota.displacement.attempt1"
                placeholder="Tiempo 1"
                value={form.minnesota.displacement.attempt1}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>Intento 2</h2>
              <input
                type="number"
                name="minnesota.displacement.attempt2"
                placeholder="Tiempo 2"
                value={form.minnesota.displacement.attempt2}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>Total</h2>
              <input
                type="text"
                name="minnesota.displacement.total"
                placeholder="Total"
                value={form.minnesota.displacement.total}
                readOnly
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>Escala</h2>
              <input
                type="text"
                name="minnesota.displacement.scale"
                placeholder="Escala"
                value={form.minnesota.displacement.scale}
                readOnly
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>

            <hr className="col-span-4 my-4" />

            {/* ==================== PURDUE ==================== */}
            <h1 className="col-span-4 text-center text-xl font-bold">PURDUE</h1>

            <h2 className="col-span-2 text-lg font-semibold">MANO DOMINANTE</h2>
            <h2 className="col-span-2 text-lg font-semibold">
              MANO NO DOMINANTE
            </h2>
            <div className="col-span-1">
              <h2>Valor</h2>
              <input
                type="number"
                name="purdue.dominantHand.value"
                placeholder="Valor"
                value={form.purdue.dominantHand.value}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>Escala</h2>
              <input
                type="text"
                name="purdue.dominantHand.scale"
                placeholder="Escala"
                value={form.purdue.dominantHand.scale}
                readOnly
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>

            <div className="col-span-1">
              <h2>Valor</h2>
              <input
                type="number"
                name="purdue.nonDominantHand.value"
                placeholder="Valor"
                value={form.purdue.nonDominantHand.value}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>Escala</h2>
              <input
                type="text"
                name="purdue.nonDominantHand.scale"
                placeholder="Escala"
                value={form.purdue.nonDominantHand.scale}
                readOnly
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>

            <h2 className="col-span-2 text-lg font-semibold">AMBAS MANOS</h2>
            <h2 className="col-span-2 text-lg font-semibold">ENSAMBLE</h2>
            <div className="col-span-1">
              <h2>Valor</h2>
              <input
                type="number"
                name="purdue.bothHands.value"
                placeholder="Valor"
                value={form.purdue.bothHands.value}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>Escala</h2>
              <input
                type="text"
                name="purdue.bothHands.scale"
                placeholder="Escala"
                value={form.purdue.bothHands.scale}
                readOnly
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>Valor</h2>
              <input
                type="number"
                name="purdue.assembly.value"
                placeholder="Valor"
                value={form.purdue.assembly.value}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>Escala</h2>
              <input
                type="text"
                name="purdue.assembly.scale"
                placeholder="Escala"
                value={form.purdue.assembly.scale}
                readOnly
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>

            <hr className="col-span-4 my-4" />

            {/* ==================== ACTIVITY J ==================== */}
            <h1 className="col-span-4 text-center text-xl font-bold">
              TEST DE JUICIO DE ACTIVIDAD
            </h1>
            <h2 className="col-span-4 text-lg font-semibold">CON DISTRACTOR</h2>
            <div className="col-span-2">
              <h2>Aciertos</h2>
              <input
                type="number"
                name="activityJ.value"
                placeholder="Aciertos"
                value={form.activityJ.value}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-2">
              <h2>Escala</h2>
              <input
                type="text"
                name="activityJ.scale"
                placeholder="Escala"
                value={form.activityJ.scale}
                readOnly
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>

            <hr className="col-span-4 my-4" />

            {/* ==================== REACTION ==================== */}
            <h1 className="col-span-4 text-center text-xl font-bold">
              TEST DE REACCION (VISION PERIFERICA)
            </h1>

            {/* --- FILA DE ENTRADA DE DATOS Y RESULTADOS --- */}
            {/* Intento 1 */}
            <div className="col-span-1">
              <h2>Intento 1 (Aciertos)</h2>
              <input
                type="number"
                // EL CAMBIO: Usamos 'reaction.attempt1'
                name="reaction.attempt1"
                placeholder="Intento 1"
                value={form.reaction.attempt1}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>

            {/* Intento 2 */}
            <div className="col-span-1">
              <h2>Intento 2 (Aciertos)</h2>
              <input
                type="number"
                // EL CAMBIO: Usamos 'reaction.attempt2'
                name="reaction.attempt2"
                placeholder="Intento 2"
                value={form.reaction.attempt2}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>

            {/* Total (Promedio) - Campo de solo lectura */}
            <div className="col-span-1">
              <h2>Total (Promedio)</h2>
              <input
                type="number"
                // EL CAMBIO: Usamos 'reaction.total' para mostrar el resultado calculado
                name="reaction.total"
                placeholder="Total"
                value={form.reaction.total}
                readOnly
                className="w-full bg-gray-200 text-black px-4 py-2 rounded-md my-2"
              />
            </div>

            {/* Escala - Campo de solo lectura */}
            <div className="col-span-1">
              <h2>Escala</h2>
              <input
                type="text"
                name="reaction.scale"
                placeholder="Escala"
                value={form.reaction.scale}
                readOnly
                className="w-full bg-gray-200 text-black px-4 py-2 rounded-md my-2"
              />
            </div>

            <hr className="col-span-4 my-4" />

            {/* ==================== STARS ==================== */}
            <h1 className="col-span-4 text-center text-xl font-bold">
              TEST DE ESTRELLA
            </h1>
            <h2 className="col-span-2 text-lg font-semibold">TIEMPO (seg)</h2>
            <h2 className="col-span-2 text-lg font-semibold">
              ERRORES (toques)
            </h2>
            <div className="col-span-1">
              <h2>Valor</h2>
              <input
                type="number"
                name="stars.time.value"
                placeholder="Tiempo"
                value={form.stars.time.value}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>Escala</h2>
              <input
                type="text"
                name="stars.time.scale"
                placeholder="Escala"
                value={form.stars.time.scale}
                readOnly
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>Valor</h2>
              <input
                type="number"
                name="stars.errorResults.value"
                placeholder="Errores"
                value={form.stars.errorResults.value}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>Escala</h2>
              <input
                type="text"
                name="stars.errorResults.scale"
                placeholder="Escala"
                value={form.stars.errorResults.scale}
                readOnly
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>

            <hr className="col-span-4 my-4" />

            {/* ==================== WIRE GAME ==================== */}
            <h1 className="col-span-4 text-center text-xl font-bold">
              WIRE GAME
            </h1>
            <div className="col-span-1">
              <h2>Tiempo (Seg)</h2>
              <input
                type="number"
                name="wireGame.time"
                placeholder="Tiempo"
                value={form.wireGame.time}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>Errores</h2>
              <input
                type="number"
                name="wireGame.errorsCount"
                placeholder="Errores"
                value={form.wireGame.errorsCount}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-2">
              <h2>Nivel</h2>
              <input
                type="text"
                name="wireGame.scale"
                placeholder="Nivel"
                value={form.wireGame.scale}
                readOnly
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>

            <hr className="col-span-4 my-4" />

            {/* ==================== VISUAL ACUITY ==================== */}
            <h1 className="col-span-4 text-center text-xl font-bold">
              AGUDEZA VISUAL
            </h1>
            <div className="col-span-2">
              <h2>Línea de Snellen</h2>
              <select
                name="visualAcuity.value"
                value={form.visualAcuity.value}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              >
                <option value="">Selecciona una opción</option>
                <option value="20/200">20/200</option>
                <option value="20/100">20/100</option>
                <option value="20/70">20/70</option>
                <option value="20/50">20/50</option>
                <option value="20/40">20/40</option>
                <option value="20/30">20/30</option>
                <option value="20/25">20/25</option>
                <option value="20/20">20/20</option>
                <option value="20/15">20/15</option>
                <option value="20/12">20/12</option>
                <option value="20/10">20/10</option>
              </select>
            </div>
            <div className="col-span-2">
              <h2>Categoría</h2>
              <input
                type="text"
                name="visualAcuity.category"
                placeholder="Categoría"
                value={form.visualAcuity.category}
                readOnly
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>

            <hr className="col-span-4 my-4" />

            {/* ==================== FINGERS ==================== */}
            <h1 className="col-span-4 text-center text-xl font-bold">DEDOS</h1>
            <div className="col-span-2">
              <h2>Tiempo</h2>
              <input
                type="number"
                name="fingers.time"
                placeholder="Tiempo"
                value={form.fingers.time}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-2">
              <h2>Nivel</h2>
              <input
                type="text"
                name="fingers.scale"
                placeholder="Escala"
                value={form.fingers.scale}
                readOnly
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>

            <hr className="col-span-4 my-4" />

            {/* ==================== ISHIHARA ==================== */}
            <h1 className="col-span-4 text-center text-xl font-bold">
              TEST DE ISHIHARA (DALTONISMO)
            </h1>
            <div className="col-span-1">
              <h2>% Visión Normal</h2>
              <input
                type="number"
                name="ishihara.normalVision"
                placeholder="% Visión Normal"
                value={form.ishihara.normalVision}
                onChange={handleInputChange}
                min="0"
                max="100"
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>% Protanopia</h2>
              <input
                type="number"
                name="ishihara.protanopia"
                placeholder="% Protanopia"
                value={form.ishihara.protanopia}
                onChange={handleInputChange}
                min="0"
                max="100"
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>% Deuteranopia</h2>
              <input
                type="number"
                name="ishihara.deuteranopia"
                placeholder="% Deuteranopia"
                value={form.ishihara.deuteranopia}
                onChange={handleInputChange}
                min="0"
                max="100"
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>% Total Daltonismo</h2>
              <input
                type="number"
                name="ishihara.totalColorBlindness"
                placeholder="% Total Daltonismo"
                value={form.ishihara.totalColorBlindness}
                onChange={handleInputChange}
                min="0"
                max="100"
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>

            <hr className="col-span-4 my-4" />

            {/* ==================== LUMOSITY ==================== */}
            <h1 className="col-span-4 text-center text-xl font-bold">
              LUMOSITY
            </h1>
            <h2 className="col-span-2 text-lg font-semibold">TREN</h2>
            <h2 className="col-span-2 text-lg font-semibold">
              MEMORIAS DEL MAR
            </h2>
            <div className="col-span-1">
              <h2>Puntos</h2>
              <input
                type="number"
                name="lumosity.train.value"
                placeholder="Puntos"
                value={form.lumosity.train.value}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>Nivel</h2>
              <input
                type="text"
                name="lumosity.train.scale"
                placeholder="Nivel"
                value={form.lumosity.train.scale}
                readOnly
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>Puntos</h2>
              <input
                type="number"
                name="lumosity.seaMemory.value"
                placeholder="Puntos"
                value={form.lumosity.seaMemory.value}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-1">
              <h2>Nivel</h2>
              <input
                type="text"
                name="lumosity.seaMemory.scale"
                placeholder="Nivel"
                value={form.lumosity.seaMemory.scale}
                readOnly
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <h2 className="col-span-4 text-lg font-semibold">AVES</h2>
            <div className="col-span-2">
              <h2>Puntos</h2>
              <input
                type="number"
                name="lumosity.birds.value"
                placeholder="Puntos"
                value={form.lumosity.birds.value}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>
            <div className="col-span-2">
              <h2>Nivel</h2>
              <input
                type="text"
                name="lumosity.birds.scale"
                placeholder="Nivel"
                value={form.lumosity.birds.scale}
                readOnly
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2"
              />
            </div>

            <hr className="col-span-4 my-4" />
            <h1 className="col-span-4 text-center text-xl font-bold">
              OBSERVACIONES
            </h1>
            <div className="col-span-4">
              <h2>Comentarios</h2>
              <textarea
                name="observaciones"
                rows="4"
                placeholder="Ingrese cualquier observación relevante sobre el evaluado o las pruebas..."
                value={form.observaciones}
                onChange={handleInputChange}
                className="w-full bg-white text-black px-4 py-2 rounded-md my-2 resize-none" // `resize-none` de Tailwind para evitar redimensionamiento
              />
            </div>

            <div className="flex justify-center col-span-4">
              <button
                type="submit"
                className="px-4 py-2 bg-ester text-white rounded-md mt-4"
              >
                Crear Prueba
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TestsFormPage;
