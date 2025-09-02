import { NextResponse } from "next/server"
import type { Project } from "@/lib/types"

export const dynamic = "force-static"

// Mock data - replace with your actual database/CMS
const projects: Project[] = [
  {
    id: "1",
    title: "Cyberpunk Portfolio",
    description: "Cyberpunk portfolio template for software developers.",
    technologies: ["React", "Next.js", "TypeScript"],
    githubUrl: "https://github.com/gerardosanchezdev/cyberpunk-portfolio",
    imageUrl: "/cyberpunk_portolio_screenshot.png",
    featured: false,
    status: "completed",
    completedDate:'2025/09/01'
  },
  {
    id: "2",
    title: "LaSecre",
    description: "Bussiness management tool. Clients. Purchase Orders. Sales. Work Reports. Reporting.",
    technologies: ["Angular", "Typescript", "Nodejs", "Nestjs", "PostgreSQL", "AWS"],
    githubUrl: "https://github.com/gerardosanchezdev/quantum-editor",
    liveUrl: "https://quantum-editor.dev",
    imageUrl: "/lasecre_screenshot.png",
    featured: true,
    status: "in-progress"
  },
  {
    id: "3",
    title: "TendeVentas",
    description: "POS for laundromats and dry cleaners. Inventory and order management. Sales. Reporting",
    technologies: ["PHP", "Laravel", "Javascript", "JQuery", "Ajax", "MySQL"],
    githubUrl: "https://github.com/gerardosanchezdev/blockchain-viz",
    imageUrl: "/tendeventas_screenshot.png",
    featured: false,
    status: "in-progress",
    completedDate:'2018/06/18'
  },
]

export async function GET() {
  try {
    return NextResponse.json(projects)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 })
  }
}
