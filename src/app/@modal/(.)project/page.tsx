"use client";

import { useRouter } from "next/navigation";

import ProjectListSheet from "@/components/project/ProjectListSheet";

export default function ProjectListModal() {
  const router = useRouter();
  return <ProjectListSheet onClose={() => router.back()} />;
}
