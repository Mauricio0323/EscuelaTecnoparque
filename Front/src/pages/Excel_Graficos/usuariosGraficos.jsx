import * as XLSX from "xlsx";

function exportUsersToExcel(users) {
  // Mapeamos los datos de `users` para que coincidan con los campos del modelo
  const worksheet = XLSX.utils.json_to_sheet(
    users.map((user) => ({
      "Nombre de usuario": user.username,
      "Correo electrónico": user.email,
      Rol: getRoleName(user.role),
      Empresa: user.companyRef?.name || "-",
      "Sede de empresa": user.companyRef?.headquarters || "-",
      "Contraseña por defecto": user.defaultPasswordSet ? "No" : "Sí",
      "Empleado asociado": user.peopleRef?.names || "-",
      "Fecha de creación": user.createdAt 
        ? new Date(user.createdAt).toLocaleDateString() 
        : "-",
      "Última actualización": user.updatedAt 
        ? new Date(user.updatedAt).toLocaleDateString() 
        : "-",
    }))
  );

  // Crear el libro de trabajo y agregar la hoja
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Usuarios");

  // Generar el archivo .xlsx y descargarlo
  XLSX.writeFile(workbook, "usuarios.xlsx");
}

// Función auxiliar para convertir el rol a un nombre legible
function getRoleName(role) {
  const roleNames = {
    admin: "Administrador",
    consultorEmpresa: "Consultor de Empresa",
    empleado: "Empleado",
  };
  return roleNames[role] || role;
}

export default exportUsersToExcel;