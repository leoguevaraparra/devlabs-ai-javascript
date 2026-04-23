
import { Exercise, Difficulty, ProgrammingLanguage, Category } from './types';

export const SAMPLE_EXERCISES: Exercise[] = [
  // --- JUNIOR / FÁCIL ---
  {
    id: 'js-001',
    title: 'Variables y Template Literals',
    description: 'Aprende a declarar variables con let/const y usar template literals en JavaScript.',
    difficulty: Difficulty.EASY,
    category: Category.LOGIC,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Declara una constante `nombre` con tu nombre.\n2. Declara una variable `edad` con un número entero.\n3. Imprime "Hola, me llamo {nombre} y tengo {edad} años" usando template literals.',
    initialCode: '// Escribe tu código aquí\n\n',
    hints: ['Usa `${variable}` dentro de backticks para interpolar', 'console.log() es la función para mostrar texto']
  },
  {
    id: 'js-002',
    title: 'Calculadora Simple',
    description: 'Operaciones matemáticas básicas con JavaScript.',
    difficulty: Difficulty.EASY,
    category: Category.LOGIC,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Define dos constantes `a` y `b` con valores 10 y 5.\n2. Imprime la suma, resta, multiplicación y división, una por línea.',
    initialCode: 'const a = 10;\nconst b = 5;\n// Tu código aquí',
    hints: ['Usa +, -, *, /', 'Usa console.log() para imprimir']
  },
  {
    id: 'js-003',
    title: 'Condicionales: Par o Impar',
    description: 'Uso de if/else y operador módulo en JavaScript.',
    difficulty: Difficulty.EASY,
    category: Category.CONDITIONALS,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Crea una función `esPar(n)` que retorne `true` si n es par y `false` si es impar.\n2. Prueba la función con el número 7.',
    initialCode: 'function esPar(n) {\n  // Tu lógica\n}\n\nconsole.log(esPar(7));',
    hints: ['n % 2 === 0 verifica si es par', 'Usa return para devolver el resultado']
  },
  {
    id: 'js-010',
    title: 'Mayor de Edad',
    description: 'Verificación básica con condicionales.',
    difficulty: Difficulty.EASY,
    category: Category.CONDITIONALS,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Crea una función `verificarEdad(edad)`.\n2. Si edad >= 18, retorna "Es mayor de edad".\n3. Si no, retorna "Es menor de edad".',
    initialCode: 'function verificarEdad(edad) {\n  // Tu código\n}',
    hints: ['Usa if (edad >= 18)', 'Recuerda usar llaves {} para los bloques']
  },
  {
    id: 'js-011',
    title: 'Calificación de Notas',
    description: 'Uso de condicionales encadenados.',
    difficulty: Difficulty.EASY,
    category: Category.CONDITIONALS,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Función `calificar(nota)`.\n2. Si nota >= 90 -> "A"\n3. Si nota >= 80 -> "B"\n4. Si nota >= 70 -> "C"\n5. Menor a 70 -> "F"',
    initialCode: 'function calificar(nota) {\n  // Tu código\n}',
    hints: ['Usa if, else if y else']
  },
  {
    id: 'js-015',
    title: 'Suma de N Números',
    description: 'Introducción a bucles en JavaScript.',
    difficulty: Difficulty.EASY,
    category: Category.LOOPS,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Función `sumarHasta(n)`.\n2. Suma todos los números de 1 hasta n usando un ciclo for o while.\n3. Retorna la suma total.',
    initialCode: 'function sumarHasta(n) {\n  let suma = 0;\n  // Tu bucle\n  return suma;\n}',
    hints: ['Usa `for (let i = 1; i <= n; i++)`', 'Acumula en la variable suma']
  },
  {
    id: 'js-016',
    title: 'Tabla de Multiplicar',
    description: 'Bucles e impresión formateada.',
    difficulty: Difficulty.EASY,
    category: Category.LOOPS,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Función `tablaDel(n)`.\n2. Imprime la tabla del n del 1 al 10.\n3. Ejemplo: "5 x 1 = 5"',
    initialCode: 'function tablaDel(n) {\n  // Tu código\n}',
    hints: ['Itera de 1 a 10', 'Usa template literals para imprimir']
  },
  {
    id: 'js-020',
    title: 'Lista de Compras',
    description: 'Manipulación básica de arrays.',
    difficulty: Difficulty.EASY,
    category: Category.DATA_STRUCTURES,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Crea un array `compras` vacío.\n2. Agrega "Manzanas" y "Leche".\n3. Elimina "Manzanas".\n4. Retorna el array final.',
    initialCode: 'const compras = [];\n// Métodos push() y splice() / filter()',
    hints: ['push("item") para agregar', 'splice(index, 1) o filter() para eliminar']
  },
  {
    id: 'js-021',
    title: 'Invertir Array',
    description: 'Algoritmos básicos sobre arrays.',
    difficulty: Difficulty.EASY,
    category: Category.DATA_STRUCTURES,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Función `invertirArray(arr)`.\n2. Retorna un nuevo array con los elementos al revés.\n3. Intenta no usar `reverse()`.',
    initialCode: 'function invertirArray(arr) {\n  // ¿Conoces otra forma sin .reverse()?\n}',
    hints: ['Spread + reverse: [...arr].reverse()', 'También puedes usar un bucle o reduceRight']
  },
  {
    id: 'js-025',
    title: 'Conversor Celsius a Fahrenheit',
    description: 'Fórmulas matemáticas simples con arrow functions.',
    difficulty: Difficulty.EASY,
    category: Category.ALGORITHMS,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Crea una arrow function `cAF` que reciba celsius.\n2. Fórmula: (celsius * 9/5) + 32.\n3. Retorna el resultado.',
    initialCode: 'const cAF = (celsius) => {\n  // Tu código\n};',
    hints: ['Cuidado con el orden de operaciones', 'Las arrow functions pueden tener return implícito']
  },
  {
    id: 'js-026',
    title: 'Área de un Círculo',
    description: 'Uso de Math y funciones.',
    difficulty: Difficulty.EASY,
    category: Category.ALGORITHMS,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Función `areaCirculo(radio)`.\n2. Usa Math.PI.\n3. Retorna PI * radio al cuadrado.',
    initialCode: 'function areaCirculo(radio) {\n  // Tu código\n}',
    hints: ['Math.PI', 'Math.pow(radio, 2) o radio ** 2']
  },

  // --- MID / MEDIO ---
  {
    id: 'js-004',
    title: 'Palíndromo (Algoritmo)',
    description: 'Manipulación de strings y lógica intermedia.',
    difficulty: Difficulty.MEDIUM,
    category: Category.ALGORITHMS,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Crea una función `esPalindromo(texto)`.\n2. Debe normalizar el texto (minúsculas, sin espacios).\n3. Retorna true si se lee igual al revés.',
    initialCode: 'function esPalindromo(texto) {\n  // Tu código\n}\n\n// console.log(esPalindromo("Anita lava la tina"));',
    hints: ['texto.toLowerCase().replaceAll(" ", "")', 'split("").reverse().join("") invierte un string']
  },
  {
    id: 'js-005',
    title: 'FizzBuzz',
    description: 'El clásico ejercicio de entrevista.',
    difficulty: Difficulty.MEDIUM,
    category: Category.LOOPS,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Imprime números del 1 al 20.\n2. Si es múltiplo de 3, imprime "Fizz".\n3. Si es múltiplo de 5, imprime "Buzz".\n4. Si es de ambos, imprime "FizzBuzz".',
    initialCode: '// FizzBuzz loop\nfor (let i = 1; i <= 20; i++) {\n  // Tu código\n}',
    hints: ['Verifica i % 15 === 0 primero', 'Usa else if para las otras condiciones']
  },
  {
    id: 'js-006',
    title: 'Gestor de Tareas',
    description: 'Manipulación de objetos y arrays.',
    difficulty: Difficulty.MEDIUM,
    category: Category.DATA_STRUCTURES,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Crea un array de objetos `tareas`.\n2. Cada tarea tiene "id", "titulo" y "completada".\n3. Crea una función `completarTarea(idTarea)` que marque true en completada.',
    initialCode: 'const tareas = [\n  { id: 1, titulo: "Aprender JavaScript", completada: false }\n];\n\nfunction completarTarea(idTarea) {\n  // Tu código\n}',
    hints: ['Usa find() para buscar por id', 'tarea.completada = true']
  },
  {
    id: 'js-012',
    title: 'Año Bisiesto',
    description: 'Lógica condicional compleja.',
    difficulty: Difficulty.MEDIUM,
    category: Category.CONDITIONALS,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Función `esBisiesto(year)`.\n2. Es bisiesto si es divisible por 4.\n3. NO es bisiesto si es divisible por 100, a menos que también sea divisible por 400.',
    initialCode: 'function esBisiesto(year) {\n  // Tu código\n}',
    hints: ['Usa (year % 4 === 0 && year % 100 !== 0) || ...']
  },
  {
    id: 'js-013',
    title: 'Calculadora de Descuentos',
    description: 'Lógica de negocio simple.',
    difficulty: Difficulty.MEDIUM,
    category: Category.CONDITIONALS,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Función `calcularPrecio(precio, tipoCliente)`.\n2. "VIP" -> 20% descuento.\n3. "Frecuente" -> 10% descuento.\n4. Otro -> 0%. Retorna precio final.',
    initialCode: 'function calcularPrecio(precio, tipoCliente) {\n  // Tu código\n}',
    hints: ['precio * 0.8 para 20% descuento', 'Considera usar switch/case']
  },
  {
    id: 'js-017',
    title: 'Factorial',
    description: 'Bucles y acumuladores.',
    difficulty: Difficulty.MEDIUM,
    category: Category.LOOPS,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Función `factorial(n)`.\n2. Calcula el producto de 1 a n.\n3. Ejemplo: 5! = 120.',
    initialCode: 'function factorial(n) {\n  let resultado = 1;\n  // Tu código\n  return resultado;\n}',
    hints: ['for (let i = 1; i <= n; i++)', 'Multiplica resultado *= i']
  },
  {
    id: 'js-018',
    title: 'Contador de Vocales',
    description: 'Iteración sobre strings.',
    difficulty: Difficulty.MEDIUM,
    category: Category.LOOPS,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Función `contarVocales(texto)`.\n2. Retorna cuántas vocales (aeiou) tiene el texto.\n3. Ignora mayúsculas/minúsculas.',
    initialCode: 'function contarVocales(texto) {\n  // Tu código\n}',
    hints: ['texto.toLowerCase()', '"aeiou".includes(char)']
  },
  {
    id: 'js-022',
    title: 'Objeto de Estudiante',
    description: 'Manejo de estructuras anidadas.',
    difficulty: Difficulty.MEDIUM,
    category: Category.DATA_STRUCTURES,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Coder es un objeto con `nombre` y `notas` (array).\n2. Función `promedio(coder)`.\n3. Retorna el promedio de sus notas.',
    initialCode: 'const est = { nombre: "Ana", notas: [90, 80, 85] };\n\nfunction promedio(coder) {\n  // Tu código\n}',
    hints: ['arr.reduce((acc, val) => acc + val, 0) / arr.length']
  },
  {
    id: 'js-023',
    title: 'Frecuencia de Palabras',
    description: 'Algoritmo de conteo con objetos.',
    difficulty: Difficulty.MEDIUM,
    category: Category.DATA_STRUCTURES,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Función `frecuencia(texto)`.\n2. Separa por espacios y cuenta cada palabra.\n3. Retorna un objeto {palabra: cantidad}.',
    initialCode: 'function frecuencia(texto) {\n  const palabras = texto.split(" ");\n  const conteo = {};\n  // Tu código\n  return conteo;\n}',
    hints: ['if (palabra in conteo)', 'conteo[palabra]++ o conteo[palabra] = (conteo[palabra] || 0) + 1']
  },
  {
    id: 'js-027',
    title: 'Búsqueda Lineal',
    description: 'Implementación de algoritmo básico.',
    difficulty: Difficulty.MEDIUM,
    category: Category.ALGORITHMS,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Función `buscar(arr, objetivo)`.\n2. Recorre el array.\n3. Retorna el índice del objetivo, o -1 si no existe.',
    initialCode: 'function buscar(arr, objetivo) {\n  for (let i = 0; i < arr.length; i++) {\n    // check\n  }\n  return -1;\n}',
    hints: ['Compara arr[i] === objetivo', 'indexOf() existe pero el reto es implementarlo manualmente']
  },

  // --- SENIOR / DIFÍCIL ---
  {
    id: 'js-007',
    title: 'Higher-Order Function (Timer)',
    description: 'Closures y funciones de orden superior.',
    difficulty: Difficulty.HARD,
    category: Category.ALGORITHMS,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Crea una función `medirTiempo(fn)` que reciba otra función.\n2. Debe medir el tiempo que tarda en ejecutarse.\n3. Imprime "Tiempo: X ms" y retorna el resultado de fn.',
    initialCode: 'function medirTiempo(fn) {\n  return function(...args) {\n    // Implementar lógica con performance.now() o Date.now()\n    return fn(...args);\n  };\n}\n\nconst sumaLenta = medirTiempo(function() {\n  let s = 0;\n  for (let i = 0; i < 1000000; i++) s += i;\n  return s;\n});',
    hints: ['Usa performance.now() o Date.now() antes y después de llamar a fn']
  },
  {
    id: 'js-008',
    title: 'Validación de Paréntesis',
    description: 'Uso de pilas (stacks) para validación.',
    difficulty: Difficulty.HARD,
    category: Category.DATA_STRUCTURES,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Valida si una cadena de paréntesis `()[]{}` está bien balanceada.\n2. Usa un array como pila (stack).\n3. Retorna true o false.',
    initialCode: 'function validarParentesis(s) {\n  const stack = [];\n  const mapa = { ")": "(", "}": "{", "]": "[" };\n  // Tu código\n}',
    hints: ['Si es apertura, push al stack', 'Si es cierre, pop y comparar con mapa']
  },
  {
    id: 'js-009',
    title: 'Sistema de Banco (Clases)',
    description: 'POO con clases ES6, getters y métodos privados.',
    difficulty: Difficulty.HARD,
    category: Category.LOGIC,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Clase `Cuenta` con campo privado `#saldo`.\n2. Getter `saldo` que retorne el valor.\n3. Método `retirar(monto)` que lance Error si no hay fondos suficientes.',
    initialCode: 'class Cuenta {\n  #saldo;\n\n  constructor(saldoInicial) {\n    this.#saldo = saldoInicial;\n  }\n\n  // Implementar getter y métodos\n}',
    hints: ['Usa get saldo() { return this.#saldo; }', 'throw new Error("mensaje") para lanzar excepciones']
  },
  {
    id: 'js-014',
    title: 'Validador de Contraseña',
    description: 'Lógica compleja de validación con RegExp.',
    difficulty: Difficulty.HARD,
    category: Category.CONDITIONALS,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Función `validarPass(password)`.\n2. Debe tener > 8 caracteres.\n3. Debe tener al menos una mayúscula y un número.\n4. Retorna true o false.',
    initialCode: 'function validarPass(password) {\n  // Tu código\n}',
    hints: ['/[A-Z]/.test(password) verifica mayúsculas', '/[0-9]/.test(password) verifica números']
  },
  {
    id: 'js-019',
    title: 'Números Primos',
    description: 'Optimización de bucles.',
    difficulty: Difficulty.HARD,
    category: Category.LOOPS,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Función `esPrimo(n)`.\n2. Retorna true si n es primo, false si no.\n3. Optimiza: no verifiques pares si > 2, o hasta raíz de n.',
    initialCode: 'function esPrimo(n) {\n  if (n < 2) return false;\n  // Tu optimización\n}',
    hints: ['Bucle hasta Math.sqrt(n) + 1', 'Math.floor(Math.sqrt(n))']
  },
  {
    id: 'js-024',
    title: 'Matriz Transpuesta',
    description: 'Manipulación avanzada de arrays anidados.',
    difficulty: Difficulty.HARD,
    category: Category.DATA_STRUCTURES,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Función `transponer(matriz)`.\n2. Convierte filas en columnas.\n3. [[1,2], [3,4]] -> [[1,3], [2,4]].',
    initialCode: 'function transponer(matriz) {\n  // Intenta con map()\n}',
    hints: ['matriz[0].map((_, i) => matriz.map(fila => fila[i]))']
  },
  {
    id: 'js-028',
    title: 'Ordenamiento Burbuja',
    description: 'Implementación manual de algoritmos de ordenamiento.',
    difficulty: Difficulty.HARD,
    category: Category.ALGORITHMS,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Función `bubbleSort(arr)`.\n2. Ordena el array in-place (modifica el original).\n3. Algoritmo de burbuja.\n4. Retorna el array ordenado.',
    initialCode: 'function bubbleSort(arr) {\n  const n = arr.length;\n  // Doble bucle\n  return arr;\n}',
    hints: ['Intercambia: [arr[j], arr[j+1]] = [arr[j+1], arr[j]] (destructuring)']
  },
  {
    id: 'js-029',
    title: 'Sucesión de Fibonacci',
    description: 'Generadores o arrays.',
    difficulty: Difficulty.HARD,
    category: Category.ALGORITHMS,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Función `fibonacci(n)`.\n2. Retorna un array con los primeros n números de la sucesión.\n3. [0, 1, 1, 2, 3, ...]',
    initialCode: 'function fibonacci(n) {\n  if (n <= 0) return [];\n  const seq = [0, 1];\n  // Tu código\n  return seq;\n}',
    hints: ['seq.push(seq[seq.length - 1] + seq[seq.length - 2])']
  },
  {
    id: 'js-030',
    title: 'Subarreglo de Suma Máxima',
    description: 'Encuentra la suma contigua más grande (Algoritmo de Kadane).',
    difficulty: Difficulty.HARD,
    category: Category.ALGORITHMS,
    language: ProgrammingLanguage.JAVASCRIPT,
    instructions: '1. Crea una función `maxSubarraySum(arr)`.\n2. Dado un array de enteros, encuentra el subarreglo contiguo (con al menos un número) que tenga la mayor suma.\n3. Retorna esa suma.\n4. Ejemplo: [-2, 1, -3, 4, -1, 2, 1, -5, 4] -> 6 (el subarreglo es [4, -1, 2, 1]).',
    initialCode: 'function maxSubarraySum(arr) {\n  // Implementa el algoritmo de Kadane\n}',
    hints: ['Usa dos variables: maxActual y maxGlobal', 'Itera actualizando maxActual = Math.max(num, maxActual + num)']
  }
];

export const INITIAL_MOODLE_STATE = {
  isConnected: true,
  studentName: 'Coder Demo',
  courseId: 'DEV-101',
  lastGradeSent: null,
  lastGradeTime: null
};