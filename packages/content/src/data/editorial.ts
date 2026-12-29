import type { Project, SupportedLocale } from "@platform/types";

export type EditorialKind = "professional" | "initiative" | "article";
export interface EditorialScreenshot {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface EditorialShowcase {
  id: string;
  title: string;
  href?: string;
  role?: string;
  summary?: string;
  images: EditorialScreenshot[];
}

export interface EditorialCopy {
  slug: string;
  title: string;
  seoTitle?: string;
  category: string;
  summary: string;
  status?: string;
  role?: string;
  period?: string;
  sections: { heading: string; body: string }[];
  links?: { label: string; href: string }[];
  showcases?: EditorialShowcase[];
}
export interface EditorialEntry {
  id: string;
  kind: EditorialKind;
  initiativeGroup?: "leadership";
  tags: string[];
  es: EditorialCopy;
  en: EditorialCopy;
}

export const editorialEntries: EditorialEntry[] = [
  {
    id: "scientific-collections", kind: "professional", tags: ["Astro", "React", "TypeScript", "NestJS", "PostgreSQL", "Leaflet"],
    es: {
      slug: "colecciones-cientificas", title: "Colecciones científicas digitales", category: "Investigación · Biodiversidad",
      summary: "Desarrollo de plataformas para organizar, consultar y visualizar registros de la biodiversidad amazónica.",
      role: "Arquitectura, desarrollo frontend y experiencia de usuario",
      sections: [
        { heading: "El contexto", body: "Una colección científica necesita que registros sonoros, información taxonómica y datos geográficos sean consultables sin perder su contexto. En iniciativas de investigación amazónica he colaborado en plataformas especializadas de bioacústica y catálogos de fauna." },
        { heading: "Mi participación", body: "Trabajé en desarrollo de interfaces, organización de información, visualización geográfica y componentes para consultar registros. En el ámbito de bioacústica, la arquitectura contempla metadatos, reproducción de audio y herramientas visuales para explorar los registros; en catálogos de fauna, el foco es facilitar la consulta de especies." },
        { heading: "El resultado que se puede explorar", body: "Las plataformas públicas permiten consultar colecciones científicas de la Amazonía. Las vinculaciones de abajo son referencias institucionales del trabajo; no representan una atribución exclusiva ni métricas de impacto." }
      ],
      showcases: [{
        id: "anfibios-reptiles",
        title: "Colección de Anfibios y Reptiles · IIAP",
        href: "https://vertebrados.iiap.gob.pe/",
        images: [
          { src: "/images/projects/anfibios-reptiles/inicio.webp", alt: "Portada de la colección científica de anfibios y reptiles del IIAP con una rana amazónica.", caption: "Página de inicio y acceso a la colección.", width: 1825, height: 886 },
          { src: "/images/projects/anfibios-reptiles/galeria.webp", alt: "Vista de galería de ejemplares con fotografías y filtros taxonómicos.", caption: "Galería fotográfica y filtros de búsqueda.", width: 1648, height: 936 },
          { src: "/images/projects/anfibios-reptiles/cuadricula.webp", alt: "Vista de cuadrícula del catálogo con nombres científicos, fechas de colecta y localidades.", caption: "Catálogo de ejemplares y metadatos científicos.", width: 1608, height: 941 }
        ]
      }, {
        id: "fonoteca",
        title: "Fonoteca · IIAP",
        href: "https://fonoteca.iiap.gob.pe/",
        images: [
          { src: "/images/projects/fonoteca/inicio.webp", alt: "Portada de la Fonoteca del IIAP, biblioteca acústica de fauna amazónica.", caption: "Página de inicio y acceso a la biblioteca acústica.", width: 1751, height: 852 },
          { src: "/images/projects/fonoteca/catalogo.webp", alt: "Catálogo de registros sonoros con nombres científicos, taxonomía, procedencia y filtros.", caption: "Consulta de registros y metadatos científicos.", width: 1894, height: 935 },
          { src: "/images/projects/fonoteca/audios.webp", alt: "Vista de grabaciones con fotografías de aves, espectrogramas y controles de reproducción.", caption: "Exploración de grabaciones, imágenes y espectrogramas.", width: 1894, height: 939 }
        ]
      }],
      links: [{ label: "Explorar colección acústica", href: "https://fonoteca.iiap.gob.pe/" }, { label: "Explorar catálogo de fauna", href: "https://vertebrados.iiap.gob.pe/" }]
    },
    en: {
      slug: "scientific-collections", title: "Digital scientific collections", category: "Research · Biodiversity",
      summary: "Development of platforms to organize, explore and visualize Amazonian biodiversity records.",
      role: "Architecture, frontend development and user experience",
      sections: [
        { heading: "Context", body: "A scientific collection needs acoustic recordings, taxonomy and geographic data to remain searchable without losing context. I have contributed to Amazonian research initiatives involving specialized bioacoustics platforms and wildlife catalogs." },
        { heading: "My contribution", body: "I worked on interface development, information organization, geographic visualization and record exploration components. Bioacoustics architecture involves metadata, audio playback and visual exploration; wildlife catalogs focus on making species data easier to explore." },
        { heading: "What you can explore", body: "The public platforms make Amazonian scientific collections accessible. The links below are institutional references, not claims of sole authorship or measured impact." }
      ],
      showcases: [{
        id: "anfibios-reptiles",
        title: "Amphibian and Reptile Collection · IIAP",
        href: "https://vertebrados.iiap.gob.pe/",
        images: [
          { src: "/images/projects/anfibios-reptiles/inicio.webp", alt: "Homepage of the IIAP scientific collection of amphibians and reptiles featuring an Amazonian frog.", caption: "Homepage and collection access.", width: 1825, height: 886 },
          { src: "/images/projects/anfibios-reptiles/galeria.webp", alt: "Specimen gallery with photographs and taxonomic filters.", caption: "Photo gallery and search filters.", width: 1648, height: 936 },
          { src: "/images/projects/anfibios-reptiles/cuadricula.webp", alt: "Catalog grid displaying scientific names, collection dates and localities.", caption: "Specimen catalog and scientific metadata.", width: 1608, height: 941 }
        ]
      }, {
        id: "fonoteca",
        title: "Sound Archive · IIAP",
        href: "https://fonoteca.iiap.gob.pe/",
        images: [
          { src: "/images/projects/fonoteca/inicio.webp", alt: "Homepage of the IIAP sound archive, an acoustic library of Amazonian wildlife.", caption: "Homepage and access to the acoustic library.", width: 1751, height: 852 },
          { src: "/images/projects/fonoteca/catalogo.webp", alt: "Sound recording catalog with scientific names, taxonomy, localities and filters.", caption: "Browsing records and scientific metadata.", width: 1894, height: 935 },
          { src: "/images/projects/fonoteca/audios.webp", alt: "Recording view with bird photographs, spectrograms and playback controls.", caption: "Exploring recordings, photographs and spectrograms.", width: 1894, height: 939 }
        ]
      }],
      links: [{ label: "Explore acoustic collection", href: "https://fonoteca.iiap.gob.pe/" }, { label: "Explore wildlife catalog", href: "https://vertebrados.iiap.gob.pe/" }]
    }
  },
  {
    id: "institutional-development", kind: "professional", tags: ["JavaScript", "TypeScript", "APIs", "SQL", "UX/UI"],
    es: {
      slug: "desarrollo-institucional", title: "Desarrollo institucional", category: "Gestión · Transformación digital",
      summary: "Soluciones digitales para vigilancia epidemiológica, información pública y gestión institucional, con participación en proyectos de GERESA Loreto, el IIAP y la Escuela de Postgrado UNAP.",
      role: "Desarrollo de software, interfaces y automatización de procesos",
      sections: [
        { heading: "El reto", body: "Los procesos administrativos y académicos involucran diferentes roles, reglas de negocio y documentos. Cuando esa información se dispersa, es más difícil coordinar tareas y consultar el estado de una solicitud." },
        { heading: "Mi participación", body: "He participado en el desarrollo y mejora de plataformas de gestión académica e institucional, trabajando en interfaces, flujos de registro, consulta de información, validaciones y coordinación de funcionalidades. El diseño busca que cada responsable comprenda qué necesita hacer y qué información puede consultar." },
        { heading: "Escuela de Postgrado UNAP", body: "Mi experiencia profesional incluye la colaboración en sistemas de admisión, mesa de partes, agenda de sustentaciones, intranet y otros procesos académicos. Se mencionan como participación institucional, sin atribuirme su autoría exclusiva." },
        { heading: "Enfoque técnico", body: "Modelo los flujos y permisos antes de seleccionar componentes. Las reglas de negocio, la trazabilidad y la validación deben acompañar una interfaz accesible. El trabajo se realiza en colaboración con los equipos responsables de cada proceso." }
      ],
      showcases: [{
        id: "geresa",
        title: "Sala situacional epidemiológica · GERESA Loreto",
        images: [
          { src: "/images/projects/geresa/dashboard.webp", alt: "Panel de vigilancia epidemiológica con mapa geoespacial de Loreto, filtros e indicadores agregados.", caption: "Panel de vigilancia y distribución geográfica de casos. Captura de interfaz, no un reporte vigente.", width: 1898, height: 935 },
          { src: "/images/projects/geresa/mapa-riesgo.webp", alt: "Mapa de riesgo epidemiológico por distritos de Loreto con puntos de establecimientos de salud y filtros.", caption: "Mapa de riesgo por distritos y establecimientos de salud.", width: 1903, height: 939 },
          { src: "/images/projects/geresa/satelite.webp", alt: "Vista satelital de Perú con imagen infrarroja GOES-19 de SENAMHI y controles temporales.", caption: "Monitoreo satelital con imágenes de SENAMHI y controles de secuencias temporales.", width: 1914, height: 937 }
        ]
      }, {
        id: "cnpp-otca",
        title: "Portal CNPP-OTCA · IIAP",
        role: "Desarrollo web",
        summary: "Portal de la Comisión Nacional Permanente Peruana para consultar información institucional, sesiones, actas y documentos vinculados al Tratado de Cooperación Amazónica.",
        images: [
          {
            src: "/images/projects/cnpp-otca/inicio.webp",
            width: 1600,
            height: 882,
            alt: "Portada del portal de la Comisión Nacional Permanente Peruana con paisaje amazónico.",
            caption: "Página de inicio del portal institucional."
          },
          {
            src: "/images/projects/cnpp-otca/amazonia.webp",
            width: 1817,
            height: 854,
            alt: "Sección sobre la cooperación amazónica, países miembros y ejes temáticos de la OTCA.",
            caption: "Contexto de la cooperación amazónica y ejes temáticos."
          },
          {
            src: "/images/projects/cnpp-otca/comision.webp",
            width: 1631,
            height: 904,
            alt: "Directorio de instituciones integrantes de la Comisión con filtros y enlaces a documentos.",
            caption: "Directorio institucional y consulta de designaciones."
          }
        ]
      }],
      links: [{ label: "Portal de admisión · Escuela de Postgrado UNAP", href: "https://admision.postgradounap.edu.pe/" }]
    },
    en: {
      slug: "institutional-development", title: "Institutional development", category: "Management · Digital transformation",
      summary: "Digital solutions for epidemiological surveillance, public information and institutional workflows, with contributions to GERESA Loreto, IIAP and the UNAP Graduate School.",
      role: "Software development, interfaces and process automation",
      sections: [
        { heading: "The challenge", body: "Administrative and academic workflows involve different roles, business rules and documents. Fragmented information makes it harder to coordinate tasks and track a request." },
        { heading: "My contribution", body: "I have contributed to academic and institutional management platforms, working on interfaces, registration flows, information access, validations and coordination of features. The design aims to help each person understand what to do and what information they can access." },
        { heading: "UNAP Graduate School", body: "My professional experience includes contributing to admissions, document intake, thesis defense scheduling, intranet and other academic workflows. These are institutional contributions, not claims of sole authorship." },
        { heading: "Technical approach", body: "I map workflows and permissions before selecting components. Business rules, traceability and validation should support an accessible interface. Development is carried out alongside the teams responsible for each process." }
      ],
      showcases: [{
        id: "geresa",
        title: "Epidemiological surveillance dashboard · GERESA Loreto",
        images: [
          { src: "/images/projects/geresa/dashboard.webp", alt: "Epidemiological surveillance dashboard with geospatial map of Loreto, filters and aggregate indicators.", caption: "Surveillance dashboard and geographical case distribution. Interface screenshot, not a current report.", width: 1898, height: 935 },
          { src: "/images/projects/geresa/mapa-riesgo.webp", alt: "Epidemiological risk map of Loreto districts with healthcare facility markers and filters.", caption: "Risk map by district and healthcare facility.", width: 1903, height: 939 },
          { src: "/images/projects/geresa/satelite.webp", alt: "Satellite view of Peru with SENAMHI GOES-19 infrared imagery and timeline controls.", caption: "Satellite monitoring with SENAMHI imagery and time-sequence controls.", width: 1914, height: 937 }
        ]
      }, {
        id: "cnpp-otca",
        title: "CNPP-OTCA website · IIAP",
        role: "Web development",
        summary: "Website of the Peruvian National Permanent Commission for consulting institutional information, meetings, minutes and documents related to the Amazon Cooperation Treaty.",
        images: [
          {
            src: "/images/projects/cnpp-otca/inicio.webp",
            width: 1600,
            height: 882,
            alt: "Homepage of the Peruvian National Permanent Commission website with an Amazonian landscape.",
            caption: "Institutional website homepage."
          },
          {
            src: "/images/projects/cnpp-otca/amazonia.webp",
            width: 1817,
            height: 854,
            alt: "Section on Amazonian cooperation, member countries and thematic areas.",
            caption: "Amazonian cooperation context and thematic areas."
          },
          {
            src: "/images/projects/cnpp-otca/comision.webp",
            width: 1631,
            height: 904,
            alt: "Directory of Commission member institutions with filters and document links.",
            caption: "Institutional directory and appointment documents."
          }
        ]
      }],
      links: [{ label: "Admissions portal · UNAP Graduate School", href: "https://admision.postgradounap.edu.pe/" }]
    }
  },
  {
    id: "medical-education",
    kind: "professional",
    tags: [
      "Technical Leadership",
      "TypeScript",
      "Frontend",
      "UX/UI",
      "EdTech"
    ],
    es: {
      slug: "tecnologia-educativa-medica",
      title: "MedMind · Tecnología educativa médica",
      category: "Educación · Salud",
      summary: "MedMind combina tecnología educativa, aprendizaje adaptativo y acompañamiento profesional para la preparación del ENAM y el Residentado Médico en Perú.",
      role: "Liderazgo técnico y desarrollo frontend",
      period: "Desde julio de 2025",
      sections: [
        {
          heading: "El contexto",
          body: "La plataforma orienta la preparación médica a través de recursos digitales, práctica, recorridos de aprendizaje y evaluación del rendimiento."
        },
        {
          heading: "Mi participación",
          body: "Participo en el liderazgo técnico y el desarrollo frontend, colaborando en la evolución de interfaces y funcionalidades educativas con el equipo de MedMind. Mi contribución se enfoca en la experiencia de aprendizaje y la implementación técnica de sus interfaces."
        },
        {
          heading: "Trabajo en equipo",
          body: "MedMind es una plataforma de su organización y equipo. Las capturas documentan mi participación profesional, no una atribución de autoría o propiedad exclusiva."
        }
      ],
      showcases: [
        {
          id: "medmind",
          title: "MedMind · Plataforma educativa",
          href: "https://medmind.com.pe/",
          images: [
            {
              src: "/images/projects/medmind/inicio.webp",
              width: 1600,
              height: 911,
              alt: "Página pública de MedMind para la preparación médica.",
              caption: "Portal público de MedMind."
            },
            {
              src: "/images/projects/medmind/intranet.webp",
              width: 1900,
              height: 891,
              alt: "Intranet de estudiante de MedMind con recursos, metas y seguimiento en cuenta de demostración.",
              caption: "Intranet del estudiante y herramientas de aprendizaje. Cuenta de demostración."
            },
            {
              src: "/images/projects/medmind/practica.webp",
              width: 1523,
              height: 947,
              alt: "Recorrido de práctica inteligente de Pediatría con nodos de aprendizaje e indicadores de avance en cuenta de demostración.",
              caption: "Recorrido de práctica inteligente y seguimiento de aprendizaje. Cuenta de demostración."
            }
          ]
        }
      ],
      links: [
        {
          label: "Conocer MedMind",
          href: "https://medmind.com.pe/"
        }
      ]
    },
    en: {
      slug: "medical-education",
      title: "MedMind · Medical education technology",
      category: "Education · Healthcare",
      summary: "MedMind combines educational technology, adaptive learning and professional support for ENAM and medical residency exam preparation in Peru.",
      role: "Technical leadership and frontend development",
      period: "Since July 2025",
      sections: [
        {
          heading: "Context",
          body: "The platform supports medical exam preparation through digital resources, practice, learning paths and performance assessment."
        },
        {
          heading: "My contribution",
          body: "I contribute technical leadership and frontend development, working with the MedMind team to evolve interfaces and educational features. My work focuses on learning experiences and the technical implementation of their interfaces."
        },
        {
          heading: "Teamwork",
          body: "MedMind is a platform of its organization and team. These screenshots document my professional contribution, not sole authorship or ownership."
        }
      ],
      showcases: [
        {
          id: "medmind",
          title: "MedMind · Educational platform",
          href: "https://medmind.com.pe/",
          images: [
            {
              src: "/images/projects/medmind/inicio.webp",
              width: 1600,
              height: 911,
              alt: "Public MedMind homepage for medical exam preparation.",
              caption: "Public MedMind website."
            },
            {
              src: "/images/projects/medmind/intranet.webp",
              width: 1900,
              height: 891,
              alt: "MedMind student portal with resources, goals and progress tracking in a demo account.",
              caption: "Student portal and learning tools. Demo account."
            },
            {
              src: "/images/projects/medmind/practica.webp",
              width: 1523,
              height: 947,
              alt: "Pediatrics learning path featuring practice nodes and progress indicators in a demo account.",
              caption: "Intelligent practice and learning progress. Demo account."
            }
          ]
        }
      ],
      links: [
        {
          label: "Discover MedMind",
          href: "https://medmind.com.pe/"
        }
      ]
    }
  },
  {
    id: "selva-stack",
    kind: "initiative",
    initiativeGroup: "leadership",
    tags: [
      "Leadership",
      "CivicTech",
      "Social Innovation",
      "Amazonía"
    ],
    es: {
      slug: "selva-stack",
      title: "Selva Stack",
      seoTitle: "Selva Stack · Vicepresidencia e innovación tecnológica amazónica",
      category: "Liderazgo · Innovación tecnológica",
      summary: "Organización de Loreto que impulsa el talento digital amazónico mediante proyectos tecnológicos reales, formación práctica y soluciones con propósito social.",
      role: "Vicepresidente y miembro fundador",
      period: "Desde el 6 de noviembre de 2026",
      sections: [
        {
          heading: "La organización",
          body: "Selva Stack promueve la construcción de tecnología adaptada al contexto amazónico, conectando el aprendizaje práctico de jóvenes con necesidades de comunidades, instituciones y organizaciones."
        },
        {
          heading: "Mi participación",
          body: "Desde la vicepresidencia y como miembro fundador, contribuyo a promover la innovación, impulsar iniciativas tecnológicas, acompañar sus avances y representar proyectos colaborativos. Mi enfoque es conectar talento, tecnología y oportunidades desde Loreto."
        },
        {
          heading: "Una iniciativa colaborativa",
          body: "EcoAlerta Loreto es una de las iniciativas de Selva Stack. Mi participación se centra en el seguimiento de avances y la presentación y promoción del proyecto como parte de un esfuerzo de equipo."
        }
      ],
      links: [
        {
          label: "Conocer Selva Stack",
          href: "https://www.selvastack.org.pe/es"
        }
      ]
    },
    en: {
      slug: "selva-stack",
      title: "Selva Stack",
      seoTitle: "Selva Stack · Vice presidency and Amazonian technology innovation",
      category: "Leadership · Technology innovation",
      summary: "An organization in Loreto that supports Amazonian digital talent through real technology projects, practical training and solutions with social purpose.",
      role: "Vice President and founding member",
      period: "Since November 6, 2026",
      sections: [
        {
          heading: "The organization",
          body: "Selva Stack promotes technology adapted to the Amazonian context, connecting practical learning for young people with the needs of communities, institutions and organizations."
        },
        {
          heading: "My contribution",
          body: "As Vice President and a founding member, I contribute to promoting innovation, advancing technology initiatives, following their progress and presenting collaborative projects. My focus is connecting talent, technology and opportunities from Loreto."
        },
        {
          heading: "A collaborative initiative",
          body: "EcoAlerta Loreto is one of Selva Stack’s initiatives. My contribution focuses on following its progress, presenting and promoting the project as part of a team effort."
        }
      ],
      links: [
        {
          label: "Discover Selva Stack",
          href: "https://www.selvastack.org.pe/es"
        }
      ]
    }
  },
  {
    id: "ecoalerta",
    kind: "initiative",
    initiativeGroup: "leadership",
    tags: [
      "CivicTech",
      "Environmental Monitoring",
      "Project Promotion"
    ],
    es: {
      slug: "ecoalerta",
      title: "EcoAlerta Loreto",
      seoTitle: "EcoAlerta Loreto: tecnología y participación ambiental",
      category: "Innovación social · Medioambiente",
      status: "Iniciativa colaborativa",
      summary: "Proyecto de Selva Stack que conecta participación ciudadana y tecnología para identificar y monitorear focos de contaminación en la Amazonía peruana.",
      role: "Seguimiento de avances, promoción y presentación del proyecto",
      sections: [
        {
          heading: "La iniciativa",
          body: "EcoAlerta ofrece una plataforma web y aplicación móvil con reportes ambientales geolocalizados, visualización de información y seguimiento de incidentes. La iniciativa cuenta con el apoyo de Impacto Bicentenario y Wildlife Conservation Society (WCS)."
        },
        {
          heading: "Mi participación",
          body: "Como vicepresidente y miembro fundador de Selva Stack, acompaño el seguimiento de avances y contribuyo a la promoción y presentación de EcoAlerta."
        },
        {
          heading: "Autoría colaborativa",
          body: "El proyecto es fruto del trabajo del equipo de Selva Stack. Mi participación se enmarca en el liderazgo organizacional y no implica atribuirme la autoría técnica exclusiva de la aplicación."
        }
      ],
      showcases: [
        {
          id: "ecoalerta",
          title: "EcoAlerta Loreto · Plataforma web y aplicación móvil",
          href: "https://ecoalerta.selvastack.org.pe/",
          images: [
            {
              src: "/images/projects/ecoalerta/app.webp",
              width: 1294,
              height: 678,
              alt: "Presentación de la aplicación móvil EcoAlerta para reportar incidentes ambientales.",
              caption: "Aplicación móvil y monitoreo ambiental."
            },
            {
              src: "/images/projects/ecoalerta/reportes.webp",
              width: 1887,
              height: 926,
              alt: "Mapa de calor de reportes ambientales en Iquitos con filtros de fecha, estado y residuos.",
              caption: "Mapa de calor y exploración de reportes ciudadanos."
            },
            {
              src: "/images/projects/ecoalerta/puntos-criticos.webp",
              width: 1895,
              height: 925,
              alt: "Mapa de puntos críticos de residuos y panel de recurrencia de reportes.",
              caption: "Consulta de puntos críticos y reportes recurrentes."
            }
          ]
        }
      ],
      links: [
        {
          label: "Conocer EcoAlerta",
          href: "https://ecoalerta.selvastack.org.pe/"
        },
        {
          label: "Conocer Selva Stack",
          href: "https://www.selvastack.org.pe/es"
        }
      ]
    },
    en: {
      slug: "ecoalerta",
      title: "EcoAlerta Loreto",
      seoTitle: "EcoAlerta Loreto: technology and environmental participation",
      category: "Social innovation · Environment",
      status: "Collaborative initiative",
      summary: "A Selva Stack project connecting citizen participation and technology to identify and monitor pollution hotspots in the Peruvian Amazon.",
      role: "Project progress monitoring, promotion and presentation",
      sections: [
        {
          heading: "The initiative",
          body: "EcoAlerta offers a web platform and mobile app with geolocated environmental reports, information visualization and incident tracking. The initiative has support from Impacto Bicentenario and the Wildlife Conservation Society (WCS)."
        },
        {
          heading: "My contribution",
          body: "As Vice President and a founding member of Selva Stack, I follow project progress and contribute to EcoAlerta’s promotion and presentation."
        },
        {
          heading: "Collaborative authorship",
          body: "The project reflects the work of the Selva Stack team. My contribution is part of organizational leadership, not a claim of sole technical authorship of the app."
        }
      ],
      showcases: [
        {
          id: "ecoalerta",
          title: "EcoAlerta Loreto · Web platform and mobile app",
          href: "https://ecoalerta.selvastack.org.pe/",
          images: [
            {
              src: "/images/projects/ecoalerta/app.webp",
              width: 1294,
              height: 678,
              alt: "EcoAlerta mobile app presentation for reporting environmental incidents.",
              caption: "Mobile app and environmental monitoring."
            },
            {
              src: "/images/projects/ecoalerta/reportes.webp",
              width: 1887,
              height: 926,
              alt: "Heatmap of environmental reports in Iquitos with date, status and waste filters.",
              caption: "Heatmap and citizen report exploration."
            },
            {
              src: "/images/projects/ecoalerta/puntos-criticos.webp",
              width: 1895,
              height: 925,
              alt: "Map of critical waste hotspots with a panel of recurring reports.",
              caption: "Critical hotspots and recurring reports."
            }
          ]
        }
      ],
      links: [
        {
          label: "Discover EcoAlerta",
          href: "https://ecoalerta.selvastack.org.pe/"
        },
        {
          label: "Discover Selva Stack",
          href: "https://www.selvastack.org.pe/es"
        }
      ]
    }
  },
  {
    id: "marketplace", kind: "initiative", tags: ["TypeScript", "NestJS", "PostgreSQL", "React"],
    es: {
      slug: "marketplace-digital", title: "Marketplace digital", category: "E-commerce · Emprendimiento", status: "En desarrollo",
      summary: "Iniciativa propia para conectar comercios y consumidores mediante un catálogo multivendedor y una experiencia de compra organizada.",
      sections: [
        { heading: "La necesidad", body: "Encontrar productos disponibles en comercios locales puede requerir consultar muchos canales. La propuesta es reunir información útil de productos y vendedores en una experiencia sencilla." },
        { heading: "Diseño del producto", body: "La primera versión plantea catálogos, fichas de producto, inventario y gestión de vendedores. Los pedidos, pagos y facturación requieren reglas claras y se incorporarán según el alcance validado." },
        { heading: "Arquitectura propuesta", body: "El planteamiento contempla un frontend web, servicios API separados por dominio y una base relacional para productos, vendedores e inventario. Es un producto en desarrollo, no una tienda operativa ni una promesa de fecha de lanzamiento." }
      ]
    },
    en: {
      slug: "digital-marketplace", title: "Digital marketplace", category: "E-commerce · Entrepreneurship", status: "In development",
      summary: "An independent initiative to connect retailers and consumers through a multi-vendor catalog and an organized shopping experience.",
      sections: [
        { heading: "The need", body: "Finding available products at local retailers can mean checking multiple channels. The proposal brings useful product and vendor information together in a simple experience." },
        { heading: "Product design", body: "The initial version proposes catalogs, product details, inventory and seller management. Orders, payments and invoicing require clear rules and will follow the validated scope." },
        { heading: "Proposed architecture", body: "The concept is a web frontend, domain-oriented API services and a relational database for products, vendors and inventory. This is in development, not an operating shop or launch-date promise." }
      ]
    }
  },
  {
    id: "mentu", kind: "initiative", tags: ["EdTech", "UX/UI", "Product Design"],
    es: {
      slug: "mentu", title: "Mentu", seoTitle: "Mentu: plataforma de preparación académica", category: "Educación · Producto digital", status: "En desarrollo",
      summary: "Iniciativa educativa para facilitar la preparación académica mediante bancos de preguntas, práctica y seguimiento del aprendizaje.",
      sections: [
        { heading: "La necesidad", body: "Quienes se preparan para una evaluación necesitan práctica organizada, recursos claros y una forma de identificar qué temas deben reforzar." },
        { heading: "La propuesta", body: "Mentu plantea un entorno de aprendizaje con preguntas organizadas por temas, sesiones de práctica y retroalimentación que permita tomar decisiones sobre el estudio." },
        { heading: "Qué estoy construyendo", body: "El enfoque inicial es validar el flujo de práctica y el diseño modular del banco de preguntas. Las funcionalidades y modalidades se incorporarán según la validación del producto; la iniciativa sigue en desarrollo." }
      ]
    },
    en: {
      slug: "mentu", title: "Mentu", seoTitle: "Mentu: academic preparation platform", category: "Education · Digital product", status: "In development",
      summary: "An educational initiative to support academic preparation through question banks, practice and learning progress.",
      sections: [
        { heading: "The need", body: "People preparing for assessments need organized practice, clear resources and a way to identify the topics they should reinforce." },
        { heading: "The proposal", body: "Mentu proposes a learning environment with questions organized by topic, practice sessions and feedback to support study decisions." },
        { heading: "What I am building", body: "The initial focus is validating the practice flow and modular question bank design. Features and learning modes will follow product validation; the initiative is still in development." }
      ]
    }
  },
  {
    id: "brofit", kind: "initiative", tags: ["Product Design", "FitnessTech", "UX/UI"],
    es: {
      slug: "brofit", title: "BROFIT", seoTitle: "BROFIT: acceso flexible a gimnasios en Iquitos", category: "FitnessTech · Membresías", status: "En desarrollo",
      summary: "Propuesta de pases y membresías flexibles que conecta usuarios con gimnasios de Iquitos.",
      sections: [
        { heading: "La necesidad", body: "Las personas pueden necesitar entrenar en distintos lugares según sus horarios, ubicación y preferencias. Una membresía tradicional no siempre se adapta a esa variedad." },
        { heading: "La propuesta", body: "BROFIT explora un modelo de acceso mediante pases y membresías, con un catálogo de gimnasios y reglas de uso claras para usuarios y establecimientos." },
        { heading: "Estado del producto", body: "La propuesta está en fase de diseño y desarrollo. Los acuerdos con establecimientos, precios y modalidades necesitan validación antes de ofrecer el servicio." }
      ]
    },
    en: {
      slug: "brofit", title: "BROFIT", seoTitle: "BROFIT: flexible gym access in Iquitos", category: "FitnessTech · Memberships", status: "In development",
      summary: "A proposal for flexible passes and memberships connecting people with gyms in Iquitos.",
      sections: [
        { heading: "The need", body: "People may need to train in different places according to schedules, location and preferences. Traditional memberships do not always accommodate that variety." },
        { heading: "The proposal", body: "BROFIT explores access through passes and memberships, with a gym catalog and clear usage rules for users and establishments." },
        { heading: "Product status", body: "The proposal is in design and development. Partnerships, pricing and access options need validation before the service is offered." }
      ]
    }
  },
  {
    id: "from-iquitos", kind: "article", tags: ["Product Thinking", "Software", "Iquitos"],
    es: {
      slug: "desarrollar-software-desde-iquitos", title: "Desarrollar software desde Iquitos: del problema al producto", category: "Producto · Desarrollo",
      summary: "Un método para construir soluciones digitales a partir de problemas del entorno, antes de decidir qué tecnología utilizar.",
      sections: [
        { heading: "Entender antes de construir", body: "Empieza por observar un proceso real: quién participa, qué información necesita, dónde se producen esperas y qué decisiones son difíciles. En Iquitos, también conviene preguntar cómo acceden las personas a internet y a qué dispositivos tienen acceso. No asumas que todas las personas usan la aplicación en las mismas condiciones." },
        { heading: "Convertir una necesidad en un alcance", body: "Describe un recorrido de usuario de principio a fin y selecciona la menor funcionalidad que permita resolverlo. Por ejemplo, en un catálogo comercial, una búsqueda que devuelve disponibilidad y datos claros puede ser más valiosa inicialmente que incorporar pagos, mensajería y recomendaciones sin validar la necesidad." },
        { heading: "Medir y aprender", body: "Prueba el flujo con usuarios que representen el contexto real. Registra dificultades observables, como campos que no se entienden o pasos repetidos. Establece una métrica de éxito apropiada antes de ampliar el alcance. La arquitectura debe permitir iterar, sin convertir un prototipo en un sistema complejo antes de tiempo." }
      ]
    },
    en: {
      slug: "building-software-from-iquitos", title: "Building software from Iquitos: from problem to product", category: "Product · Development",
      summary: "A method for building digital solutions around local needs before deciding which technology to use.",
      sections: [
        { heading: "Understand before building", body: "Observe a real workflow: who participates, what information they need, where delays occur and which decisions are difficult. In Iquitos, ask how people access the internet and devices. Do not assume everyone uses the application under the same conditions." },
        { heading: "Turn a need into scope", body: "Describe an end-to-end user journey and select the smallest feature that addresses it. In a commercial catalog, search with availability and clear product data might initially be more valuable than adding payments, chat and recommendations before validating the need." },
        { heading: "Measure and learn", body: "Test the workflow with representative users. Record observable problems, such as unclear fields or repeated steps. Define an appropriate success metric before expanding scope. Architecture should enable iteration without turning a prototype into an unnecessarily complex system." }
      ]
    }
  },
  {
    id: "institutional-workflows", kind: "article", tags: ["Workflow", "UX/UI", "Software Architecture"],
    es: {
      slug: "digitalizar-procesos-institucionales", title: "Cómo digitalizar un proceso institucional sin trasladar el problema", category: "Arquitectura · Gestión",
      summary: "Criterios para modelar estados, responsabilidades y validaciones en sistemas de gestión institucional.",
      sections: [
        { heading: "Modelar estados y responsabilidades", body: "Antes de construir una pantalla, identifica los estados que atraviesa un trámite, quién puede cambiar cada uno y qué datos se requieren para avanzar. Un diagrama de estados permite discutir reglas con los responsables sin depender de detalles de implementación." },
        { heading: "Validar en la interfaz y en el servidor", body: "Los mensajes de ayuda y validación en la interfaz mejoran la experiencia, pero las reglas de autorización y transiciones deben comprobarse en el servidor. Registra los cambios relevantes con fecha y responsable, limita el acceso a datos personales y define qué debe ocurrir ante errores." },
        { heading: "Simplificar con evidencia", body: "Prueba expedientes ficticios o anonimizados que representen casos normales y excepciones. Evalúa si es posible entender el estado de una solicitud sin intercambiar mensajes adicionales. Los indicadores de mejora deben derivarse de mediciones reales y no de suposiciones." }
      ]
    },
    en: {
      slug: "digitizing-institutional-workflows", title: "Digitizing institutional workflows without moving the problem", category: "Architecture · Management",
      summary: "Guidelines for modeling states, responsibilities and validation in institutional systems.",
      sections: [
        { heading: "Model states and responsibilities", body: "Before building a screen, identify the states a request passes through, who can change each one and what data is required. A state diagram helps teams discuss rules without depending on implementation details." },
        { heading: "Validate in the interface and on the server", body: "Interface guidance improves the experience, but authorization and transition rules must be enforced server-side. Record relevant changes with dates and responsible roles, restrict personal-data access and define outcomes for errors." },
        { heading: "Simplify with evidence", body: "Test fictitious or anonymized records representing normal and exceptional cases. Evaluate whether a request's state is understandable without extra messages. Improvement metrics should come from real measurement rather than assumptions." }
      ]
    }
  },
  {
    id: "maps", kind: "article", tags: ["Leaflet", "React", "GeoJSON"],
    es: {
      slug: "mapas-interactivos-react-leaflet", title: "Cómo diseñar mapas interactivos con React y Leaflet", category: "Frontend · Datos geográficos",
      summary: "Principios para integrar datos geográficos, capas y marcadores en interfaces web accesibles.",
      sections: [
        { heading: "Preparar la información geográfica", body: "Define qué entidades se representan, sus coordenadas y qué atributos son necesarios para la consulta. GeoJSON puede separar geometrías y propiedades; recuerda que sus posiciones se expresan como longitud y latitud, mientras que muchas APIs de mapas reciben latitud y longitud." },
        { heading: "Separar mapa y datos", body: "En React, monta el contenedor de Leaflet con una altura explícita y administra sus instancias de forma que se limpien al desmontar el componente. Carga capas y marcadores desde datos preparados, evita recrear el mapa en cada render y conserva la atribución del proveedor de mapas." },
        { heading: "Diseñar para diferentes condiciones", body: "Incluye filtros claros, estados de carga y una alternativa textual cuando el mapa no sea suficiente. Para catálogos científicos, protege ubicaciones sensibles antes de publicar coordenadas. Valida el comportamiento en un dispositivo móvil y con conexiones lentas." }
      ]
    },
    en: {
      slug: "interactive-maps-react-leaflet", title: "Designing interactive maps with React and Leaflet", category: "Frontend · Geographic data",
      summary: "Principles for integrating geographic data, layers and markers into accessible web interfaces.",
      sections: [
        { heading: "Prepare geographic information", body: "Define the entities represented, their coordinates and essential query attributes. GeoJSON can separate geometries and properties; its positions use longitude then latitude, while many mapping APIs accept latitude then longitude." },
        { heading: "Separate map and data", body: "In React, give Leaflet's container an explicit height and clean up instances when the component unmounts. Load layers and markers from prepared data, avoid recreating the map on every render and preserve map-provider attribution." },
        { heading: "Design for varying conditions", body: "Provide clear filters, loading states and textual alternatives when maps alone are insufficient. For scientific catalogs, protect sensitive locations before publishing coordinates. Test mobile devices and slow connections." }
      ]
    }
  },
  {
    id: "education-architecture", kind: "article", tags: ["EdTech", "TypeScript", "Architecture"],
    es: {
      slug: "arquitectura-plataformas-educativas", title: "Arquitectura de una plataforma de preparación académica", category: "EdTech · Arquitectura",
      summary: "Cómo separar el banco de preguntas, las sesiones de práctica y el progreso en un producto educativo.",
      sections: [
        { heading: "Diseñar el dominio", body: "Una pregunta no es lo mismo que un intento. El banco contiene el contenido y sus revisiones; una sesión registra qué preguntas se muestran; los intentos guardan respuestas y resultados. Separarlos facilita mantener el historial aunque se corrija el material." },
        { heading: "Definir operaciones", body: "El frontend puede presentar ejercicios y retroalimentación, mientras una API aplica las reglas de acceso y corrección. Una base relacional puede conservar relaciones entre temas, preguntas, sesiones e intentos. La selección adaptativa se puede desarrollar después de validar una práctica sencilla." },
        { heading: "Evaluar el producto", body: "Prioriza que la persona entienda qué está practicando, por qué una respuesta no es correcta y qué sigue. No confundas actividad con aprendizaje demostrado: los indicadores deben ser explicables y basarse en datos que el sistema realmente registra." }
      ]
    },
    en: {
      slug: "educational-platform-architecture", title: "Architecture of an academic preparation platform", category: "EdTech · Architecture",
      summary: "Separating question banks, practice sessions and progress in an educational product.",
      sections: [
        { heading: "Design the domain", body: "A question is not an attempt. The bank contains content and revisions; a session records which questions are shown; attempts store answers and outcomes. Separation helps preserve history even when material is corrected." },
        { heading: "Define operations", body: "The frontend presents exercises and feedback while an API enforces access and grading rules. A relational database can maintain relationships between topics, questions, sessions and attempts. Adaptive selection can follow validation of a straightforward practice experience." },
        { heading: "Evaluate the product", body: "Prioritize helping learners understand what they practice, why answers are incorrect and what comes next. Do not mistake activity for demonstrated learning: indicators should be explainable and based on data the system actually records." }
      ]
    }
  },
  {
    id: "offline", kind: "article", tags: ["PWA", "IndexedDB", "APIs"],
    es: {
      slug: "aplicaciones-web-con-conectividad-intermitente", title: "Diseñar aplicaciones web para conectividad intermitente", category: "Software · Experiencia de usuario",
      summary: "Un patrón de diseño para guardar operaciones localmente y sincronizarlas sin confundir pendientes con envíos confirmados.",
      sections: [
        { heading: "Definir qué debe funcionar sin internet", body: "Empieza por identificar acciones críticas que pueden realizarse sin solicitar datos al servidor. Un formulario puede guardar un borrador localmente, con una cola persistente en IndexedDB, pero consultar información actualizada puede requerir conectividad." },
        { heading: "Sincronización y errores", body: "Cada operación pendiente necesita un identificador estable y un estado visible. Al recuperar conexión, reintenta de forma controlada y utiliza identificadores idempotentes donde la API lo permita para evitar duplicados. Mantén los errores recuperables y confirma el resultado únicamente cuando el servidor lo haya aceptado." },
        { heading: "No confundir promesa con realidad", body: "Prueba pérdida de conexión a mitad de envío, recarga y conflicto de datos. Evita guardar información sensible innecesaria en el dispositivo. Un service worker puede ayudar con recursos estáticos, pero no reemplaza una estrategia de persistencia, sincronización y seguridad." }
      ]
    },
    en: {
      slug: "web-apps-intermittent-connectivity", title: "Designing web applications for intermittent connectivity", category: "Software · User experience",
      summary: "A design pattern for storing operations locally and syncing them without confusing pending actions with confirmed submissions.",
      sections: [
        { heading: "Define what must work offline", body: "Identify critical actions that can run without requesting server data. A form can preserve a local draft with a persistent IndexedDB queue, while accessing current information may require connectivity." },
        { heading: "Synchronization and errors", body: "Each pending operation needs a stable identifier and visible state. When connectivity returns, retry in a controlled way and use idempotent identifiers where the API supports them to avoid duplicates. Preserve recoverable errors and confirm success only after server acceptance." },
        { heading: "Do not confuse promises with reality", body: "Test connection loss mid-submission, reloads and data conflicts. Avoid unnecessarily storing sensitive information on the device. A service worker can help with static resources, but does not replace a persistence, sync and security strategy." }
      ]
    }
  }
];

export function getEditorialEntries(locale: SupportedLocale, kind: EditorialKind) {
  return editorialEntries.filter((entry) => entry.kind === kind).map((entry) => ({ ...entry[locale], id: entry.id, kind, tags: entry.tags, initiativeGroup: entry.initiativeGroup }));
}

export function getEditorialPath(kind: EditorialKind, slug: string, locale: SupportedLocale) {
  const bases = locale === "en"
    ? { professional: "/en/work", initiative: "/en/initiatives", article: "/en/articles" }
    : { professional: "/proyectos", initiative: "/iniciativas", article: "/articulos" };
  return slug ? bases[kind] + "/" + slug : bases[kind];
}

export function getProfessionalProjects(locale: SupportedLocale): Project[] {
  return getEditorialEntries(locale, "professional").map((entry, index) => ({
    id: entry.slug, number: String(index + 1).padStart(2, "0"), title: entry.title,
    tagline: entry.category, discipline: entry.role, category: entry.category,
    description: entry.summary, role: entry.role ? [entry.role] : [], tags: entry.tags,
    featured: true,
  }));
}
