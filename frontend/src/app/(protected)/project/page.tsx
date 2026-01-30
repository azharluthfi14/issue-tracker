"use client";

import { useProjects } from "@/features/projects/services";
import { ProjectCard } from "./components/project-card";
import { Project } from "@/features/projects/type";
import { useRouter } from "next/navigation";

export default function ProjectPage() {
  const router = useRouter();
  const { data: listProject, isLoading: loadingProject } = useProjects();

  return (
    <div className="space-y-8">
      <h1 className="text-2xl font-bold">Projects Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loadingProject ? (
          <div>Loading...</div>
        ) : (
          listProject.map((project: Project) => (
            <ProjectCard
              key={project.id}
              handleClick={() => router.push(`/project/${project.id}`)}
              title={project.name}
              status={project.status}
              startDate={project.start_date}
              endDate={project.end_date}
            />
          ))
        )}
      </div>
    </div>
  );
}
