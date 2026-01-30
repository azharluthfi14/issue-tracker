import baseApi from "@/libs/api";
import { useQuery } from "@tanstack/react-query";

export function useIssues(projectId: string) {
  return useQuery({
    queryKey: ["issues", projectId],
    queryFn: async () => {
      const response = await baseApi.get(`/projects/${projectId}/issues`);
      return response.data;
    },
    enabled: !!projectId,
  });
}
