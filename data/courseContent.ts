
import { Module, Resource, JourneyPoint } from '../types';

export const JOURNEY_POINTS: JourneyPoint[] = [
  {
    id: 1,
    name: "Ramsés",
    x: 11, y: 65,
    title: "La Partida (Egipto)",
    description: "Israel sale de Ramsés, en el Delta del Nilo, después de la décima plaga. Es el inicio de la redención física.",
    biblicalRef: "Éxodo 12:37"
  },
  {
    id: 2,
    name: "Mar Rojo",
    x: 12, y: 68,
    title: "El Paso del Mar",
    description: "Dios abre las aguas en la región de Suez. El evento fundacional donde el ejército egipcio es derrotado.",
    biblicalRef: "Éxodo 14"
  },
  {
    id: 3,
    name: "Mara y Elim",
    x: 36, y: 58,
    title: "Aguas Amargas y Oasis",
    description: "Costa este del Golfo de Suez. Dios sana las aguas en Mara y provee descanso en el oasis de Elim.",
    biblicalRef: "Éxodo 15:22-27"
  },
  {
    id: 4,
    name: "Desierto de Sin",
    x: 44, y: 70,
    title: "El Maná del Cielo",
    description: "Situado entre Elim y el Sinaí. Dios provee el Maná por primera vez ante la queja del pueblo.",
    biblicalRef: "Éxodo 16"
  },
  {
    id: 5,
    name: "Refidim",
    x: 52, y: 80,
    title: "Agua de la Roca",
    description: "Cerca del macizo montañoso. Moisés golpea la roca y Josué derrota a Amalec mientras Moisés ora.",
    biblicalRef: "Éxodo 17"
  },
  {
    id: 6,
    name: "Monte Sinaí",
    x: 58, y: 88,
    title: "La Entrega de la Ley",
    description: "En el corazón de la península. Dios desciende con fuego y entrega el Decálogo y el diseño del Tabernáculo.",
    biblicalRef: "Éxodo 19-20"
  },
  {
    id: 7,
    name: "Taberá",
    x: 64, y: 65,
    title: "Fuego de YHWH",
    description: "Ruta norte hacia Parán. El juicio de Dios cae sobre los quejosos en los bordes del campamento.",
    biblicalRef: "Números 11"
  },
  {
    id: 8,
    name: "Cades-barnea",
    x: 70, y: 45,
    title: "El Informe de los Espías",
    description: "Oasis estratégico al sur de Canaán. La incredulidad causa el castigo de 40 años en el desierto.",
    biblicalRef: "Números 13-14"
  },
  {
    id: 9,
    name: "Ezion-geber",
    x: 78, y: 62,
    title: "Peregrinaje del Desierto",
    description: "Puerto en el Golfo de Aqaba. Israel rodea la tierra de Edom durante décadas de disciplina.",
    biblicalRef: "Números 33:35"
  },
  {
    id: 10,
    name: "Monte Hor",
    x: 82, y: 48,
    title: "Muerte de Aarón",
    description: "En la frontera de Edom. Aarón el Sumo Sacerdote muere y entrega el cargo a su hijo Eleazar.",
    biblicalRef: "Números 20:22-29"
  },
  {
    id: 11,
    name: "Ar de Moab",
    x: 88, y: 32,
    title: "Serpiente de Bronce",
    description: "Subida por el este del Mar Muerto. Dios provee sanidad a través de la fe al mirar el bronce.",
    biblicalRef: "Números 21:4-9"
  },
  {
    id: 12,
    name: "Llanuras de Moab",
    x: 92, y: 22,
    title: "El Umbral del Jordán",
    description: "Frente a Jericó. Punto final del Pentateuco. Balaam bendice y Moisés da sus últimos discursos.",
    biblicalRef: "Números 22-36"
  }
];

export const RESOURCES: Resource[] = [];

export const MODULES: Module[] = [
  {
    id: "module5",
    title: "Módulo 5: Deuteronomio - Código Deuteronómico y Discurso Final",
    lessons: [
      {
        id: "lesson1",
        title: "5.1 Código Deuteronómico I: Liderazgo y Justicia",
        subtitle: "Sacerdocio, Profecía y Leyes Sociales (Deut 18-22)",
        duration: "50 min",
        icon: "fa-scale-balanced",
        bannerImage: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/983b4096-4b4f-4b05-9f01-101574d8b389_rw_1920.png?h=fa905a0cff06711164c6d944b0d2ff15",
        blocks: [
          { type: 'heading', level: 2, text: 'I. Liderazgo Religioso y Exclusividad (Deut 18)' },
          { type: 'note', text: 'Crítica Académica: Los estudios críticos sitúan una tradición deuteronomista en el siglo VII–VI a.C., vinculada a la reforma de Josías. Esta escuela combina material mosaico tradicional con una teología histórica de la alianza (Klaus Koch; Olson; Otto).' },
          
          { type: 'heading', level: 3, text: 'A. Función del Sacerdocio y Levitas (18:1-8)' },
          { type: 'paragraph', text: 'Los levitas son designados para el ministerio sagrado y no reciben heredad territorial; "Jehová es su heredad". Esta estructura social teocéntrica enfatiza que Dios provee y gobierna directamente.' },
          { type: 'accordion', items: [
            { title: 'Análisis Exegético', content: 'La tribu sin tierra introduce una dependencia estructural de la providencia divina. Utley señala que esta provisión se articula con el sistema de ciudades levíticas y los diezmos, demostrando que no hay duplicidad de autoridad religiosa.' },
            { title: 'Provisión Ritual', content: 'Recibían partes de las ofrendas y primicias (grano, vino, aceite, lana). La falta de territorio físico se compensa con un estatus espiritual elevado.' }
          ]},

          { type: 'heading', level: 3, text: 'B. Prohibición del Ocultismo (18:9-14)' },
          { type: 'paragraph', text: 'Se advierte contra prácticas de adivinación, hechicería y consulta a muertos, calificadas como "abominaciones". Estas prácticas reflejan una confianza desviada de YHWH hacia fuerzas alternativas, lo cual Deuteronomio combate como infidelidad de pacto.' },

          { type: 'heading', level: 3, text: 'C. Institución del Profeta Autorizado (18:15-22)' },
          { type: 'paragraph', text: 'Dios promete levantar un "profeta como Moisés", una figura paradigmática de comunicación divina.' },
          { type: 'accordion', items: [
            { title: 'Investigación Académica', content: 'Estudios como Stenschke (2021) tratan cómo este modelo profético fue reinterpretado en la literatura postexílica y en el cristianismo primitivo, aplicándose finalmente a Jesús (Hechos 3:22).' },
            { title: 'Síntesis Teológica', content: 'Deuteronomio 18 articula la estructura de mediación religiosa —sacerdotes, profetas y prohibiciones— como una unidad que sostiene la pureza teológica.' }
          ]},

          { type: 'heading', level: 2, text: 'II. Leyes de Justicia y Protección Social (Deut 19-22)' },
          { type: 'paragraph', text: 'Este bloque articula un derecho social teocéntrico. No solo establece normas jurídicas, sino que acentúa la protección de los vulnerables (homicidio involuntario, derechos de mujeres).' },
          { type: 'note', text: 'Teología de la Justicia: Las ciudades de refugio (19:1-13) manifiestan una teología de justicia restaurativa, no vengativa, coherente con la santidad de la vida. Toda norma legal debe proteger el orden covenantal.' }
        ]
      },
      {
        id: "lesson2",
        title: "5.2 Código Deuteronómico II: Santidad y Pacto",
        subtitle: "Pureza Comunitaria y Renovación (Deut 23-30)",
        duration: "50 min",
        icon: "fa-scroll",
        bannerImage: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/c9f40e23-b97b-4b33-b886-2d83df9fee96_rw_1920.png?h=3e698745362edf7ffde86fa4dbcdba44",
        blocks: [
          { type: 'heading', level: 2, text: 'I. Pureza Comunitaria y Ética (Deut 23-26)' },
          { type: 'paragraph', text: 'Estos capítulos contienen leyes mixtas que articulan la identidad del pueblo santo, ampliando el Decálogo hacia la vida comunitaria concreta (Código Deuteronómico).' },
          { type: 'accordion', items: [
            { title: 'Pureza Social (23:1-17)', content: 'Exclusiones y reinclusiones sociales como expresión de santidad.' },
            { title: 'Ética Económica (24:10–25:19)', content: 'Regulación de préstamos, justicia de salario y protección del vulnerable.' },
            { title: 'Culto y Generosidad (26:1-15)', content: 'Acción de gracias que vincula tierra, historia y pacto.' }
          ]},

          { type: 'heading', level: 2, text: 'II. Doctrina de Bendición y Maldición (Deut 27-28)' },
          { type: 'paragraph', text: 'Estructura teológica: obediencia → bendición; desobediencia → maldición. Este patrón no es "fatalismo religioso", sino proporcional, indicando consecuencias comunitarias de la fidelidad o infidelidad al pacto.' },

          { type: 'heading', level: 2, text: 'III. Pacto Renovado en Moab (Deut 29-30)' },
          { type: 'paragraph', text: 'Reafirma la responsabilidad personal y colectiva ante Dios. Introduce la famosa elección entre vida y muerte (Dt 30:15–20), apuntando a una voluntad deliberada de obediencia.' },
          { type: 'note', text: 'Definición Exegética: La renovación del pacto enfatiza la continuidad del pacto mosaico antes de entrar en la Tierra Prometida.' },

          { type: 'wordGame', items: [
            { word: "PACTO", hint: "Acuerdo solemne renovado en Moab antes de la entrada" },
            { word: "SANTIDAD", hint: "Identidad separada del pueblo reflejada en leyes sociales" },
            { word: "ELECCIÓN", hint: "El acto voluntario de escoger la vida y la bendición" },
            { word: "JUSTICIA", hint: "Protección del vulnerable como reflejo del carácter divino" }
          ]}
        ]
      },
      {
        id: "lesson3",
        title: "5.3 Discurso Final: Transición y Muerte",
        subtitle: "El Legado de Moisés (Deut 31-34)",
        duration: "45 min",
        icon: "fa-mountain",
        bannerImage: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/12aa15ba-6965-4725-8221-2ec01cf28d3c_rw_1920.jpg?h=2b1d852a3836d74f09622ebd4f55ecb4",
        blocks: [
          { type: 'heading', level: 2, text: 'I. La Transición a Josué (Deut 31)' },
          { type: 'paragraph', text: 'Moisés nombra a Josué y encarga la ley a los levitas para enseñanza a las generaciones. Este acto afirma la institución perpetua de la Torah como guía normativa incluso post-Moisés.' },

          { type: 'heading', level: 2, text: 'II. Cántico y Bendición (Deut 32-33)' },
          { type: 'accordion', items: [
            { title: 'Cántico de Moisés (Cap. 32)', content: 'Un poema teológico que resume la historia de Israel bajo el pacto: fidelidad, apostasía, juicio y misericordia.' },
            { title: 'Bendición de Moisés (Cap. 33)', content: 'Antedata y complementa las bendiciones de las tribus (similar a Génesis 49) con una perspectiva teológica más amplia.' }
          ]},

          { type: 'heading', level: 2, text: 'III. Muerte de Moisés (Deut 34)' },
          { type: 'paragraph', text: 'La figura de Moisés se cierra con un elogio teológico: "Nunca más se levantó profeta como Moisés" (Dt 34:10–12), afirmando su autoridad singular en revelación y conducción del pueblo.' },

          { type: 'heading', level: 3, text: 'Aplicación Académica y Metodológica' },
          { type: 'paragraph', text: 'Deuteronomio 18–34 no es una colección suelta de leyes, sino una teología completa de la alianza que integra mediación religiosa, justicia social, consecuencias históricas y la permanencia de la Ley.' },
          
          { type: 'wordGame', items: [
            { word: "TORAH", hint: "Guía normativa perpetua entregada a los levitas" },
            { word: "JOSUE", hint: "Sucesor nombrado para liderar la conquista" },
            { word: "NEBO", hint: "Monte de la muerte y visión final de Moisés" },
            { word: "PROFETA", hint: "Título singular de Moisés, sin igual en la historia" }
          ]}
        ]
      }
    ]
  }
];
