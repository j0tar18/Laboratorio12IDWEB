/*3. Crea una función esPar(num) que devuelva true si el número es par*/

const exc3 = () => {
    const esPar = (a) => a % 2 === 0;
    return esPar;
}

// Ejecución
const esPar = exc3();

console.log("=== EJERCICIO 3 ===");
console.log(esPar(4));
console.log(esPar(7)); 
console.log(esPar(0));

/*4. Crea una función areaRectangulo(base, altura) que retorne el área*/

const exc4 = () => {
    const areaRectangulo = (base, altura) => base * altura;
    return areaRectangulo;
}

// Ejecución
const areaRectangulo = exc4();

console.log("\n=== EJERCICIO 4 ===");
console.log(areaRectangulo(5, 3)); 
console.log(areaRectangulo(10, 2));

/*5. Crea una función esMultiplo(a, b) que indique si a es múltiplo de b*/

const exc5 = () => {
    const esMultiplo = (a, b) => a % b === 0;
    return esMultiplo;
}

// Ejecución
const esMultiplo = exc5();

console.log("\n=== EJERCICIO 5 ===");
console.log(esMultiplo(10, 5));
console.log(esMultiplo(15, 4));
console.log(esMultiplo(20, 10));

/*6. Crea una función mayorDeTres(a, b, c) que devuelva el mayor número*/

const exc6 = () => {
    const mayorDeTres = (a, b, c) => Math.max(a, b, c);
    return mayorDeTres;
}

// Ejecución
const mayorDeTres = exc6();

console.log("\n=== EJERCICIO 6 ===");
console.log(mayorDeTres(5, 10, 3));
console.log(mayorDeTres(8, 2, 15));
console.log(mayorDeTres(7, 7, 4));

/*7. Crea una función expresada promedio que reciba 3 notas y retorne su promedio*/

const exc7 = () => {
    const promedio = function(nota1, nota2, nota3) {
        return (nota1 + nota2 + nota3) / 3;
    }

    return promedio;
}

// Ejecución
const promedio = exc7();

console.log("\n=== EJERCICIO 7 ===");
console.log(promedio(15, 18, 12));
console.log(promedio(20, 16, 18));

/*8. Crea una función expresada convertirAMayusculas que reciba un texto y lo devuelva en mayúsculas*/

const exc8 = () => {
    const convertirAMayusculas = function(texto) {
        return texto.toUpperCase();
    }

    return convertirAMayusculas;
}

// Ejecución
const convertirAMayusculas = exc8();

console.log("\n=== EJERCICIO 8 ===");
console.log(convertirAMayusculas("hola mundo"));
console.log(convertirAMayusculas("javascript"));

/*9. Crea una función expresada calcularDescuento(precio, porcentaje)*/

const exc9 = () => {
    const calcularDescuento = function(precio, porcentaje) {
        return precio - (precio * porcentaje / 100);
    }

    return calcularDescuento;
}

// Ejecución
const calcularDescuento = exc9();

console.log("\n=== EJERCICIO 9 ===");
console.log(calcularDescuento(100, 20));
console.log(calcularDescuento(250, 10));
console.log(calcularDescuento(50, 50));

/*10. Crea una función flecha saludo que reciba un nombre y devuelva un mensaje*/

const exc10 = () => {
    const saludo = (nombre) => `Hola ${nombre}`;
    return saludo;
}

// Ejecución
const saludo = exc10();

console.log("\n=== EJERCICIO 10 ===");
console.log(saludo("Ana"));
console.log(saludo("Carlos"));

/*11. Crea una función flecha esPositivo que indique si un número es mayor a 0*/

const exc11 = () => {
    const esPositivo = (numero) => numero > 0;
    return esPositivo;
}

// Ejecución
const esPositivo = exc11();

console.log("\n=== EJERCICIO 11 ===");
console.log(esPositivo(5));
console.log(esPositivo(-3));
console.log(esPositivo(0));

/*12. Crea una función flecha componerTransformaciones que reciba dos funciones flecha de texto, y devuelva una nueva función flecha que aplique ambas en secuencia al texto ingresado. Para mayúsculas (convierte todo el parámetro en mayúsculas) y la otra agregarSigno (aumenta "!" al final del parámetro). console.log(transformar("hola")); // "HOLA!"*/

const exc12 = () => {
    const componerTransformaciones = (fn1, fn2) => texto => fn2(fn1(texto));
    const mayusculas = (texto) => texto.toUpperCase();
    const agregarSigno = (texto) => texto + "!";
    const transformar = componerTransformaciones(mayusculas, agregarSigno);
    
    return { componerTransformaciones, mayusculas, agregarSigno, transformar };
}

// Ejecución
const { transformar } = exc12();

console.log("\n=== EJERCICIO 12 ===");
console.log(transformar("hola"));
console.log(transformar("javascript"));
console.log(transformar("bienvenido"));

/*13. Crea una función procesarTexto que tenga una función interna limpiarEspacios y otra contarPalabras*/

const exc13 = () => {
    const procesarTexto = (texto) => {
        const limpiarEspacios = (str) => str.trim().replace(/\s+/g, ' ');
        const contarPalabras = (str) => str ? str.split(' ').length : 0;
        const limpio = limpiarEspacios(texto);
        
        return `Texto limpio: "${limpio}", Palabras: ${contarPalabras(limpio)}`;
    };

    return procesarTexto;
}

// Ejecución
const procesarTexto = exc13();

console.log("\n=== EJERCICIO 13 ===");
console.log(procesarTexto("  hola   mundo   "));
console.log(procesarTexto("   JavaScript  es   genial  ")); 

/*14. Crea una función operacionesMatematicas() que internamente defina sumar, restar, multiplicar y dividir, sólo usando closures y funciones flecha*/

const exc14 = () => {
    const operacionesMatematicas = (a, b) => {
        const sumar = () => a + b;
        const restar = () => a - b;
        const multiplicar = () => a * b;
        const dividir = () => a / b;
        
        return {sumar, restar, multiplicar, dividir};
    };

    return operacionesMatematicas;
}

// Ejecución
const operacionesMatematicas = exc14();
const ops = operacionesMatematicas(10, 5);

console.log("\n=== EJERCICIO 14 ===");
console.log(ops.sumar());
console.log(ops.restar());
console.log(ops.multiplicar());
console.log(ops.dividir());

/*15. Crea una función crearContador() que guarde un valor inicial y devuelva funciones para incrementar() y resetear()*/

const exc15 = () => {
    const crearContador = (a) => {
        let valor = a;

        const incrementar = () => ++valor;
        const resetear = () => valor = a;
        
        return {incrementar, resetear};
    }

    return crearContador;
}

// Ejecución
const crearContador = exc15();
const contador = crearContador(5);

console.log("\n=== EJERCICIO 15 ===");
console.log(contador.incrementar());
console.log(contador.incrementar());
console.log(contador.incrementar());
console.log(contador.resetear());
console.log(contador.incrementar());

/*16. Crea una función acumulador(valorInicial) que devuelva una función para sumar nuevos valores*/

const exc16 = () => {
    const acumulador = (valorInicial) => (num) => valorInicial += num;
    return acumulador;
}

// Ejecución
const acumulador = exc16();
const suma = acumulador(0);

console.log("\n=== EJERCICIO 16 ===");
console.log(suma(5));
console.log(suma(10));
console.log(suma(3));
console.log(suma(7));

/*17. Crea la función saludo(nombre = "Amigo") que devuelva un mensaje*/

const exc17 = () => {
    const saludo = (nombre = "Amigo") => `Hola ${nombre}`;
    return saludo;
}

// Ejecución
const saludoDefault = exc17();

console.log("\n=== EJERCICIO 17 ===");
console.log(saludoDefault("María"));
console.log(saludoDefault());

/*18. Crea una función media(...numeros) que calcule el promedio usando el operador rest*/

const exc18 = () => {
    const media = (...numeros) => {
        if (numeros.length === 0) return 0;

        let suma = 0;
        for (let n of numeros) { suma += n };

        return suma / numeros.length;
    }

    return media;
}

// Ejecución
const media = exc18();

console.log("\n=== EJERCICIO 18 ===");
console.log(media(5, 10, 15));
console.log(media(2, 4, 6, 8));
console.log(media(100));
console.log(media());

/*19. Crea mostrarDatos(nombre, edad, ...hobbies) que muestre todos los datos*/

const exc19 = () => {
    const mostrarDatos = (nombre, edad, ...hobbies) => {
        let resultado = `Nombre: ${nombre}\nEdad: ${edad}`;

        if (hobbies.length > 0) {
            resultado += `\nHobbies:\n\t${hobbies.join('\n\t')}`;
        }

        return resultado;
    }

    return mostrarDatos;
}

// Ejecución
const mostrarDatos = exc19();

console.log("\n=== EJERCICIO 19 ===");
console.log(mostrarDatos("Juan", 25, "fútbol", "lectura", "programación"));
console.log("\n");
console.log(mostrarDatos("Ana", 30));

/*20. Crea una función ejecutarOperacion(fn, x, y) donde fn sea una función aritmética*/

const exc20 = () => {
    const ejecutarOperacion = (fn, x, y) => fn(x, y);
    
    const operaciones = {
        sumar: (x, y) => x + y,
        restar: (x, y) => x - y,
        multiplicar: (x, y) => x * y,
        dividir: (x, y) => x / y
    };
    
    return { ejecutarOperacion, operaciones };
}

// Ejecución
const { ejecutarOperacion, operaciones } = exc20();

console.log("\n=== EJERCICIO 20 ===");
console.log(ejecutarOperacion(operaciones.sumar, 10, 5));
console.log(ejecutarOperacion(operaciones.restar, 10, 5));
console.log(ejecutarOperacion(operaciones.multiplicar, 10, 5));
console.log(ejecutarOperacion(operaciones.dividir, 10, 5));

/*21. Crea una función filtrarArreglo(arr, callback) que devuelva los elementos que cumplan la condición del callback*/

const exc21 = () => {
    const filtrarArreglo = (arr, callback) => arr.filter(callback);

    return filtrarArreglo;
}

// Ejecución
const filtrarArreglo = exc21();

console.log("\n=== EJERCICIO 21 ===");
console.log(filtrarArreglo([1, 2, 3, 4, 5, 6], num => num % 2 !== 0));
console.log(filtrarArreglo([10, 15, 20, 25], num => num > 15));
console.log(filtrarArreglo([2, 4, 6, 8], num => num % 2 === 0));

/*22. Simula una función descargarArchivo(url, callback) que muestre "Descargando..." y luego llame al callback para mostrar "Descarga completa de [url]"*/

const exc22 = () => {
    const descargarArchivo = (url, callback) => {
        console.log("Descargando...");
        callback(url);
    }
    
    const descargaCompleta = (url) => {
        console.log(`Descarga completa de ${url}`);
    }
    
    return { descargarArchivo, descargaCompleta };
}

// Ejecución
const { descargarArchivo, descargaCompleta } = exc22();

console.log("\n=== EJERCICIO 22 ===");
descargarArchivo("archivo.pdf", descargaCompleta);


/*23. Recursividad pura — Potencia sin ** ni Math.pow()
Crea una función recursiva potencia(base, exponente) que calcule base elevado a exponente solo con multiplicaciones y
recursión. No uses bucles ni estructuras de datos*/

const exc23 = () => {
    const potencia = (base, exponente) => {
        if (base === 0 && exponente === 0) return undefined;
        if (exponente === 0) return 1;
        if (exponente === 1) return base;

        if (exponente > 0) {
            return base * potencia(base, exponente - 1);
        } else {
            return 1 / potencia(base, -exponente);
        }
    }
    
    return potencia;
}

// Ejecución
const potencia = exc23();

console.log("\n=== EJERCICIO 23 ===");
console.log(potencia(2, 3));
console.log(potencia(5, 2));
console.log(potencia(3, 0));
console.log(potencia(2, -3));
console.log(potencia(10, 2));

/*24. Generador de secuencia aritmética (con closure y estado interno)
Crea una función crearSecuencia(inicio, paso) que devuelva otra función.
Cada vez que se invoque la función interna, debe devolver el siguiente número de la secuencia aritmética, aumentando por
el valor de paso. No uses arreglos ni objetos para almacenar los valores anteriores.
    const secuencia = crearSecuencia(2, 3);
    console.log(secuencia()); // 2
    console.log(secuencia()); // 5
    console.log(secuencia()); // 8
    console.log(secuencia()); // 11
    …
*/

const exc24 = () => {
    const crearSecuencia = (inicio, paso) => {
        return () => {
            const actual = inicio;
            inicio += paso;
            return actual;
        }
    }
    
    return crearSecuencia;
}

// Ejecución
const crearSecuencia = exc24();

const secuencia = crearSecuencia(2, 3);

console.log("\n=== EJERCICIO 24 ===");
console.log(secuencia());
console.log(secuencia());
console.log(secuencia());
console.log(secuencia());
console.log(secuencia());

const secuencia2 = crearSecuencia(10, 5);

console.log("\nNueva secuencia:");
console.log(secuencia2());
console.log(secuencia2());
console.log(secuencia2());
