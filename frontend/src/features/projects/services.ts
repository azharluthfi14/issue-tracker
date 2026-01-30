import baseApi from "@/libs/api";
import { useQuery } from "@tanstack/react-query";

export function useProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const response = await baseApi.get("/projects");
      return response.data;
    },
  });
}

export function useDetailProject(projectId: string) {
  return useQuery({
    queryKey: ["detail-project", projectId],
    queryFn: async () => {
      const response = await baseApi.get(`/projects/${projectId}`);
      return response.data;
    },
    enabled: !!projectId,
  });
}
