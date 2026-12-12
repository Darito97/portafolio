const catalog = [
['Lenguajes','Languages',[
['JavaScript','Lenguaje para crear interacciones web y servicios.','Language for web interactions and services.','js'],
['TypeScript','Añade tipos a JavaScript para detectar errores al desarrollar.','Adds types to JavaScript to catch errors during development.','ts'],
['C#','Lenguaje para aplicaciones y servicios en .NET.','Language for .NET applications and services.','csharp'],
['Java','Lenguaje para servicios y aplicaciones Android.','Language for services and Android apps.'],
['Dart','Lenguaje usado para crear aplicaciones con Flutter.','Language used to build Flutter apps.']]],
['Móvil','Mobile',[
['React Native','Permite crear apps nativas para Android y iOS con React.','Builds native Android and iOS apps with React.','rn'],
['Expo','Herramientas para desarrollar y compilar apps de React Native.','Tools for developing and building React Native apps.'],
['Android','Sistema operativo móvil y plataforma para apps nativas.','Mobile operating system and native app platform.'],
['Flutter','Framework para interfaces multiplataforma en Dart.','Framework for cross-platform user interfaces in Dart.']]],
['Frontend','Frontend',[
['React','Biblioteca para crear interfaces con componentes.','Library for building component-based interfaces.','reactjs'],
['Angular','Framework para aplicaciones web estructuradas en TypeScript.','Framework for structured TypeScript web apps.'],
['Astro','Framework para páginas de contenido con poco JavaScript.','Framework for content sites with minimal JavaScript.'],
['Vue','Framework de componentes web reactivos.','Framework for reactive web components.'],
['Redux','Centraliza el estado y las acciones de una aplicación.','Centralizes application state and actions.']]],
['Diseño web','Web design',[
['HTML','Define el contenido y la estructura de una página.','Defines web page structure and content.'],
['CSS','Controla los estilos, la distribución y las animaciones.','Controls styling, layout and animation.'],
['Tailwind','Clases de utilidad para diseñar interfaces adaptables.','Utility classes for responsive layouts.','tailwindcss'],
['Bootstrap','Componentes y rejillas para interfaces responsivas.','Components and grids for responsive interfaces.'],
['shadcn/ui','Componentes editables para interfaces en React.','Customizable React UI components.']]],
['Backend y APIs','Backend & APIs',[
['Node.js','Entorno para ejecutar JavaScript en el servidor.','Runtime for server-side JavaScript.','node'],
['.NET','Plataforma para servicios y aplicaciones multiplataforma.','Platform for cross-platform apps and services.','dotnet'],
['ASP.NET','Framework de .NET para desarrollar APIs y sitios web.','.NET framework for building APIs and websites.'],
['GraphQL','Lenguaje para solicitar datos concretos de una API.','Query language for requesting specific API data.'],
['REST API','Interfaces que exponen recursos a través de HTTP.','Interfaces that expose resources over HTTP.','rest']]],
['Datos','Data',[
['SQL','Lenguaje para consultar y modificar datos relacionales.','Language for querying and updating relational data.'],
['PostgreSQL','Base de datos relacional con transacciones y consultas avanzadas.','Relational database with transactions and advanced queries.','postgres'],
['MongoDB','Base de datos que almacena documentos flexibles.','Database for flexible documents.'],
['Supabase','Integra PostgreSQL, autenticación y eventos en tiempo real.','Combines PostgreSQL, authentication and real-time events.']]],
['Infraestructura','Infrastructure',[
['Docker','Empaqueta aplicaciones y dependencias en contenedores.','Packages apps and dependencies in containers.'],
['Kubernetes','Coordina el despliegue y escalado de contenedores.','Manages container deployment and scaling.','k8s'],
['Azure','Servicios en la nube para aplicaciones y datos.','Cloud services for apps and data.'],
['Linux','Sistema operativo para servidores y entornos de desarrollo.','Operating system for servers and development environments.']]],
['Flujo de trabajo','Workflow',[
['Git','Control de versiones para colaborar y revisar cambios.','Version control for collaboration and change review.'],
['GitHub','Alojamiento de repositorios y revisión de código.','Repository hosting and code review.'],
['CI/CD','Automatiza pruebas, compilaciones y despliegues.','Automates testing, builds and deployments.'],
['Vercel','Plataforma para publicar proyectos web y vistas previas.','Platform for web deployments and previews.']]]
]
const softGroups=[
 ['Colaboración','Collaboration',[
 ['Comunicación','Communication','Al planear una integración explico qué cambia para el usuario y qué deben seguir haciendo los sistemas existentes.','When planning an integration, I explain what changes for users and what existing systems must keep doing.'],
 ['Trabajo en equipo','Teamwork','En equipos ágiles, divido las tareas y comparto los avances de mis módulos para coordinar las entregas.','On agile teams, I break down tasks and share progress on my modules to coordinate releases.'],
 ['Empatía','Empathy','Al diseñar el punto de venta pienso en el mesero que necesita dividir una cuenta mientras atiende otras mesas.','When designing a point of sale, I think about a server who needs to split a check while serving other tables.'],
 ['Adaptabilidad','Adaptability','Pasé de crear tiendas web a integrar marketplaces y trabajar con módulos nativos de Android. Cada etapa me exigió aprender herramientas distintas.','I moved from building online stores to marketplace integrations and native Android modules. Each step required learning new tools.']]],
 ['Autonomía','Self-management',[
 ['Aprendizaje autónomo','Self-directed learning','Empecé a programar por curiosidad y sigo aprendiendo con proyectos propios, como mi videojuego en Godot.','Curiosity got me into coding, and I keep learning through personal projects like my game in Godot.'],
 ['Resolución de problemas','Problem solving','Cuando falla la comunicación entre dispositivos, reviso los registros y los permisos para aislar la causa antes de modificar el código.','When devices fail to communicate, I inspect logs and permissions to isolate the cause before changing code.'],
 ['Gestión del tiempo','Time management','En Meeew registro el tiempo que dedico a cada tarea para entender cómo reparto mi día entre proyectos.','I use Meeew to track the time I spend on tasks and see how I divide my day across projects.'],
 ['Iniciativa','Initiative','Creé Meeew para resolver una necesidad propia y reuní tareas, tiempo y finanzas en una sola aplicación.','I built Meeew to solve a personal need, bringing tasks, time tracking and finances into one app.'],
 ['Creatividad','Creativity','En Ecos del Silencio exploro cómo contar una historia mediante los espacios y los objetos que descubre el jugador.','In Ecos del Silencio I explore storytelling through places and objects the player discovers.']]]
]
