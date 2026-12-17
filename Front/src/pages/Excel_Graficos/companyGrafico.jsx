import * as XLSX from "xlsx";

/**
 * Exporta un array de objetos de empresas a un archivo Excel.
 * @param {Array} companies - La lista de empresas a exportar.
 */
function exportCompanyToExcel(companies) {
  // Mapeamos los datos de `companies` para crear las columnas del Excel
  const worksheet = XLSX.utils.json_to_sheet(
    companies.map((company) => ({
      "Empresa": company.name || "-",
      "sede": company.headquarters || "-",
      "Código de Acceso": company.companyAccessCode,
      "Email de Contacto": company.contactEmail,
      "Teléfono de Contacto": company.contactPhone,
      Dirección: company.address,
      Descripción: company.description,
      Validada: company.isValidated ? "Sí" : "No",
      "Fecha de Creación": new Date(company.createdAt).toLocaleDateString(
        "es-CO"
      ),
      "Última Actualización": new Date(company.updatedAt).toLocaleDateString(
        "es-CO"
      ),
    }))
  );

  // Crear el libro de trabajo y agregar la hoja
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Empresas");

  // Generar el archivo .xlsx y descargarlo
  XLSX.writeFile(workbook, "empresas.xlsx");
}

export default exportCompanyToExcel;
