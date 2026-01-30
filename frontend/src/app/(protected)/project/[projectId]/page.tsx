"use client";

import { useIssues } from "@/features/issues/services";
import { useDetailProject } from "@/features/projects/services";
import { useParams } from "next/navigation";

export default function DetailProject() {
  const { projectId } = useParams<{ projectId: string }>();
  const { data: issueData } = useIssues(projectId);
  const { data: projectDetail } = useDetailProject(projectId);

  console.log("issueData", issueData);
  console.log("projectDetail", projectDetail);
  return <div>DetailProject</div>;
}
