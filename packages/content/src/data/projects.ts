import { getProfessionalProjects } from "./editorial";

export const allProjects = getProfessionalProjects("es");
export const featuredProjects = allProjects.filter((project) => project.featured);
