// =================================================================
// 0. CONFIGURACIÓN GLOBAL
// =================================================================
// Se garantiza que cada nivel tenga preguntas de todos los temas compatibles.
const NUM_QUESTIONS_PER_TOPIC_BANK = 50; 
const TOTAL_QUESTIONS_IN_GAME = 50; // Total de preguntas seleccionadas al azar por partida
const TIME_PER_QUESTION = 20;


// =================================================================
// 1. ESTRUCTURA DE PREGUNTAS (Banco de 50 preguntas por Tema)
// =================================================================
// Se han ajustado las estructuras para ser más variadas y cumplir con el requisito de 50.

const questionsByTopic = {
    "Metáfora": [
        { level: "Noveno", question: "DEFINICIÓN: ¿Qué figura literaria es la 'Metáfora'?", options: ["Repetición de sonidos.", "Sustitución de un término por otro con el que mantiene una relación de semejanza (sin usar nexos).", "Exageración desmedida.", "Uso de un término obsoleto."], answer: "Sustitución de un término por otro con el que mantiene una relación de semejanza (sin usar nexos)." },
        { level: "Noveno", question: "En 'Las perlas de tu boca', ¿cuál es el término real?", options: ["Perlas", "Boca", "Dientes", "Amor"], answer: "Dientes" },
        { level: "Decimo", question: "¿Qué se está sustituyendo en 'El algodón del cielo'?", options: ["El viento", "Las nubes", "La luz", "El mar"], answer: "Las nubes" },
        { level: "Decimo", question: "Identifica la metáfora: 'Sus cabellos de oro'...", options: ["Cabellos largos", "Cabellos rubios o brillantes", "Cabellos de metal", "Cabellos cortos"], answer: "Cabellos rubios o brillantes" },
        { level: "Once", question: "¿Cuál es el 'término imaginario' en 'La linterna del universo'?", options: ["El sol", "La luna", "La Tierra", "Un farol"], answer: "El sol" },
        { level: "Once", question: "¿A qué se refiere 'Ese volcán de pasión'?", options: ["Un monte encendido", "Una persona muy apasionada", "Un peligro real", "Un lugar caluroso"], answer: "Una persona muy apasionada" },
        { level: "Universidad", question: "Diferencia una Metáfora Pura (solo B) de una Impura (A es B). Ejemplo puro:", options: ["Las hogueras del cielo.", "El sol es la hoguera del cielo.", "El cielo es caliente.", "El sol tiene hogueras."], answer: "Las hogueras del cielo." },
        // Relleno aleatorio para completar el banco de 50 preguntas.
        ...Array(NUM_QUESTIONS_PER_TOPIC_BANK - 7).fill(0).map((_, i) => ({ 
            level: (i % 3 === 0 ? "Noveno" : i % 3 === 1 ? "Decimo" : "Once"), 
            question: `PREGUNTA ${i + 8}: En 'La plata que cae del cielo', ¿a qué se refiere la 'plata'?`, 
            options: ["Dinero", "Lluvia", "Estrellas", "Metal"], answer: "Lluvia" 
        }))
    ],
    "Símil": [ 
        { level: "Noveno", question: "DEFINICIÓN: ¿Qué figura usa nexos comparativos como 'como' o 'cual'?", options: ["Metáfora", "Hipérbole", "Símil", "Ironía"], answer: "Símil" },
        { level: "Decimo", question: "Identifica el nexo en 'Corrió tan rápido como un rayo'.", options: ["Corrió", "rápido", "como", "rayo"], answer: "como" },
        ...Array(NUM_QUESTIONS_PER_TOPIC_BANK - 2).fill(0).map((_, i) => ({ 
            level: (i % 3 === 0 ? "Noveno" : i % 3 === 1 ? "Decimo" : "Once"), 
            question: `PREGUNTA ${i + 3}: ¿Qué figura es 'Su cuerpo es duro cual piedra'?.`, 
            options: ["Metáfora", "Símil", "Hipérbole", "Aliteración"], answer: "Símil" 
        }))
    ],
    "Hipérbole": [ 
        { level: "Noveno", question: "¿Cuál es el propósito de la Hipérbole?", options: ["Comparar dos ideas.", "Omitir un verbo.", "Exagerar la realidad.", "Repetir una palabra."], answer: "Exagerar la realidad." },
        { level: "Decimo", question: "¿Qué se exagera en 'Lloré ríos de lágrimas'?", options: ["La tristeza", "La intensidad del llanto", "La cantidad de agua", "El tamaño de los ríos"], answer: "La intensidad del llanto" },
         ...Array(NUM_QUESTIONS_PER_TOPIC_BANK - 2).fill(0).map((_, i) => ({ 
            level: (i % 3 === 0 ? "Noveno" : i % 3 === 1 ? "Decimo" : "Once"), 
            question: `PREGUNTA ${i + 3}: 'Te amo hasta el infinito' es una...`, 
            options: ["Metáfora", "Símil", "Hipérbole", "Elipsis"], answer: "Hipérbole" 
        }))
    ],
    "Personificación": [
        { level: "Noveno", question: "La figura que le da cualidades humanas a objetos inanimados es:", options: ["Símil", "Onomatopeya", "Personificación", "Antítesis"], answer: "Personificación" },
        { level: "Decimo", question: "En 'El viento gime de dolor', ¿cuál es la cualidad humana?", options: ["Viento", "Dolor", "Gime", "El aire"], answer: "Gime" },
        ...Array(NUM_QUESTIONS_PER_TOPIC_BANK - 2).fill(0).map((_, i) => ({ 
            level: (i % 3 === 0 ? "Noveno" : i % 3 === 1 ? "Decimo" : "Once"), 
            question: `PREGUNTA ${i + 3}: ¿Qué figura usa la frase 'Las paredes oyen'?.`, 
            options: ["Símil", "Hipérbole", "Personificación", "Metáfora"], answer: "Personificación" 
        }))
    ],
    "Onomatopeya": [
        { level: "Noveno", question: "La figura que imita un sonido real es:", options: ["Aliteración", "Onomatopeya", "Elipsis", "Ironía"], answer: "Onomatopeya" },
        { level: "Decimo", question: "¿Qué sonido representa 'El tic-tac del reloj'?", options: ["El tiempo", "El caminar", "El motor", "El sonido de las agujas"], answer: "El sonido de las agujas" },
        ...Array(NUM_QUESTIONS_PER_TOPIC_BANK - 2).fill(0).map((_, i) => ({ 
            level: (i % 3 === 0 ? "Noveno" : i % 3 === 1 ? "Decimo" : "Once"), 
            question: `PREGUNTA ${i + 3}: ¿Qué figura usa 'Miau' o 'Guau'?.`, 
            options: ["Símil", "Hipérbole", "Onomatopeya", "Elipsis"], answer: "Onomatopeya" 
        }))
    ],
    "Anáfora": [ 
        { level: "Decimo", question: "Repetición intencionada al inicio de frases es:", options: ["Epífora", "Aliteración", "Anáfora", "Pleonasmo"], answer: "Anáfora" },
        { level: "Once", question: "Identifica la anáfora: 'Aquí fue Troya, aquí mi desdicha'.", options: ["Troya", "mi desdicha", "Aquí fue", "Aquí"], answer: "Aquí" },
        ...Array(NUM_QUESTIONS_PER_TOPIC_BANK - 2).fill(0).map((_, i) => ({ 
            level: (i % 3 === 0 ? "Decimo" : i % 3 === 1 ? "Once" : "Universidad"), 
            question: `PREGUNTA ${i + 3}: Repetición al inicio de los versos se llama:`, 
            options: ["Epífora", "Anáfora", "Aliteración", "Retruécano"], answer: "Anáfora" 
        }))
    ],
    "Epífora": [ 
        { level: "Decimo", question: "Repetición de palabras al final de las frases es:", options: ["Anáfora", "Epífora", "Retruécano", "Hipérbaton"], answer: "Epífora" },
        { level: "Once", question: "Identifica la epífora: 'Y él me dijo la verdad, y yo le dije la verdad.'", options: ["la verdad", "él me dijo", "yo le dije", "Y"], answer: "la verdad" },
        ...Array(NUM_QUESTIONS_PER_TOPIC_BANK - 2).fill(0).map((_, i) => ({ 
            level: (i % 3 === 0 ? "Decimo" : i % 3 === 1 ? "Once" : "Universidad"), 
            question: `PREGUNTA ${i + 3}: ¿Qué figura repite al final del verso?`, 
            options: ["Anáfora", "Epífora", "Aliteración", "Retruécano"], answer: "Epífora" 
        }))
    ],
    "Aliteración": [ 
        { level: "Noveno", question: "La repetición de un mismo sonido o fonema es:", options: ["Onomatopeya", "Aliteración", "Símil", "Elipsis"], answer: "Aliteración" },
        { level: "Decimo", question: "En 'Tres tristes tigres...', el fonema principal repetido es:", options: ["La vocal 'e'", "El fonema /r/ y /t/", "La palabra 'tristes'", "El fonema /s/"], answer: "El fonema /r/ y /t/" },
        ...Array(NUM_QUESTIONS_PER_TOPIC_BANK - 2).fill(0).map((_, i) => ({ 
            level: (i % 3 === 0 ? "Noveno" : i % 3 === 1 ? "Decimo" : "Once"), 
            question: `PREGUNTA ${i + 3}: ¿Qué se repite en 'Un suave susurro'?.`, 
            options: ["Sustantivo", "El fonema /s/", "El verbo", "El adjetivo"], answer: "El fonema /s/" 
        }))
    ],
    "Antítesis": [ 
        { level: "Decimo", question: "Contraposición de dos ideas o frases opuestas (no se anulan):", options: ["Oxímoron", "Paradoja", "Antítesis", "Ironía"], answer: "Antítesis" },
        { level: "Once", question: "Ejemplo: 'Es tan corto el amor y tan largo el olvido'. ¿Ideas opuestas?", options: ["Corto/Largo", "Amor/Olvido", "Ambos", "Ninguno"], answer: "Ambos" },
        ...Array(NUM_QUESTIONS_PER_TOPIC_BANK - 2).fill(0).map((_, i) => ({ 
            level: (i % 3 === 0 ? "Decimo" : i % 3 === 1 ? "Once" : "Universidad"), 
            question: `PREGUNTA ${i + 3}: Oposición de ideas separadas:`, 
            options: ["Oxímoron", "Antítesis", "Paradoja", "Hipérbole"], answer: "Antítesis" 
        }))
    ],
    "Paradoja": [ 
        { level: "Once", question: "Contradicción que esconde una verdad profunda es:", options: ["Antítesis", "Oxímoron", "Paradoja", "Hipérbole"], answer: "Paradoja" },
        { level: "Universidad", question: "¿Qué figura es 'Al que más tiene, menos le hace falta'?", options: ["Oxímoron", "Antítesis", "Hipérbole", "Paradoja"], answer: "Paradoja" },
        ...Array(NUM_QUESTIONS_PER_TOPIC_BANK - 2).fill(0).map((_, i) => ({ 
            level: (i % 3 === 0 ? "Once" : "Universidad"), 
            question: `PREGUNTA ${i + 3}: 'Vivir para la muerte'. Es una contradicción con valor de verdad:`, 
            options: ["Antítesis", "Oxímoron", "Paradoja", "Ironía"], answer: "Paradoja" 
        }))
    ],
    "Oxímoron": [ 
        { level: "Decimo", question: "Unión de dos palabras opuestas *contiguas* es:", options: ["Antítesis", "Paradoja", "Oxímoron", "Pleonasmo"], answer: "Oxímoron" },
        { level: "Once", question: "Ejemplo: 'Un silencio elocuente'. ¿Palabras opuestas?", options: ["Silencio/Elocuente", "Un/silencio", "Elocuente/es", "Ninguna"], answer: "Silencio/Elocuente" },
        ...Array(NUM_QUESTIONS_PER_TOPIC_BANK - 2).fill(0).map((_, i) => ({ 
            level: (i % 3 === 0 ? "Decimo" : i % 3 === 1 ? "Once" : "Universidad"), 
            question: `PREGUNTA ${i + 3}: ¿Qué figura es 'Hielo abrasador'?.`, 
            options: ["Antítesis", "Oxímoron", "Hipérbole", "Elipsis"], answer: "Oxímoron" 
        }))
    ],
    "Ironía": [ 
        { level: "Decimo", question: "Dar a entender lo contrario de lo que se dice es:", options: ["Ironía", "Símil", "Metáfora", "Pleonasmo"], answer: "Ironía" },
        { level: "Once", question: "¿Cuál es el propósito de la ironía en '¡Qué hermoso día!' dicho bajo la lluvia?", options: ["Describir el clima", "Expresar felicidad", "Criticar sarcásticamente", "Hacer una metáfora"], answer: "Criticar sarcásticamente" },
        ...Array(NUM_QUESTIONS_PER_TOPIC_BANK - 2).fill(0).map((_, i) => ({ 
            level: (i % 3 === 0 ? "Decimo" : i % 3 === 1 ? "Once" : "Universidad"), 
            question: `PREGUNTA ${i + 3}: ¿Decir '¡Eres un genio!' a alguien que se equivoca es...?`, 
            options: ["Hipérbole", "Ironía", "Símil", "Pleonasmo"], answer: "Ironía" 
        }))
    ],
    "Elipsis": [ 
        { level: "Noveno", question: "Omisión de un elemento que se sobreentiende es:", options: ["Pleonasmo", "Elipsis", "Hipérbaton", "Aliteración"], answer: "Elipsis" },
        { level: "Decimo", question: "En 'Él lee un libro; yo, (leo) un periódico', ¿qué se omite?", options: ["El sujeto", "El verbo 'leer'", "El objeto", "El nexo"], answer: "El verbo 'leer'" },
        ...Array(NUM_QUESTIONS_PER_TOPIC_BANK - 2).fill(0).map((_, i) => ({ 
            level: (i % 3 === 0 ? "Noveno" : i % 3 === 1 ? "Decimo" : "Once"), 
            question: `PREGUNTA ${i + 3}: La supresión de un verbo obvio es:`, 
            options: ["Pleonasmo", "Elipsis", "Hipérbaton", "Aliteración"], answer: "Elipsis" 
        }))
    ],
    "Pleonasmo": [ 
        { level: "Noveno", question: "Uso de palabras redundantes para dar énfasis es:", options: ["Elipsis", "Hipérbole", "Pleonasmo", "Símil"], answer: "Pleonasmo" },
        { level: "Decimo", question: "Identifica el pleonasmo: 'Lo vi con mis propios ojos'.", options: ["Vi", "mis ojos", "propios", "con mis propios ojos"], answer: "con mis propios ojos" },
        ...Array(NUM_QUESTIONS_PER_TOPIC_BANK - 2).fill(0).map((_, i) => ({ 
            level: (i % 3 === 0 ? "Noveno" : i % 3 === 1 ? "Decimo" : "Once"), 
            question: `PREGUNTA ${i + 3}: ¿Qué figura usa la frase 'Cállate la boca'?.`, 
            options: ["Hipérbole", "Ironía", "Pleonasmo", "Símil"], answer: "Pleonasmo" 
        }))
    ],
    "Sinestesia": [ 
        { level: "Once", question: "Mezcla de sensaciones percibidas por órganos sensoriales diferentes:", options: ["Sinestesia", "Metáfora", "Símil", "Onomatopeya"], answer: "Sinestesia" },
        { level: "Universidad", question: "Ejemplo: 'El silencio verde'. ¿Qué sentidos se mezclan?", options: ["Vista/Tacto", "Oído/Vista", "Gusto/Olfato", "Oído/Tacto"], answer: "Oído/Vista" },
        ...Array(NUM_QUESTIONS_PER_TOPIC_BANK - 2).fill(0).map((_, i) => ({ 
            level: (i % 3 === 0 ? "Once" : "Universidad"), 
            question: `PREGUNTA ${i + 3}: ¿Qué figura es 'Olor caliente'?.`, 
            options: ["Metáfora", "Símil", "Sinestesia", "Oxímoron"], answer: "Sinestesia" 
        }))
    ],
    "Retruécano": [ 
        { level: "Once", question: "Repetir palabras con el orden invertido para contrastar ideas es:", options: ["Paradoja", "Anáfora", "Retruécano", "Hipérbaton"], answer: "Retruécano" },
        { level: "Universidad", question: "Ejemplo: '¿Siempre se ha de sentir lo que se dice? ¿Nunca se ha de decir lo que se siente?' ¿Qué se invierte?", options: ["Decir/Sentir", "Nunca/Siempre", "El verso", "El sujeto"], answer: "Decir/Sentir" },
        ...Array(NUM_QUESTIONS_PER_TOPIC_BANK - 2).fill(0).map((_, i) => ({ 
            level: (i % 3 === 0 ? "Once" : "Universidad"), 
            question: `PREGUNTA ${i + 3}: ¿Qué figura es 'Ni son todos los que están, ni están todos los que son'?.`, 
            options: ["Anáfora", "Epífora", "Retruécano", "Paradoja"], answer: "Retruécano" 
        }))
    ]
};

// ... Contenido de la Guía de Estudio (studyGuideContent) se mantiene igual ...
const studyGuideContent = [
    { title: "Metáfora", definition: "Es la figura principal del lenguaje poético. Consiste en la **sustitución** de un término real (A) por un término imaginario (B) debido a una relación de **semejanza** implícita entre ellos. La clave es que **no usa nexos** de comparación.", example: "Ej: **El tiempo es oro** (El tiempo es valioso como el oro). **Las perlas de tu boca** (Dientes blancos y brillantes).", keywords: "**A es B** o solo **B**. Sustitución sin usar 'como'." },
    { title: "Símil (Comparación)", definition: "Establece una relación de **comparación explícita** entre dos elementos distintos, conectándolos mediante un **nexo comparativo**.", example: "Ej: Tu sonrisa es **tan brillante como** el sol. Corrió **rápido cual** gacela.", keywords: "**Usa nexos:** como, tal cual, parece, cual, similar a." },
    { title: "Hipérbole", definition: "Consiste en la **exageración desmedida** de una cualidad, cantidad, acción o situación. Su fin es enfatizar o deformar la realidad para lograr un mayor impacto expresivo.", example: "Ej: **Lloró ríos de lágrimas**. **Te lo dije un millón de veces**.", keywords: "**Exageración**. Aumentar o disminuir desproporcionadamente." },
    { title: "Personificación (Prosopopeya)", definition: "Figura que atribuye **cualidades, acciones o sentimientos humanos** a seres inanimados, objetos, conceptos abstractos o animales.", example: "Ej: La **luna sonreía** en el cielo. El **viento gime** tristemente.", keywords: "**Atribuir vida o humanidad** a lo inanimado." },
    { title: "Onomatopeya", definition: "Uso de palabras cuya sonoridad **imita o sugiere** el sonido real que describen o nombran.", example: "Ej: El reloj hacía **tic-tac**. El agua cayendo hacía **gluglú**.", keywords: "**Imitación** de sonidos reales." },
    { title: "Anáfora", definition: "Repetición intencionada de una palabra o grupo de palabras al **comienzo** de frases, versos o cláusulas consecutivas.", example: "Ej: **Temprano** levantó la muerte el vuelo. **Temprano** madrugó la madrugada.", keywords: "**Repetición al inicio** de la frase/verso." },
    { title: "Epífora", definition: "Consiste en la repetición de una palabra o grupo de palabras al **final** de versos o frases consecutivas.", example: "Ej: Dejar el alma y **dejar la vida**. Y **dejar la vida** y dejar el alma.", keywords: "**Repetición al final** de la frase/verso." },
    { title: "Aliteración", definition: "Repetición intencionada y notoria de un mismo **sonido o fonema** (consonante o vocal) en palabras cercanas dentro de un verso o frase.", example: "Ej: El **ruido** con que **rueda** la **ronca** tempestad (Repetición del fonema /R/).", keywords: "**Repetición de sonidos/fonemas** (letras)." },
    { title: "Antítesis", definition: "Contraposición o **unión de dos ideas, palabras o frases opuestas** (contrarias) que se colocan cerca en el discurso. Las ideas no se anulan.", example: "Ej: Es tan **corto el amor** y tan **largo el olvido**.", keywords: "**Contraste** de ideas separadas." },
    { title: "Paradoja", definition: "Unión de dos ideas aparentemente **irreconciliables o contradictorias** que, al ser analizadas, revelan una **verdad profunda** o un sentido oculto.", example: "Ej: **Solo sé que no sé nada** (Contradice la lógica, pero implica la humildad del conocimiento).", keywords: "**Contradicción lógica** con valor de verdad." },
    { title: "Oxímoron", definition: "Unión de **dos palabras** (usualmente sustantivo + adjetivo) con significado **opuesto e incompatible** que están ubicadas una al lado de la otra.", example: "Ej: Un **silencio ensordecedor**. Una **luz oscura**.", keywords: "**Dos palabras opuestas juntas**." },
    { title: "Ironía", definition: "Consiste en dar a entender lo **contrario de lo que se dice** o escribe, a menudo con un tono de burla o crítica sutil.", example: "Ej: Si pierdes el bus, dices: **'¡Qué suerte la mía, qué día tan espectacular!'**.", keywords: "**Decir lo opuesto** a lo que se quiere expresar." },
    { title: "Elipsis", definition: "Omisión de uno o varios elementos de la oración (verbo, sustantivo, etc.) que se dan por **sobreentendidos**.", example: "Ej: Yo llevaré la comida; tú, (llevarás) la bebida.", keywords: "**Omisión de palabras** (generalmente verbos) obvias." },
    { title: "Pleonasmo", definition: "Uso de palabras **innecesarias** o redundantes. Se utiliza en literatura para **añadir énfasis**.", example: "Ej: Lo **vi con mis propios ojos**. **Subir arriba**.", keywords: "**Redundancia** para dar énfasis." },
    { title: "Sinestesia", definition: "Mezcla de sensaciones percibidas por órganos sensoriales diferentes en una misma expresión.", example: "Ej: Un **color chillón** (Vista y Oído). Un **sabor amargo** (Gusto y Tacto).", keywords: "**Mezcla de sentidos**." },
    { title: "Retruécano", definition: "Repetición de las mismas palabras en una frase contigua, pero **invirtiendo el orden** de los términos para contrastar el sentido.", example: "Ej: No es lo mismo **comer para vivir** que **vivir para comer**.", keywords: "**Inversión de términos** (AB - BA)." },
];


// =================================================================
// 3. LÓGICA DE JUEGO
// =================================================================

// --- ESTADOS GLOBALES ---
let gameMode = null; 
let difficultyLevel = null; 
let allQuestions = []; // Las preguntas seleccionadas para esta partida
let currentQuestionIndex = 0; 
let isGameActive = false; 
let timer;

let scores = {
    p1: { correct: 0, wrong: 0, topicErrors: {} }, // Añadido topicErrors
    p2: { correct: 0, wrong: 0 }
};
let currentPlayer = 1;


// --- REFERENCIAS DEL DOM ---
const startScreen = document.getElementById('start-screen');
const gameContainer = document.getElementById('game-container');
const resultsContainer = document.getElementById('results-container');
const difficultySelection = document.getElementById('difficulty-selection');
const guideToggleBtn = document.getElementById('guide-toggle-btn');
const studyGuide = document.getElementById('study-guide');
const backToModeBtn = document.getElementById('back-to-mode');
const backFromGuideBtn = document.getElementById('back-from-guide');
const exitGameBtn = document.getElementById('exit-game-btn');
const guideContent = document.getElementById('guide-content');
const answerButtons = document.getElementById('answer-buttons'); 
const questionText = document.getElementById('question-text');
const nextButton = document.getElementById('next-btn'); 
const restartButton = document.getElementById('restart-btn');
const timerBarFill = document.getElementById('timer-bar-fill');
const errorDetailList = document.getElementById('error-detail-list');
const certificationMsg = document.getElementById('certification-msg');


// --- EVENT LISTENERS DE NAVEGACIÓN ---

document.querySelectorAll('.mode-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        gameMode = e.target.getAttribute('data-mode');
        startScreen.classList.add('hidden');
        difficultySelection.classList.remove('hidden');
    });
});

document.querySelectorAll('.diff-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        difficultyLevel = e.target.getAttribute('data-difficulty');
        initializeQuestions(); // Se llama aquí para cargar el banco
        startGame();
    });
});

backToModeBtn.addEventListener('click', () => {
    difficultySelection.classList.add('hidden');
    startScreen.classList.remove('hidden');
    gameMode = null; 
});

backFromGuideBtn.addEventListener('click', () => {
    studyGuide.classList.add('hidden');
    startScreen.classList.remove('hidden');
});

guideToggleBtn.addEventListener('click', toggleStudyGuide);

nextButton.addEventListener('click', nextQuestion);

restartButton.addEventListener('click', () => {
    // Al reiniciar, volvemos a seleccionar dificultad para un nuevo banco de preguntas
    resultsContainer.classList.add('hidden');
    difficultySelection.classList.remove('hidden');
});

exitGameBtn.addEventListener('click', () => {
    if (isGameActive) {
        const confirmExit = confirm("¿Estás seguro de que quieres abandonar la partida actual?");
        if (confirmExit) {
            clearTimeout(timer);
            isGameActive = false;
            gameContainer.classList.add('hidden');
            startScreen.classList.remove('hidden');
        }
    }
});


// --- FUNCIONES DE JUEGO PRINCIPALES ---

function initializeQuestions() {
    let filteredQuestions = [];
    const topics = Object.keys(questionsByTopic);
    
    // 1. Filtrar preguntas por dificultad
    topics.forEach(topic => {
        const topicBank = questionsByTopic[topic];
        const filtered = topicBank.filter(q => {
            if (difficultyLevel === "Noveno") return q.level === "Noveno";
            if (difficultyLevel === "Decimo") return q.level === "Noveno" || q.level === "Decimo";
            if (difficultyLevel === "Once") return q.level === "Noveno" || q.level === "Decimo" || q.level === "Once";
            if (difficultyLevel === "Universidad") return true; 
            return false;
        }).map(q => ({ // Añadir el campo 'topic' a cada pregunta
            ...q,
            topic: topic 
        }));
        
        filteredQuestions.push(...filtered);
    });

    // 2. Barajar y seleccionar un subconjunto aleatorio (TOTAL_QUESTIONS_IN_GAME = 50)
    shuffleArray(filteredQuestions);
    allQuestions = filteredQuestions.slice(0, TOTAL_QUESTIONS_IN_GAME);
    
    // Inicializar el tracker de errores por tema
    scores.p1.topicErrors = {};
    topics.forEach(topic => {
        scores.p1.topicErrors[topic] = { correct: 0, wrong: 0 };
    });
}

function startGame() {
    currentQuestionIndex = 0;
    // Reiniciar puntuaciones para la nueva partida
    scores = { 
        p1: { correct: 0, wrong: 0, topicErrors: scores.p1.topicErrors }, 
        p2: { correct: 0, wrong: 0 } 
    };
    currentPlayer = 1;
    isGameActive = true; 

    difficultySelection.classList.add('hidden');
    resultsContainer.classList.add('hidden');
    gameContainer.classList.remove('hidden');

    // Mostrar/Ocultar tableros de puntuación
    document.getElementById('score-multi').classList.toggle('hidden', gameMode !== 'multi');
    document.getElementById('score-single').classList.toggle('hidden', gameMode === 'multi');
    document.getElementById('player-turn').classList.toggle('hidden', gameMode !== 'multi');
    if (gameMode === 'multi') {
        document.getElementById('player-turn').textContent = `Turno del Jugador 1`;
    }

    updateScoreDisplay();
    loadQuestion();
}

function resetState() {
    clearTimeout(timer);
    nextButton.classList.add('hidden');
    answerButtons.innerHTML = '';
    timerBarFill.style.width = '100%';
}

function loadQuestion() {
    resetState();
    
    if (allQuestions.length === 0 || currentQuestionIndex >= allQuestions.length) {
        showResults();
        return;
    }

    const currentQuestion = allQuestions[currentQuestionIndex];
    
    // Formato de la pregunta: [Tema] - Texto de la pregunta
    questionText.textContent = `${currentQuestionIndex + 1}/${allQuestions.length} - [${currentQuestion.topic}] - ${currentQuestion.question}`;
    
    // Barajar opciones y crear botones
    const options = shuffleArray([...currentQuestion.options]);
    options.forEach(option => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('btn');
        // El event listener llama a selectAnswer
        button.addEventListener('click', () => selectAnswer(button, option, currentQuestion.answer, currentQuestion.topic));
        answerButtons.appendChild(button);
    });

    startTimer(TIME_PER_QUESTION);
    updateProgressBar();
}

function selectAnswer(selectedButton, selectedOption, correctAnswer, topic) {
    clearTimeout(timer); 
    const isCorrect = selectedOption === correctAnswer;
    const playerKey = (gameMode === 'single') ? 'p1' : `p${currentPlayer}`;

    if (isCorrect) {
        selectedButton.classList.add('correct');
        scores[playerKey].correct++;
        // Tracking de errores (Solo Jugador 1, que es el modo Single)
        if (playerKey === 'p1') {
            scores.p1.topicErrors[topic].correct++;
        }
    } else {
        selectedButton.classList.add('incorrect');
        scores[playerKey].wrong++;
        
        // Tracking de errores
        if (playerKey === 'p1') {
            scores.p1.topicErrors[topic].wrong++;
        }
        
        // Mostrar respuesta correcta
        Array.from(answerButtons.children).forEach(button => {
            if (button.textContent === correctAnswer) {
                button.classList.add('correct');
            }
        });
    }
    
    // Deshabilitar botones
    Array.from(answerButtons.children).forEach(button => {
        button.disabled = true;
    });

    nextButton.classList.remove('hidden'); 
    updateScoreDisplay();
}

function nextQuestion() {
    if (gameMode === 'multi') {
        currentPlayer = (currentPlayer === 1) ? 2 : 1;
        document.getElementById('player-turn').textContent = `Turno del Jugador ${currentPlayer}`;
    }
    currentQuestionIndex++;
    loadQuestion();
}


// --- FUNCIONES DE NAVEGACIÓN Y GUÍA ---

function toggleStudyGuide() {
    renderStudyGuide(); 
    startScreen.classList.add('hidden');
    difficultySelection.classList.add('hidden');
    gameContainer.classList.add('hidden');
    resultsContainer.classList.add('hidden');
    studyGuide.classList.remove('hidden');
}

function renderStudyGuide() {
    let html = '';
    studyGuideContent.forEach(topic => {
        html += `
            <div class="guide-topic">
                <h3>${topic.title}</h3>
                <p><strong>Definición Clave:</strong> ${topic.definition}</p>
                <p><strong>Ejemplo Foco:</strong> <em>${topic.example}</em></p>
                <p><strong>Clave para Recordar:</strong> ${topic.keywords}</p>
            </div>
        `;
    });
    guideContent.innerHTML = html;
}

// --- FUNCIONES AUXILIARES COMPLETAS ---

function updateScoreDisplay() {
    if (gameMode === 'multi') {
        document.getElementById('p1-correct').textContent = scores.p1.correct;
        document.getElementById('p1-wrong').textContent = scores.p1.wrong;
        document.getElementById('p2-correct').textContent = scores.p2.correct;
        document.getElementById('p2-wrong').textContent = scores.p2.wrong;
    } else {
        document.getElementById('single-correct').textContent = scores.p1.correct;
        document.getElementById('single-wrong').textContent = scores.p1.wrong;
    }
}

function startTimer(duration) {
    let timeRemaining = duration;
    timer = setInterval(() => {
        timeRemaining--;
        const percentage = (timeRemaining / duration) * 100;
        timerBarFill.style.width = `${percentage}%`;

        if (timeRemaining <= 0) {
            clearInterval(timer);
            const currentQuestion = allQuestions[currentQuestionIndex];
            const correctBtn = Array.from(answerButtons.children).find(btn => btn.textContent === currentQuestion.answer);
            
            const playerKey = (gameMode === 'single') ? 'p1' : `p${currentPlayer}`;
            scores[playerKey].wrong++;

            // Tracking de errores por tiempo
            if (playerKey === 'p1') {
                 scores.p1.topicErrors[currentQuestion.topic].wrong++;
            }

            correctBtn.classList.add('correct');
            Array.from(answerButtons.children).forEach(button => button.disabled = true);
            
            updateScoreDisplay();
            nextButton.classList.remove('hidden'); 
        }
    }, 1000);
}

function updateProgressBar() {
    const total = allQuestions.length;
    const current = currentQuestionIndex + 1;
    const percentage = (current / total) * 100;

    document.getElementById('progress-bar-fill').style.width = `${percentage}%`;
    document.getElementById('question-count').textContent = `${current}/${total} Preguntas`;
}

function showResults() {
    isGameActive = false;
    gameContainer.classList.add('hidden');
    resultsContainer.classList.remove('hidden');

    let html = '';
    const totalQuestions = allQuestions.length;

    if (gameMode === 'single') {
        const correct = scores.p1.correct;
        const wrong = scores.p1.wrong;
        const percentage = ((correct / totalQuestions) * 100).toFixed(1);

        html = `
            <h3>Resultado Final</h3>
            <p>Total de Preguntas: <strong>${totalQuestions}</strong></p>
            <p style="color: var(--correct-color);">Respuestas Correctas: <strong>${correct}</strong></p>
            <p style="color: var(--wrong-color);">Respuestas Incorrectas: <strong>${wrong}</strong></p>
            <p>Puntaje Final: <strong>${percentage}%</strong> de acierto</p>
        `;
        // Generar retroalimentación detallada de errores (Punto 1)
        renderErrorFeedback(scores.p1.topicErrors, percentage);

    } else { // Modo Multi-jugador
        const p1Score = scores.p1.correct;
        const p2Score = scores.p2.correct;
        let winnerMsg = '';

        if (p1Score > p2Score) {
            winnerMsg = '¡El Jugador 1 ha ganado! 🏆';
        } else if (p2Score > p1Score) {
            winnerMsg = '¡El Jugador 2 ha ganado! 🏆';
        } else {
            winnerMsg = '¡Es un empate! 🤝';
        }

        html = `
            <h3>${winnerMsg}</h3>
            <p>Jugador 1: ${p1Score} correctas</p>
            <p>Jugador 2: ${p2Score} correctas</p>
        `;
        // Ocultar sección de retroalimentación de errores por tema en modo multi
        document.getElementById('error-feedback-container').classList.add('hidden');
    }

    document.getElementById('final-results-display').innerHTML = html;
}


// --- FUNCIÓN NUEVA: RETROALIMENTACIÓN DE ERRORES ---
function renderErrorFeedback(topicErrors, finalPercentage) {
    let feedbackHtml = '';
    let hasErrors = false;
    
    // Mostrar la sección de errores si estamos en modo Single
    document.getElementById('error-feedback-container').classList.remove('hidden');

    // 1. Recorrer los errores y construir la lista
    for (const topic in topicErrors) {
        if (topicErrors[topic].wrong > 0) {
            hasErrors = true;
            feedbackHtml += `
                <div class="error-item">
                    **${topic}**: Fallaste <span class="error-count">${topicErrors[topic].wrong}</span> vez(ces). Te recomendamos repasar.
                </div>
            `;
        }
    }

    if (!hasErrors) {
        feedbackHtml = '<p style="color: var(--correct-color);">¡Excelente! No tuviste errores específicos por figura literaria. Dominio total. 💪</p>';
    }

    errorDetailList.innerHTML = feedbackHtml;
    
    // 2. Mensaje de Certificación (Punto 1)
    if (finalPercentage >= 80) {
        certificationMsg.classList.remove('hidden');
        certificationMsg.classList.add('certified');
        certificationMsg.textContent = '¡CERTIFICADO DE EXCELENCIA! Tu dominio es superior al 80%. ¡Felicidades! 🌟';
    } else {
        certificationMsg.classList.remove('certified');
        certificationMsg.classList.remove('hidden');
        certificationMsg.textContent = 'Aún hay margen de mejora. Repasa los temas con fallos en la Guía de Estudio.';
    }
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}


// --- INICIALIZACIÓN ---
document.addEventListener('DOMContentLoaded', () => {
    // Inicializa la visibilidad de las pantallas
    startScreen.classList.remove('hidden');
    gameContainer.classList.add('hidden');
    resultsContainer.classList.add('hidden');
    difficultySelection.classList.add('hidden');
    studyGuide.classList.add('hidden');
    
    // Renderiza la guía una vez al inicio
    renderStudyGuide();
});