// ============================================
// PROYECTO SEMANA 02: Ficha de Datos del Dominio
// Dominio: Farmacia y Salud
// Autor: Daniel Santiago Rodríguez Cardozo
// ============================================

// ============================================
// SECCIÓN 1: DATOS PRINCIPALES
// ============================================

const DOMAIN_NAME = "Farmacia y Salud";

const itemName = "Ibuprofeno 400mg";

const itemCategory = "Antiinflamatorio y analgésico";

const itemQuantity = 80; // cantidad en stock

const isItemAvailable = true; // disponible en la farmacia

const expirationDate = null; // fecha aún no asignada


// ============================================
// SECCIÓN 2: MOSTRAR FICHA DE DATOS
// ============================================
console.log("===========================");
console.log(`FICHA DE DATOS: ${DOMAIN_NAME}`);
console.log("===========================");
console.log("");

console.log(`Nombre:     ${itemName}`);
console.log(`Categoría:  ${itemCategory}`);
console.log(`Cantidad:   ${itemQuantity}`);
console.log(`Disponible: ${isItemAvailable}`);

console.log("");


// ============================================
// SECCIÓN 3: VERIFICACIÓN DE TIPOS CON typeof
// ============================================
console.log("--- Tipos de datos ---");

console.log("typeof itemName:     ", typeof itemName);
console.log("typeof itemQuantity: ", typeof itemQuantity);
console.log("typeof isItemAvailable:", typeof isItemAvailable);

console.log("");


// ============================================
// SECCIÓN 4: CONVERSIONES EXPLÍCITAS
// ============================================
console.log("--- Conversiones ---");

// Convertir número a texto
const quantityAsText = String(itemQuantity);

console.log("Cantidad como texto:", quantityAsText);
console.log("typeof (convertido):", typeof quantityAsText);

console.log("");


// ============================================
// SECCIÓN 5: VALOR NULL
// ============================================
console.log("--- Valor nulo ---");

console.log("Fecha de vencimiento:", expirationDate);
console.log("typeof null:", typeof expirationDate);
console.log("¿Es null?:", expirationDate === null);

console.log("");


// ============================================
// CIERRE
// ============================================
console.log("===========================");
console.log("FIN DE FICHA");
console.log("===========================");