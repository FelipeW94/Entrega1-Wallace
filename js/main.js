// Array que contiene los productos disponibles en el simulador
// Cada producto tiene un id, nombre y precio
const productos = [
    { id: "1", nombre: "Mouse", precio: 20 },
    { id: "2", nombre: "Teclado", precio: 35 },
    { id: "3", nombre: "Monitor", precio: 200 }
];

// Función que solicita el nombre del usuario
// Se repite hasta que el usuario ingrese un valor válido
function pedirNombre() {
    let nombre = "";

    while (!nombre) {
        nombre = prompt("Ingresa tu nombre:");

        if (nombre === null || nombre.trim() === "") {
            alert("Debes ingresar un nombre válido.");
            nombre = "";
        } else {
            nombre = nombre.trim();
        }
    }

    return nombre;
}


// Función que solicita la edad del usuario
// Se valida que sea un número mayor a 0
function pedirEdad() {
    let edad = 0;

    while (!edad || isNaN(edad) || edad <= 0) {
        edad = parseInt(prompt("Ingresa tu edad:"));

        if (isNaN(edad) || edad <= 0) {
            alert("Debes ingresar una edad válida.");
        }
    }

    return edad;
}


// Función que verifica si el usuario es mayor de edad
// Devuelve true si puede continuar o false si no puede comprar
function verificarEdad(nombre, edad) {
    if (edad >= 18) {
        alert("Hola " + nombre + "\nEres mayor de edad. Puedes continuar.");
        console.log(nombre + " es mayor de edad");
        return true;
    } else {
        alert("Hola " + nombre + "\nEres menor de edad. No puedes realizar compras.");
        console.log(nombre + " es menor de edad");
        return false;
    }
}


// Función que permite al usuario elegir un producto
// El ciclo se repite hasta que ingrese una opción válida
function elegirProducto() {
    let opcion = "";

    while (opcion !== "1" && opcion !== "2" && opcion !== "3") {
        opcion = prompt(
            "Elige el producto que deseas comprar:\n\n" +
            "1 - Mouse (USD 20)\n" +
            "2 - Teclado (USD 35)\n" +
            "3 - Monitor (USD 200)\n\n" +
            "Escribe el número del producto:"
        );

        if (opcion !== "1" && opcion !== "2" && opcion !== "3") {
            alert("Opción no válida. Intenta nuevamente.");
        }
    }

    return opcion;
}


// Función que busca el producto elegido dentro del array de productos
// Recorre el array hasta encontrar el producto con el id seleccionado
function obtenerProducto(opcion) {
    for (let i = 0; i < productos.length; i++) {
        if (productos[i].id === opcion) {
            return productos[i];
        }
    }
}


// Función que calcula el total de la compra
// Recorre el carrito y suma los precios de los productos
function calcularTotal(carrito) {
    let total = 0;

    for (let i = 0; i < carrito.length; i++) {
        total += carrito[i].precio;
    }

    return total;
}

// Función que muestra el resumen final de la compra
// Se listan los productos comprados y el total final
function mostrarResumen(carrito, total, nombre) {
    let resumen = "Resumen de compra de " + nombre + ":\n\n";

    for (let i = 0; i < carrito.length; i++) {
        resumen += "- " + carrito[i].nombre + " (USD " + carrito[i].precio + ")\n";
    }

    resumen += "\nTotal de la compra: USD " + total;

    alert(resumen);
    console.log(resumen);
}


// Función que controla todo el flujo del simulador
// Ejecuta las funciones de entrada, procesamiento y salida
function iniciarSimulador() {

    // Se solicitan los datos del usuario
    let nombreUsuario = pedirNombre();
    let edadUsuario = pedirEdad();

    // Se verifica si puede continuar
    let accesoPermitido = verificarEdad(nombreUsuario, edadUsuario);

    // Si es menor de edad el simulador termina
    if (!accesoPermitido) {
        alert("El simulador finalizará.");
        return;
    }

    let continuar = true;
    let carrito = [];

    // Ciclo que permite comprar varios productos
    while (continuar) {

        // Se elige el producto
        let opcionElegida = elegirProducto();
        let productoElegido = obtenerProducto(opcionElegida);

        // Confirmación de compra
        let confirmarCompra = confirm(
            "Elegiste: " + productoElegido.nombre +
            "\nPrecio: USD " + productoElegido.precio +
            "\n\n¿Confirmar compra?"
        );

        if (confirmarCompra) {

            // Se agrega el producto al carrito
            carrito.push(productoElegido);

            alert("Producto agregado al carrito.");
            console.log("Compra confirmada: " + productoElegido.nombre);

        } else {

            alert("Compra cancelada.");
            console.log("Compra cancelada: " + productoElegido.nombre);
        }

        // Pregunta si desea seguir comprando
        continuar = confirm("¿Deseas comprar otro producto?");
    }

    // Si hay productos en el carrito se muestra el resumen
    if (carrito.length > 0) {
        let total = calcularTotal(carrito);
        mostrarResumen(carrito, total, nombreUsuario);
    } else {
        alert("No compraste ningún producto.");
        console.log("El usuario no realizó compras");
    }

    alert("Gracias por usar el simulador.");
}


// Función que reinicia el simulador recargando la página
function reiniciarSimulador() {
    location.reload();
}


// Se ejecuta el simulador al cargar la página
iniciarSimulador();