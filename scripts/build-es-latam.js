#!/usr/bin/env node
/**
 * Builds locale/lang-es-latam.js for EzyBlocks Plus from upstream locale/lang-es.js,
 * adapting Spain-Spanish terms to natural Latin American Spanish (es-latam) and
 * completing all 96 previously untranslated strings.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const ES_PATH = process.argv[2] ? path.resolve(process.argv[2]) : path.join(ROOT, 'locale', 'lang-es.js');
const OUT_PATH = path.join(ROOT, 'locale', 'lang-es-latam.js');

const ctx = { SnapTranslator: { dict: { es: {} } } };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(ES_PATH, 'utf8'), ctx, { filename: 'lang-es.js' });
const esDict = ctx.SnapTranslator.dict.es;

// Explicit Latin American Spanish overrides (key -> es-latam string)
const EXPLICIT_OVERRIDES = {
  // Core blocks & Scratch es-419 bridge
  "when _ clicked": "al hacer clic en _",
  "when _ key pressed _": "al presionar la tecla _ _",
  "add _ to _": "agregar _ a _",
  "else if _ _": "si no, si _ _",
  "pick up": "tomar",
  "mouse down?": "¿mouse presionado?",
  "mouse position": "posición del mouse",
  "mouse x": "x del mouse",
  "mouse y": "y del mouse",
  "mouse-departed": "dejen de tocar con el mouse",
  "mouse-entered": "toquen con el mouse",
  "mouse-pointer": "puntero del mouse",
  "scrolled-down": "giren la rueda del mouse hacia abajo",
  "scrolled-up": "giren la rueda del mouse hacia arriba",
  "standard settings": "perfil de computadora",
  "costumes tab help": "Puedes importar un disfraz de otro sitio web o\ndesde tu computadora arrastrándolo hasta aquí",
  "import a sound from your computer\nby dragging it into here": "Puedes importar un sonido desde tu computadora\narrastrándolo hasta aquí",
  "stay signed in on this computer\nuntil logging out": "Mantener la sesión iniciada\nen esta computadora",
  "Constrain proportions of shapes?\n(you can also hold shift)": "¿Mantener proporciones de las formas?\n(también presionando ⇧)",
  "check to disable\ndirectly running blocks\nby clicking on them": "marcar para deshabilitar\nla ejecución directa\nal hacer clic en los bloques",
  "uncheck to enable\ndirectly running blocks\nby clicking on them": "desmarcar para ejecutar\ndirectamente los bloques\nal hacer clic en ellos",
  "mirror video": "reflejar video",
  "set video transparency to _": "fijar la transparencia del video a _",
  "video _ on _": "_ de video sobre _",
  "video capture": "captura de video",
  "Add interactive maps to projects": "Agregar mapas interactivos a los proyectos",
  "Add scene...": "Agregar escena…",
  "Select a costume from the media library": "agrega un disfraz desde la biblioteca",
  "Select a sound from the media library": "agrega un sonido desde la biblioteca",
  "Select categories of additional blocks to add to this project.": "agrega bloques adicionales por categorías a este proyecto",
  "add a new Turtle sprite": "agregar una nueva tortuga",
  "add a new sprite": "agregar un objeto nuevo",
  "add comment here...": "agregar comentario aquí…",
  "add comment": "agregar comentario",
  // EzyBlocks Plus UI branding (no visible Snap! strings)
  "About EzyBlocks Plus": "Acerca de EzyBlocks Plus",
  "About Snap": "Acerca de EzyBlocks Plus",
  "Cloud": "Nube",
  "EzyCode website": "Sitio web de EzyCode",
  "Snap! website": "Sitio web de EzyCode",
  "Snap!Cloud": "Nube",
  "JavaScript extensions are turned off": "Las extensiones de JavaScript están desactivadas",

  // All 96 previously empty strings in upstream lang-es.js -> natural Latin American Spanish
  "Adds features from the APL language supporting hyperblocks.": "Agrega características del lenguaje APL con soporte para hiperbloques.",
  "An e-mail with your password has been sent to the address provided": "Se ha enviado un correo electrónico con tu contraseña a la dirección proporcionada",
  "An extended version of the URL block that allows POST, PUT, and DELETE as well as GET requests, allows using the secure HTTPS protocol, and gives control over headers, etc. Also parses JSON data.": "Una versión extendida del bloque URL que permite solicitudes POST, PUT, DELETE y GET, soporta el protocolo seguro HTTPS y ofrece control sobre encabezados, etc. También analiza datos JSON.",
  "Analyze data for frequency distribution": "Analizar datos para distribución de frecuencias",
  "Analyze, manipulate and generate sound samples.": "Analizar, manipular y generar muestras de sonido.",
  "Another custom block with this name exists.": "Ya existe otro bloque personalizado con este nombre.",
  "Backup failed. This cannot be undone, proceed anyway?": "Falló el respaldo. Esto no se puede deshacer, ¿continuar de todos modos?",
  "Bar charts": "Gráficos de barras",
  "Bignums, rationals, complex #s": "Números grandes, racionales y complejos",
  "Bitmap": "Mapa de bits",
  "Catch errors": "Capturar errores",
  "Computer": "Computadora",
  "Connect to hardware extensions through the Web Serial API (Chromium, Chrome or Edge required)": "Conectar extensiones de hardware mediante la API Web Serial (requiere Chromium, Chrome o Edge)",
  "Control the Hummingbird robotics kit processor": "Controlar el procesador del kit de robótica Hummingbird",
  "Create and manage global/sprite/script variables in a script": "Crear y administrar variables globales, de objeto o de programa dentro de un programa",
  "EXPERIMENTAL! check to enable support for compiling": "¡EXPERIMENTAL! marcar para habilitar el soporte de compilación",
  "EXPERIMENTAL! optimize Canvas2D readback operations using the \"willReadFrequently\" attribute at the expense of slowing down rendering in some web browsers": "¡EXPERIMENTAL! optimizar las lecturas de Canvas2D usando el atributo \"willReadFrequently\" a costa de reducir la velocidad de renderizado en algunos navegadores",
  "EXPERIMENTAL! uncheck to disable live support for compiling": "¡EXPERIMENTAL! desmarcar para deshabilitar el soporte de compilación en vivo",
  "Enable command drops in all rings": "Permitir soltar comandos en todos los anillos",
  "Extract substrings of a string in various ways. In general, text inputs allow only a single line. The MULTILINE block accepts multi-line text input and can be used in text input slots of other blocks.": "Extrae subcadenas de un texto de varias formas. Por lo general, las entradas de texto permiten una sola línea. El bloque MULTILINE acepta texto de varias líneas y puede usarse en las ranuras de texto de otros bloques.",
  "Generate costumes from letters or words of text.": "Generar disfraces a partir de letras o palabras de texto.",
  "Glide, grow and rotate using easing functions.": "Deslizar, escalar y girar usando funciones de suavizado.",
  "Hummingbird robotics": "Robótica Hummingbird",
  "If you cannot find that email, please check your spam folder.": "Si no encuentras ese correo, revisa tu carpeta de correo no deseado (spam).",
  "If you still cannot find it, please use the \"Resend Verification Email...\" option in the cloud menu.": "Si aún no lo encuentras, usa la opción \"Reenviar correo de verificación…\" en el menú de la nube.",
  "Incorporates the former crayon and set RGB libraries. Implements fair hues (more orange, less green, adds brown) and a linear color scale including grayscale and fair-hue-based shades.": "Incorpora las antiguas bibliotecas de crayones y colores RGB. Implementa tonos equilibrados (más naranja, menos verde, agrega marrón) y una escala lineal de colores con escala de grises y matices.",
  "Interact with MicroBlocks devices via WiFi. Requires the device to have a TFT display, two buttons and WiFi capability, as well as the Signada MicroBlocks project loaded. The Citilab ED1 and a bunch of the M5Stack boards are some of the devices that work with Signada.": "Interactúa con dispositivos MicroBlocks por WiFi. Requiere pantalla TFT, dos botones, WiFi y el proyecto Signada cargado. Citilab ED1 y varias placas M5Stack son compatibles con Signada.",
  "JIT compiler support": "Soporte de compilador JIT",
  "JavaScript extensions for Snap! are turned off": "Las extensiones de JavaScript están desactivadas",
  "Just the crayons, without the rest of the colors library. Fast and simple.": "Solo los crayones, sin el resto de la biblioteca de colores. Rápido y sencillo.",
  "Local Block(s) in Global Definition": "Bloque(s) local(es) en definición global",
  "Manipulate costumes pixel-wise.": "Manipular disfraces píxel por píxel.",
  "Open in Community Site": "Abrir en el sitio de la comunidad",
  "Output text using speech synthesis.": "Reproducir texto usando síntesis de voz.",
  "Paint a shape (shift: secondary color)": "Pintar una forma (Mayús: color secundario)",
  "Persistent key-value storage across Snap! sessions in the same browser": "Almacenamiento persistente clave-valor entre sesiones en el mismo navegador",
  "Pipette tool (pick a color from anywhere shift: secondary color)": "Cuentagotas (tomar un color de cualquier lugar; Mayús: color secundario)",
  "Please use the verification link that was sent to your email address when you signed up.": "Usa el enlace de verificación que se envió a tu correo electrónico cuando te registraste.",
  "Replace Project": "Reemplazar proyecto",
  "Request blocked": "Solicitud bloqueada",
  "Run several scripts in parallel and wait until all are done.": "Ejecutar varios programas en paralelo y esperar hasta que todos terminen.",
  "SVG costumes are not yet fully supported in every browser": "Los disfraces SVG aún no son totalmente compatibles en todos los navegadores",
  "Same Named Blocks": "Bloques con el mismo nombre",
  "Signada (Network remote control)": "Signada (Control remoto por red)",
  "Snap!Cloud": "Nube Snap!",
  "Strings, Multi-line input": "Cadenas de texto, entrada multilínea",
  "Takes a table (typically from a CSV data set) as input and reports a summary of the table grouped by the field in the specified column number. The remaining three inputs are used only if the field values are numbers, in which case they can be grouped into buckets (e.g., decades, centuries, etc.). Those three inputs specify the smallest and largest values of interest and, most importantly, the width of a bucket (10 for decades, 100 for centuries). If the field isn't numeric, leave these three inputs empty or set them to zero. In that case, each string value of the field is its own bucket, and they appear sorted alphabetically. The block reports a new table with three columns. The first column contains the bucket name or smallest number. The second column contains a nonnegative integer that says how many records in the input table fall into this bucket. The third column is a subtable containing the actual records from the original table that fall into the bucket. If your buckets aren't of constant width, or you want to group by some function of more than one field, load the \"Frequency Distribution Analysis\" library instead.": "Recibe una tabla (por ejemplo, de un archivo CSV) y reporta un resumen agrupado por la columna indicada. Las tres entradas restantes se usan solo para valores numéricos agrupados en intervalos (mínimo, máximo y ancho del intervalo). Si el campo no es numérico, déjalas vacías o en cero para agrupar alfabéticamente. Reporta una tabla de tres columnas: nombre o valor mínimo del grupo, cantidad de registros y subtabla con los registros del grupo.",
  "Text Costumes": "Disfraces de texto",
  "Text to Speech": "Texto a voz",
  "Text to speech": "Texto a voz",
  "This global block definition contains one or more local custom blocks which must be removed first.": "Esta definición de bloque global contiene uno o más bloques personalizados locales que deben eliminarse primero.",
  "Use CPU for graphics": "Usar CPU para gráficos",
  "Web Audio API is not supported in this browser": "La API Web Audio no es compatible con este navegador",
  "You are now logged in, and your account is enabled for three days.": "Has iniciado sesión y tu cuenta está habilitada por tres días.",
  "__shout__go__": "al hacer clic en bandera verde",
  "a custom block definition is missing": "falta la definición de un bloque personalizado",
  "caller": "llamador",
  "can only write text or numbers, not a": "solo se puede escribir texto o números, no un",
  "cannot handle zero width or height": "no se puede usar ancho o alto igual a cero",
  "cannot operate on a deleted sprite": "no se puede operar sobre un objeto eliminado",
  "cannot send media, sprites or procedures to another scene": "no se pueden enviar medios, objetos o procedimientos a otra escena",
  "check to enable dropping commands in all rings": "marcar para permitir soltar comandos en todos los anillos",
  "check to enable using operators on lists and tables": "marcar para permitir usar operadores en listas y tablas",
  "check to show buttons in the palette": "marcar para mostrar botones en la paleta",
  "check to show category names in the palette": "marcar para mostrar nombres de categorías en la paleta",
  "compile _ for _ args": "compilar _ para _ argumentos",
  "continuations cannot be forked": "las continuaciones no pueden bifurcarse",
  "could not connect to:": "no se pudo conectar con:",
  "download and save with a summary of this project with drop-shadows on all pictures. not supported by all browsers": "descargar y guardar un resumen de este proyecto con sombras en todas las imágenes (no compatible con todos los navegadores)",
  "expecting a finite number but getting Infinity or NaN": "se esperaba un número finito pero se obtuvo Infinity o NaN",
  "experimental! make this reporter fast and uninterruptable CAUTION: Errors in the ring can break your Snap! session!": "¡experimental! hace que este reportero sea rápido e ininterrumpible. ¡PRECAUCIÓN: los errores en el anillo pueden bloquear tu sesión!",
  "export pen trails line segments as SVG": "exportar los trazos del lápiz como SVG",
  "high": "alto",
  "http:// _": "http:// _",
  "import without attempting to parse or format data": "importar sin intentar analizar ni formatear los datos",
  "map String to code _": "mapear texto al código _",
  "missing / unspecified extension": "extensión faltante o no especificada",
  "now connected.": "conectado.",
  "raw data...": "datos sin procesar…",
  "reporter didn't report": "el reportero no reportó ningún valor",
  "robot": "robot",
  "setting the rotation center requires a costume": "establecer el centro de rotación requiere un disfraz",
  "several block definitions already match this label": "varias definiciones de bloques ya coinciden con esta etiqueta",
  "solutions": "soluciones",
  "store this project in the downloads folder (in supporting browsers)": "guardar este proyecto en la carpeta de descargas (en navegadores compatibles)",
  "tab": "tabulación",
  "tempo": "tempo",
  "the predicate takes too long for a custom hat block": "el predicado tarda demasiado para un bloque de sombrero personalizado",
  "there are currently no vectorizable pen trail segments": "actualmente no hay trazos de lápiz vectorizables",
  "turn pen trails into new background...": "convertir los trazos del lápiz en un nuevo fondo…",
  "turn pen trails into new costume...": "convertir los trazos del lápiz en un nuevo disfraz…",
  "uncheck to disable dropping commands in reporter rings": "desmarcar para deshabilitar soltar comandos en anillos reporteros",
  "uncheck to disable using operators on lists and tables": "desmarcar para deshabilitar el uso de operadores en listas y tablas",
  "uncheck to hide buttons in the palette": "desmarcar para ocultar botones en la paleta",
  "uncheck to hide category names in the palette": "desmarcar para ocultar nombres de categorías en la paleta",
  "uncheck to show only the selected category's blocks": "desmarcar para mostrar solo los bloques de la categoría seleccionada",
};

const outDict = {};
let adaptedCount = 0;
let filledEmptyCount = 0;
let unchangedCount = 0;

for (const [k, origVal] of Object.entries(esDict)) {
  if (Object.prototype.hasOwnProperty.call(EXPLICIT_OVERRIDES, k)) {
    const newVal = EXPLICIT_OVERRIDES[k];
    outDict[k] = newVal;
    if (origVal === '') {
      filledEmptyCount++;
    } else if (newVal !== origVal) {
      adaptedCount++;
    } else {
      unchangedCount++;
    }
  } else {
    outDict[k] = origVal;
    unchangedCount++;
  }
}

// Ensure legacy "if _ _" is also present just in case
if (!Object.prototype.hasOwnProperty.call(outDict, 'if _ _')) {
  outDict['if _ _'] = 'si _ _';
}

const lines = [
  '/* EzyBlocks Plus — Latin American Spanish (es-latam) locale',
  ' * Derived from Snap! locale/lang-es.js under GNU AGPL v3.0.',
  ' * Adapted for Latin American Spanish by EzyCode (https://ezycode.tech).',
  ' */',
  "SnapTranslator.dict['es-latam'] = { ...SnapTranslator.dict['es-latam'],",
];

const keys = Object.keys(outDict).sort();
for (let i = 0; i < keys.length; i++) {
  const k = keys[i];
  const comma = i < keys.length - 1 ? ',' : '';
  lines.push('    ' + JSON.stringify(k) + ': ' + JSON.stringify(outDict[k]) + comma);
}
lines.push('};');
lines.push('');

fs.writeFileSync(OUT_PATH, lines.join('\n'), 'utf8');
console.log(JSON.stringify({
  totalKeys: keys.length,
  adaptedFromEs: adaptedCount,
  filledPreviouslyEmpty: filledEmptyCount,
  totalChangedOrAdded: adaptedCount + filledEmptyCount + 1,
  unchangedFromEs: unchangedCount,
  remainingEmpty: keys.filter(k => outDict[k] === '').length,
}, null, 2));
