export interface Project {
  id: string
  title: string
  description: string
  technologies: string[]
  githubUrl?: string
  liveUrl?: string
  imageUrl?: string
  featured: boolean
  status: "completed" | "in-progress" | "archived"
  completedDate?: string
}

export interface DeveloperInfo {
  name: string
  title: string
  bio: string
  location: string
  email: string
  social: {
    github: string
    linkedin: string
    twitter?: string
    website?: string
  }
  skills: {
    frontend: string[]
    backend: string[]
    tools: string[]
  }
  experience: string
}
