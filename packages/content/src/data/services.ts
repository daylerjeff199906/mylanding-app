import type { SupportedLocale } from "@platform/types";

export const servicesCopy = {
  es: {
    title: "Desarrollo de software en Iquitos",
    seoTitle: "Servicios de desarrollo de software en Iquitos | José Santos Panaifo",
    description: "Servicios de desarrollo web, sistemas a medida, arquitectura frontend y productos digitales desde Iquitos, Loreto. Atención en Perú y de forma remota.",
    intro: "Soy José Santos Panaifo, desarrollador de software en Iquitos, Loreto, Perú. Colaboro con empresas, instituciones y equipos que necesitan convertir procesos e ideas en soluciones digitales útiles.",
    availability: "Disponible para proyectos independientes y colaboraciones de software en Perú y de forma remota.",
    services: [
      { id: "desarrollo-web", title: "Desarrollo de aplicaciones web", description: "Aplicaciones y portales web con interfaces responsivas, accesibles y mantenibles. Trabajo con React, TypeScript, Astro y Next.js según las necesidades del producto." },
      { id: "sistemas-a-medida", title: "Sistemas a medida", description: "Plataformas de gestión, flujos administrativos, APIs e integración de información para resolver procesos concretos. Diseño reglas, roles y modelos de datos en función del problema." },
      { id: "arquitectura-frontend", title: "Arquitectura frontend", description: "Organización de componentes, estructura de aplicaciones, refactorización y mejoras de mantenibilidad para equipos y productos web." },
      { id: "experiencia-usuario", title: "Diseño de interfaces y experiencia de usuario", description: "Prototipos, recorridos de usuario y sistemas de diseño orientados a facilitar el uso de aplicaciones digitales." },
      { id: "productos-digitales", title: "Digitalización y desarrollo de productos", description: "Definición de alcance y construcción de primeras versiones de productos digitales, integrando el análisis de procesos con decisiones técnicas." }
    ],
    faqTitle: "Preguntas frecuentes",
    faq: [
      { question: "¿Qué servicios de software ofreces en Iquitos?", answer: "Ofrezco desarrollo web, sistemas a medida, arquitectura frontend, diseño de interfaces y desarrollo de productos digitales. El alcance depende de las necesidades y objetivos del proyecto." },
      { question: "¿Desarrollas sistemas personalizados para empresas e instituciones?", answer: "Sí. Podemos evaluar el proceso, los roles, la información necesaria y las integraciones antes de acordar una propuesta técnica y un alcance." },
      { question: "¿Trabajas con clientes fuera de Loreto?", answer: "Sí, estoy disponible para proyectos en Perú y colaboraciones remotas. La modalidad de trabajo se coordina según el proyecto." },
      { question: "¿Qué tecnologías utilizas?", answer: "Trabajo con JavaScript, TypeScript, React, Astro, Next.js, Node.js, NestJS, APIs y bases de datos relacionales, entre otras herramientas. La elección depende del caso." },
      { question: "¿Cómo puedo solicitar una cotización?", answer: "Puedes contactarme a través del formulario de mi página. Comparte el problema que necesitas resolver, el alcance preliminar y cualquier restricción de tiempo o presupuesto. Evaluaremos las opciones antes de acordar una propuesta." }
    ],
    cta: "Conversemos sobre tu proyecto", cases: "Explorar experiencia profesional"
  },
  en: {
    title: "Software development in Iquitos, Peru",
    seoTitle: "Software development services in Iquitos, Peru | José Santos Panaifo",
    description: "Web development, custom software, frontend architecture and digital products from Iquitos, Loreto, Peru. Available for projects in Peru and remotely.",
    intro: "I am José Santos Panaifo, a software developer in Iquitos, Loreto, Peru. I collaborate with companies, institutions and teams that need to turn processes and ideas into useful digital solutions.",
    availability: "Available for independent software projects and collaborations in Peru and remotely.",
    services: [
      { id: "web-development", title: "Web application development", description: "Responsive, accessible and maintainable web applications and portals. I work with React, TypeScript, Astro and Next.js according to product needs." },
      { id: "custom-software", title: "Custom software", description: "Management platforms, administrative workflows, APIs and information integration for concrete processes. I design rules, roles and data models around the problem." },
      { id: "frontend-architecture", title: "Frontend architecture", description: "Component organization, application structure, refactoring and maintainability improvements for web products and teams." },
      { id: "user-experience", title: "User interface and user experience design", description: "Prototypes, user journeys and design systems that help people use digital applications more easily." },
      { id: "digital-products", title: "Digital transformation and product development", description: "Scope definition and development of initial digital products, combining process analysis with technical decisions." }
    ],
    faqTitle: "Frequently asked questions",
    faq: [
      { question: "What software services do you offer in Iquitos?", answer: "I offer web development, custom software, frontend architecture, interface design and digital product development. Scope depends on the project's needs and goals." },
      { question: "Do you build custom systems for businesses and institutions?", answer: "Yes. We can assess the workflow, roles, required information and integrations before agreeing on a technical proposal and scope." },
      { question: "Do you work with clients outside Loreto?", answer: "Yes. I am available for projects in Peru and for remote collaboration. The working arrangement depends on the project." },
      { question: "What technologies do you use?", answer: "I work with JavaScript, TypeScript, React, Astro, Next.js, Node.js, NestJS, APIs and relational databases, among other tools. The choice depends on the problem." },
      { question: "How can I request a quote?", answer: "Contact me through my website's form with the problem, preliminary scope and time or budget constraints. We can evaluate options before agreeing on a proposal." }
    ],
    cta: "Let's discuss your project", cases: "Explore professional experience"
  }
} satisfies Record<SupportedLocale, {
  title: string; seoTitle: string; description: string; intro: string; availability: string;
  services: { id: string; title: string; description: string }[];
  faqTitle: string; faq: { question: string; answer: string }[]; cta: string; cases: string;
}>;
