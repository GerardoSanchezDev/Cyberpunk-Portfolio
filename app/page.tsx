import type { Metadata } from "next"
import DeveloperInfo from "@/components/developer-info"
import ProjectsSection from "@/components/projects-section"

export const metadata: Metadata = {
  title: "Gerardo Sanchez - Full Stack Developer | Portfolio",
  description:
    `FullStack Web Developer with 7+ years of experience developing scalable web applications and managing teams. /n
    Experienced on the entire cycle of development, from gathering requirements to deploying the final solution../n
    Focused on addressing technical challenges and building secure, easy-to-use solutions.`,
  keywords: ["full stack developer", "Angular", "Next.js", "Java", "Spring Boot", "C#", ".Net", "TypeScript", "Javascript", "PHP", "Laravel", "PostgreSQL", "MySQL", "web development", "portfolio"],
  authors: [{ name: "Gerardo Sanchez" }],
  openGraph: {
    title: "Gerardo Sanchez - Full Stack Developer",
    description: "Experienced full-stack developer specializing in Angular, PHP, and modern web technologies.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gerardo Sanchez - Full Stack Developer",
    description: "Experienced full-stack developer specializing in Angular, PHP, and modern web technologies.",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-black text-white">
      <header className="bg-gray-900 border-b border-gray-800 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-orange-500 font-mono font-bold text-lg tracking-wider">PORTFOLIO_SYSTEM.exe</h1>
              <p className="text-gray-500 text-xs">v4.5.11</p>
            <p className="block md:hidden text-gray-500 text-xs">LAST_DEPLOY: {new Date().toLocaleDateString()}</p>
            </div>
            <div className="hidden md:block text-gray-500 text-xs">LAST_DEPLOY: {new Date().toLocaleDateString()}</div>
          </div>
        </div>
      </header>

      <main className=" mx-auto p-4 md:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:gap-8 lg:grid lg:grid-cols-5">
          {/* Left Side - Developer Info */}
          <div className="lg:col-span-2">
            <DeveloperInfo />
          </div>

          {/* Right Side - Projects */}
          <div className="lg:col-span-3">
            <ProjectsSection />
          </div>
        </div>
      </main>
    </div>
  )
}
