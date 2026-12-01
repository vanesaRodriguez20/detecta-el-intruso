export const CATEGORIES = [
  { id: "all", label: "Todas las categorías", icon: "🌈" },
  { id: "Frutas y Comida", label: "Frutas y Comida", icon: "🍎" },
  { id: "Animales", label: "Animales", icon: "🐶" },
  { id: "Transporte", label: "Transporte", icon: "🚌" },
  { id: "Casa y Objetos", label: "Casa y Objetos", icon: "🏠" },
  { id: "Ropa", label: "Ropa", icon: "👕" },
  { id: "Naturaleza", label: "Naturaleza", icon: "🌳" },
  { id: "Emociones", label: "Emociones", icon: "😊" },
  { id: "Profesiones", label: "Profesiones", icon: "👩‍⚕️" },
  { id: "Personas y Comunidad", label: "Personas y Comunidad", icon: "🧑🏽‍🤝‍🧑🏻" },
  { id: "Espacio", label: "Espacio", icon: "🚀" },
  { id: "Deportes", label: "Deportes", icon: "⚽" }
];

export const ROUNDS = [
  // --- FRUTAS Y COMIDA ---
  {
    id: "food-1",
    category: "Frutas y Comida",
    difficulty: "facil",
    prompt: "¿Cuál de estos elementos NO es una fruta?",
    simplePrompt: "Toca el que NO es fruta.",
    items: [
      { id: "apple", label: "Manzana", symbol: "🍎", isIntruder: false, hint: "La manzana es una fruta roja o verde." },
      { id: "banana", label: "Plátano", symbol: "🍌", isIntruder: false, hint: "El plátano es una fruta amarilla." },
      { id: "hammer", label: "Martillo", symbol: "🔨", isIntruder: true, hint: "El martillo es una herramienta para construir, no una fruta." },
      { id: "strawberry", label: "Fresa", symbol: "🍓", isIntruder: false, hint: "La fresa es una fruta dulce." }
    ]
  },
  {
    id: "food-2",
    category: "Frutas y Comida",
    difficulty: "medio",
    prompt: "¿Cuál de estos alimentos NO es una verdura u hortaliza?",
    simplePrompt: "Toca el que NO es verdura.",
    items: [
      { id: "carrot", label: "Zanahoria", symbol: "🥕", isIntruder: false, hint: "La zanahoria es una hortaliza naranja." },
      { id: "broccoli", label: "Brócoli", symbol: "🥦", isIntruder: false, hint: "El brócoli es una verdura verde." },
      { id: "cake", label: "Pastel", symbol: "🎂", isIntruder: true, hint: "El pastel es un postre dulce, no una verdura." },
      { id: "tomato", label: "Tomate", symbol: "🍅", isIntruder: false, hint: "Se usa en ensaladas como hortaliza." }
    ]
  },
  {
    id: "food-3",
    category: "Frutas y Comida",
    difficulty: "dificil",
    prompt: "¿Cuál de estas opciones NO se puede beber?",
    simplePrompt: "Toca lo que NO se bebe.",
    items: [
      { id: "water", label: "Agua", symbol: "💧", isIntruder: false, hint: "El agua es una bebida." },
      { id: "milk", label: "Leche", symbol: "🥛", isIntruder: false, hint: "La leche es una bebida." },
      { id: "juice", label: "Zumo", symbol: "🧃", isIntruder: false, hint: "El zumo es una bebida de frutas." },
      { id: "bread", label: "Pan", symbol: "🍞", isIntruder: true, hint: "El pan es un alimento sólido, no una bebida." }
    ]
  },

  // --- ANIMALES ---
  {
    id: "anim-1",
    category: "Animales",
    difficulty: "facil",
    prompt: "¿Cuál de estos NO es un animal?",
    simplePrompt: "Toca el que NO es animal.",
    items: [
      { id: "dog", label: "Perro", symbol: "🐶", isIntruder: false, hint: "El perro es un animal." },
      { id: "cat", label: "Gato", symbol: "🐱", isIntruder: false, hint: "El gato es un animal." },
      { id: "spoon", label: "Cuchara", symbol: "🥄", isIntruder: true, hint: "La cuchara es un utensilio de cocina, no un animal." },
      { id: "rabbit", label: "Conejo", symbol: "🐰", isIntruder: false, hint: "El conejo es un animal." }
    ]
  },
  {
    id: "anim-2",
    category: "Animales",
    difficulty: "medio",
    prompt: "¿Cuál de estos animales NO vive en el agua?",
    simplePrompt: "Toca el animal que NO vive en el agua.",
    items: [
      { id: "fish", label: "Pez", symbol: "🐟", isIntruder: false, hint: "El pez nada en el agua." },
      { id: "octopus", label: "Pulpo", symbol: "🐙", isIntruder: false, hint: "El pulpo vive en el mar." },
      { id: "lion", label: "León", symbol: "🦁", isIntruder: true, hint: "El león vive en la tierra (sabana), no en el agua." },
      { id: "whale", label: "Ballena", symbol: "🐋", isIntruder: false, hint: "La ballena vive en el océano." }
    ]
  },
  {
    id: "anim-3",
    category: "Animales",
    difficulty: "dificil",
    prompt: "¿Cuál de estos animales NO tiene alas para volar?",
    simplePrompt: "Toca el animal que NO vuela.",
    items: [
      { id: "eagle", label: "Águila", symbol: "🦅", isIntruder: false, hint: "El águila es un ave que vuela." },
      { id: "butterfly", label: "Mariposa", symbol: "🦋", isIntruder: false, hint: "La mariposa vuela con sus alas." },
      { id: "turtle", label: "Tortuga", symbol: "🐢", isIntruder: true, hint: "La tortuga camina o nada, no tiene alas." },
      { id: "bee", label: "Abeja", symbol: "🐝", isIntruder: false, hint: "La abeja vuela de flor en flor." }
    ]
  },

  // --- TRANSPORTE ---
  {
    id: "trans-1",
    category: "Transporte",
    difficulty: "facil",
    prompt: "¿Cuál de estos NO es un medio de transporte?",
    simplePrompt: "Toca el que NO sirve para viajar.",
    items: [
      { id: "bus", label: "Autobús", symbol: "🚌", isIntruder: false, hint: "El autobús transporta pasajeros." },
      { id: "car", label: "Coche", symbol: "🚗", isIntruder: false, hint: "El coche va por la carretera." },
      { id: "book", label: "Libro", symbol: "📘", isIntruder: true, hint: "El libro sirve para leer, no es un vehículo." },
      { id: "train", label: "Tren", symbol: "🚆", isIntruder: false, hint: "El tren viaja por las vías." }
    ]
  },
  {
    id: "trans-2",
    category: "Transporte",
    difficulty: "medio",
    prompt: "¿Cuál de estos transportes NO va por el aire?",
    simplePrompt: "Toca el que NO va por el cielo.",
    items: [
      { id: "airplane", label: "Avión", symbol: "✈️", isIntruder: false, hint: "El avión vuela por el cielo." },
      { id: "helicopter", label: "Helicóptero", symbol: "🚁", isIntruder: false, hint: "El helicóptero vuela en el aire." },
      { id: "ship", label: "Barco", symbol: "🚢", isIntruder: true, hint: "El barco navega por el agua, no por el aire." },
      { id: "rocket", label: "Cohete", symbol: "🚀", isIntruder: false, hint: "El cohete viaja hacia el espacio." }
    ]
  },

  // --- CASA Y OBJETOS ---
  {
    id: "home-1",
    category: "Casa y Objetos",
    difficulty: "facil",
    prompt: "¿Cuál de estos objetos NO pertenece al baño o aseo?",
    simplePrompt: "Toca lo que NO es del baño.",
    items: [
      { id: "soap", label: "Jabón", symbol: "🧼", isIntruder: false, hint: "El jabón se usa para lavarse." },
      { id: "toothbrush", label: "Cepillo de dientes", symbol: "🪥", isIntruder: false, hint: "Sirve para limpiar los dientes." },
      { id: "guitar", label: "Guitarra", symbol: "🎸", isIntruder: true, hint: "La guitarra es un instrumento musical, no de aseo." },
      { id: "sponge", label: "Esponja", symbol: "🧽", isIntruder: false, hint: "Se usa para limpiar o ducharse." }
    ]
  },
  {
    id: "home-2",
    category: "Casa y Objetos",
    difficulty: "medio",
    prompt: "¿Cuál de estos objetos NO sirve para estudiar o escribir?",
    simplePrompt: "Toca lo que NO es de estudio.",
    items: [
      { id: "pencil", label: "Lápiz", symbol: "✏️", isIntruder: false, hint: "El lápiz sirve para escribir." },
      { id: "scissors", label: "Tijeras", symbol: "✂️", isIntruder: false, hint: "Las tijeras recortan papel." },
      { id: "backpack", label: "Mochila", symbol: "🎒", isIntruder: false, hint: "La mochila guarda cuadernos." },
      { id: "pizza", label: "Pizza", symbol: "🍕", isIntruder: true, hint: "La pizza es comida, no material escolar." }
    ]
  },

  // --- ROPA ---
  {
    id: "clothes-1",
    category: "Ropa",
    difficulty: "facil",
    prompt: "¿Cuál de estos NO es una prenda de vestir?",
    simplePrompt: "Toca lo que NO es ropa.",
    items: [
      { id: "tshirt", label: "Camiseta", symbol: "👕", isIntruder: false, hint: "La camiseta es una prenda de ropa." },
      { id: "pants", label: "Pantalón", symbol: "👖", isIntruder: false, hint: "El pantalón cubre las piernas." },
      { id: "clock", label: "Reloj de pared", symbol: "🕰️", isIntruder: true, hint: "El reloj de pared marca la hora, no se viste." },
      { id: "sock", label: "Calcetín", symbol: "🧦", isIntruder: false, hint: "El calcetín se pone en el pie." }
    ]
  },
  {
    id: "clothes-2",
    category: "Ropa",
    difficulty: "dificil",
    prompt: "¿Cuál de estas prendas NO se usa para el frío de invierno?",
    simplePrompt: "Toca lo que NO es para el frío.",
    items: [
      { id: "coat", label: "Abrigo", symbol: "🧥", isIntruder: false, hint: "El abrigo protege del frío." },
      { id: "scarf", label: "Bufanda", symbol: "🧣", isIntruder: false, hint: "La bufanda abriga el cuello." },
      { id: "gloves", label: "Guantes", symbol: "🧤", isIntruder: false, hint: "Los guantes abrigan las manos." },
      { id: "swimsuit", label: "Bañador", symbol: "🩱", isIntruder: true, hint: "El bañador se usa para nadar o en verano, no para el frío." }
    ]
  },

  // --- NATURALEZA ---
  {
    id: "nat-1",
    category: "Naturaleza",
    difficulty: "facil",
    prompt: "¿Cuál de estos NO es una planta o flor?",
    simplePrompt: "Toca lo que NO es planta.",
    items: [
      { id: "tree", label: "Árbol", symbol: "🌳", isIntruder: false, hint: "El árbol es una planta grande." },
      { id: "sunflower", label: "Girasol", symbol: "🌻", isIntruder: false, hint: "El girasol es una flor amarilla." },
      { id: "cactus", label: "Cactus", symbol: "🌵", isIntruder: false, hint: "El cactus es una planta." },
      { id: "laptop", label: "Ordenador", symbol: "💻", isIntruder: true, hint: "El ordenador es un aparato electrónico, no una planta." }
    ]
  },

  // --- EMOCIONES ---
  {
    id: "emo-1",
    category: "Emociones",
    difficulty: "medio",
    prompt: "¿Cuál de estas opciones NO representa una emoción o cara?",
    simplePrompt: "Toca lo que NO es una emoción.",
    items: [
      { id: "happy", label: "Alegría", symbol: "😊", isIntruder: false, hint: "Es una expresión de alegría." },
      { id: "sad", label: "Tristeza", symbol: "😢", isIntruder: false, hint: "Es una expresión de tristeza." },
      { id: "umbrella", label: "Paraguas", symbol: "☂️", isIntruder: true, hint: "El paraguas es un objeto para la lluvia, no una emoción." },
      { id: "surprised", label: "Sorpresa", symbol: "😮", isIntruder: false, hint: "Es una expresión de sorpresa." }
    ]
  },

  // --- PROFESIONES ---
  {
    id: "prof-1",
    category: "Profesiones",
    difficulty: "medio",
    prompt: "¿Cuál de estas opciones NO es una profesión u oficio?",
    simplePrompt: "Toca lo que NO es una profesión.",
    items: [
      { id: "doctor", label: "Médica", symbol: "👩‍⚕️", isIntruder: false, hint: "Cuida la salud de las personas." },
      { id: "firefighter", label: "Bombero", symbol: "👨‍🚒", isIntruder: false, hint: "Apaga incendios y ayuda en emergencias." },
      { id: "teacher", label: "Profesora", symbol: "👩‍🏫", isIntruder: false, hint: "Enseña en la escuela." },
      { id: "chair", label: "Silla", symbol: "🪑", isIntruder: true, hint: "La silla es un mueble para sentarse, no una profesión." }
    ]
  },

  // --- PERSONAS Y COMUNIDAD ---
  {
    id: "people-1",
    category: "Personas y Comunidad",
    difficulty: "facil",
    prompt: "¿Cuál de estos NO es una persona?",
    simplePrompt: "Toca el que NO es persona.",
    items: [
      { id: "woman", label: "Mujer", symbol: "👩🏽", isIntruder: false, hint: "Es una persona." },
      { id: "man", label: "Hombre", symbol: "👨🏿‍🦱", isIntruder: false, hint: "Es una persona." },
      { id: "elder", label: "Persona mayor", symbol: "🧓🏻", isIntruder: false, hint: "Es una persona mayor." },
      { id: "tree", label: "Árbol", symbol: "🌳", isIntruder: true, hint: "El árbol es una planta, no una persona." }
    ]
  },
  {
    id: "people-2",
    category: "Personas y Comunidad",
    difficulty: "medio",
    prompt: "¿Quién NO usa una ayuda para desplazarse?",
    simplePrompt: "Toca a quien NO usa ayuda para moverse.",
    items: [
      { id: "wheelchair", label: "Silla de ruedas", symbol: "👨🏽‍🦽", isIntruder: false, hint: "Usa una silla de ruedas para desplazarse." },
      { id: "cane", label: "Bastón blanco", symbol: "👩🏾‍🦯", isIntruder: false, hint: "Usa un bastón blanco para orientarse." },
      { id: "motor", label: "Silla motorizada", symbol: "🧑🏻‍🦼", isIntruder: false, hint: "Usa una silla de ruedas motorizada." },
      { id: "walk", label: "Camina sin ayuda", symbol: "🚶🏼", isIntruder: true, hint: "Esta persona camina sin ninguna ayuda técnica." }
    ]
  },
  {
    id: "people-3",
    category: "Personas y Comunidad",
    difficulty: "medio",
    prompt: "¿Quién NO trabaja en el cuidado de la salud?",
    simplePrompt: "Toca a quien NO trabaja en salud.",
    items: [
      { id: "doc-f", label: "Médica", symbol: "👩🏽‍⚕️", isIntruder: false, hint: "Atiende y cuida la salud." },
      { id: "doc-m", label: "Médico", symbol: "👨🏿‍⚕️", isIntruder: false, hint: "Atiende y cuida la salud." },
      { id: "nurse", label: "Enfermero/a", symbol: "🧑🏻‍⚕️", isIntruder: false, hint: "Cuida y acompaña a los pacientes." },
      { id: "pilot", label: "Piloto", symbol: "👨🏼‍✈️", isIntruder: true, hint: "El piloto conduce aviones, no trabaja en salud." }
    ]
  },
  {
    id: "people-4",
    category: "Personas y Comunidad",
    difficulty: "dificil",
    prompt: "¿Cuál de estas opciones NO es una forma de comunicarse?",
    simplePrompt: "Toca lo que NO es comunicarse.",
    items: [
      { id: "speak", label: "Hablar", symbol: "🗣️", isIntruder: false, hint: "Hablar es una forma de comunicarse." },
      { id: "sign", label: "Lengua de signos", symbol: "🧏🏽", isIntruder: false, hint: "Las personas sordas se comunican con signos." },
      { id: "write", label: "Escribir", symbol: "✍🏼", isIntruder: false, hint: "Escribir también es comunicarse." },
      { id: "chair2", label: "Silla", symbol: "🪑", isIntruder: true, hint: "La silla es un mueble, no una forma de comunicarse." }
    ]
  },
  {
    id: "emo-2",
    category: "Emociones",
    difficulty: "facil",
    prompt: "¿Quién NO está feliz?",
    simplePrompt: "Toca a quien NO está feliz.",
    items: [
      { id: "h1", label: "Feliz", symbol: "😄", isIntruder: false, hint: "Sonríe: está feliz." },
      { id: "h2", label: "Celebrando", symbol: "🥳", isIntruder: false, hint: "Celebra: está feliz." },
      { id: "h3", label: "Contento", symbol: "😊", isIntruder: false, hint: "Sonríe: está contento." },
      { id: "sad", label: "Triste", symbol: "😢", isIntruder: true, hint: "Está triste, no feliz." }
    ]
  },
  {
    id: "nat-2",
    category: "Naturaleza",
    difficulty: "facil",
    prompt: "¿Cuál de estos NO es parte del clima?",
    simplePrompt: "Toca lo que NO es clima.",
    items: [
      { id: "sun", label: "Sol", symbol: "☀️", isIntruder: false, hint: "El sol es parte del clima." },
      { id: "rain", label: "Lluvia", symbol: "🌧️", isIntruder: false, hint: "La lluvia es clima." },
      { id: "snow", label: "Nieve", symbol: "❄️", isIntruder: false, hint: "La nieve es clima." },
      { id: "pizza", label: "Pizza", symbol: "🍕", isIntruder: true, hint: "La pizza es comida, no clima." }
    ]
  },
  {
    id: "prof-2",
    category: "Profesiones",
    difficulty: "facil",
    prompt: "¿Quién NO trabaja en una escuela?",
    simplePrompt: "Toca a quien NO trabaja en la escuela.",
    items: [
      { id: "t1", label: "Profesora", symbol: "👩🏽‍🏫", isIntruder: false, hint: "Enseña en la escuela." },
      { id: "t2", label: "Profesor", symbol: "👨🏻‍🏫", isIntruder: false, hint: "Enseña en la escuela." },
      { id: "st", label: "Estudiante", symbol: "🧑🏾‍🎓", isIntruder: false, hint: "Estudia en la escuela." },
      { id: "fire", label: "Bombero", symbol: "👨🏼‍🚒", isIntruder: true, hint: "El bombero trabaja en emergencias, no en la escuela." }
    ]
  },
  {
    id: "trans-3",
    category: "Transporte",
    difficulty: "dificil",
    prompt: "¿Cuál de estos NO tiene ruedas?",
    simplePrompt: "Toca el que NO tiene ruedas.",
    items: [
      { id: "car2", label: "Coche", symbol: "🚗", isIntruder: false, hint: "Tiene ruedas." },
      { id: "scoot", label: "Patinete", symbol: "🛴", isIntruder: false, hint: "Tiene ruedas." },
      { id: "bus2", label: "Autobús", symbol: "🚌", isIntruder: false, hint: "Tiene ruedas." },
      { id: "sail", label: "Velero", symbol: "⛵", isIntruder: true, hint: "El velero navega por el agua, sin ruedas." }
    ]
  },
  {
    id: "space-1",
    category: "Espacio",
    difficulty: "facil",
    prompt: "¿Cuál de estos NO está en el espacio?",
    simplePrompt: "Toca lo que NO está en el espacio.",
    items: [
      { id: "moon", label: "Luna", symbol: "🌙", isIntruder: false, hint: "La Luna está en el espacio." },
      { id: "star", label: "Estrella", symbol: "⭐", isIntruder: false, hint: "Las estrellas están en el espacio." },
      { id: "planet", label: "Planeta", symbol: "🪐", isIntruder: false, hint: "Los planetas están en el espacio." },
      { id: "shoe", label: "Zapato", symbol: "👟", isIntruder: true, hint: "El zapato es una prenda, no está en el espacio." }
    ]
  },
  {
    id: "space-2",
    category: "Espacio",
    difficulty: "medio",
    prompt: "¿Cuál de estos NO se relaciona con viajar al espacio?",
    simplePrompt: "Toca lo que NO es del espacio.",
    items: [
      { id: "rocket", label: "Cohete", symbol: "🚀", isIntruder: false, hint: "El cohete viaja al espacio." },
      { id: "astro", label: "Astronauta", symbol: "👩🏽‍🚀", isIntruder: false, hint: "Los astronautas viajan al espacio." },
      { id: "sat", label: "Satélite", symbol: "🛰️", isIntruder: false, hint: "El satélite orbita la Tierra." },
      { id: "tractor", label: "Tractor", symbol: "🚜", isIntruder: true, hint: "El tractor trabaja en el campo, no en el espacio." }
    ]
  },
  {
    id: "sport-1",
    category: "Deportes",
    difficulty: "facil",
    prompt: "¿Cuál de estos NO es un deporte?",
    simplePrompt: "Toca lo que NO es un deporte.",
    items: [
      { id: "soccer", label: "Fútbol", symbol: "⚽", isIntruder: false, hint: "El fútbol es un deporte." },
      { id: "basket", label: "Baloncesto", symbol: "🏀", isIntruder: false, hint: "El baloncesto es un deporte." },
      { id: "tennis", label: "Tenis", symbol: "🎾", isIntruder: false, hint: "El tenis es un deporte." },
      { id: "bed", label: "Cama", symbol: "🛏️", isIntruder: true, hint: "La cama es un mueble para dormir, no un deporte." }
    ]
  },
  {
    id: "sport-2",
    category: "Deportes",
    difficulty: "medio",
    prompt: "¿Quién NO está practicando un deporte?",
    simplePrompt: "Toca a quien NO hace deporte.",
    items: [
      { id: "swim", label: "Nadadora", symbol: "🏊🏽‍♀️", isIntruder: false, hint: "Practica natación." },
      { id: "bike", label: "Ciclista", symbol: "🚴🏿‍♂️", isIntruder: false, hint: "Practica ciclismo." },
      { id: "run", label: "Corredora", symbol: "🏃🏻‍♀️", isIntruder: false, hint: "Practica atletismo." },
      { id: "cook", label: "Cocinera", symbol: "👩🏼‍🍳", isIntruder: true, hint: "La cocinera prepara comida, no practica un deporte." }
    ]
  }
];
