"use client";

import { useRouter } from "next/navigation";

import ProjectListSheet from "@/components/project/ProjectListSheet";

const ProjectPage = () => {
  const router = useRouter();
  return <ProjectListSheet onClose={() => router.push("/")} />;
};

export default ProjectPage;
