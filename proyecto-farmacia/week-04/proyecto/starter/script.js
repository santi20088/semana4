// ============================================
// SECCIÓN 1: Datos del dominio (Farmacia y Salud)
// ============================================

// TODO: Define el nombre de tu dominio
const DOMAIN_NAME = "Farmacia y Salud";

// Entidad principal: Un medicamento
// Incluimos espacios a propósito para probar el trim()
const rawEntityName = "   Paracetamol 500mg   ";

// Categoría del elemento
const entityCategory = "Analgésico y antipirético";

// Código identificador (Siguiendo el estándar de la farmacia)
const entityCode = "FAR-2026-DSR";

// Descripción corta para validar búsqueda
const entityDescription = "Medicamento utilizado para aliviar el dolor y la fiebre, recomendado para pacientes en tratamiento general de salud.";

// Dato numérico: Días de tratamiento recomendados
const mainValue = 5;

// Estado: ¿Está disponible en la farmacia?
const isActive = true;


// ============================================
// SECCIÓN 2: Transformaciones de string
// ============================================

// Limpia el nombre eliminando espacios innecesarios
const entityName = rawEntityName.trim();

// Nombre en mayúsculas para el título de la ficha
const entityNameUpper = entityName.toUpperCase();

// Nombre en minúsculas (útil para generar slugs o búsquedas)
const entityNameLower = entityName.toLowerCase();

// Extrae el prefijo del código (las primeras 3 letras: "FAR")
const codePrefix = entityCode.slice(0, 3);


// ============================================
// SECCIÓN 3: Validaciones con búsqueda
// ============================================

// Verifica si el código inicia con el prefijo "FAR"
const hasValidPrefix = entityCode.startsWith(codePrefix);

// Verifica si la descripción menciona la palabra "salud"
const descriptionIsRelevant = entityDescription.includes("salud");

// Verifica si el código termina con las siglas del autor "DSR"
const hasValidSuffix = entityCode.endsWith("DSR");


// ============================================
// SECCIÓN 4: Generación de la ficha principal
// ============================================

const separator = "=".repeat(50);
const subSeparator = "-".repeat(50);

const mainCard = `
${separator}
    ${DOMAIN_NAME.toUpperCase()} — CONTROL DE MEDICAMENTOS
${separator}
Medicamento: ${entityNameUpper}
Categoría:   ${entityCategory}
Identificador: ${entityCode}
Ref. Interna: ${codePrefix}
Días Tratamiento: ${mainValue}
Estado:      ${isActive ? "DISPONIBLE ✅" : "AGOTADO ❌"}

${subSeparator}
DESCRIPCIÓN:
${entityDescription}
${separator}
`;

console.log(mainCard);


// ============================================
// SECCIÓN 5: Validaciones en Consola
// ============================================

console.log("--- Reporte de Integridad de Datos ---");
console.log(`¿El prefijo '${codePrefix}' es correcto?: ${hasValidPrefix}`);
console.log(`¿El medicamento es relevante para salud?: ${descriptionIsRelevant}`);
console.log(`¿Contiene el sufijo 'DSR'?: ${hasValidSuffix}`);
console.log("");


// ============================================
// SECCIÓN 6: Mensaje de notificación corto
// ============================================

console.log("--- Notificación de Sistema ---");

const notification = `📢 Notificación: El medicamento "${entityName}" (${entityCode}) ha sido registrado exitosamente.`;
console.log(notification);
console.log("");