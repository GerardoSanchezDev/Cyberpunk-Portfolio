"use client"

import { Github, Linkedin, Mail, MapPin, Calendar, Code, Database, Container } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function DeveloperInfo() {
  const socialLinks = [
    { icon: Github, label: "GitHub", href: "https://github.com/gerardosanchezdev", color: "text-white" },
    { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/alan-gerardo-sanchez-luna", color: "text-blue-400" },
    { icon: Mail, label: "Email", href: "mailto:gerardo.sanchez.dev@outlook.com", color: "text-orange-500" },
  ]

  const skills = [
    { icon: Code, label: "Frontend", tech: "Angular, Vuejs, React, Next.js, TypeScript, Javascript, JQuery, Ajax, Bootstrap, Material, Tailwind" },
    { icon: Database, label: "Backend", tech: "Node.js, Expressjs, Nestjs, PHP, Laravel, C#, .Net, Java, Spring Boot, PostgreSQL, MySQL " },
    { icon: Container, label: "Tools / DevOps", tech: "Git, Docker, CI/CD, AWS" },
  ]

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="bg-gray-900 border border-gray-800 rounded p-4 md:p-6 hover:shadow-lg hover:shadow-orange-500/20">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-4 md:mb-6">
          <div className="text-center sm:text-left">
            <h1 className="text-xl md:text-2xl font-bold text-white">Gerardo Sanchez</h1>
            <p className="text-orange-500 font-mono text-sm md:text-sm">FULL_STACK_DEVELOPER.exe</p>
          </div>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <MapPin className="w-4 h-4 text-gray-300" />
            <span className="text-sm md:text-sm text-gray-300">Chihuahua, México</span>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <Calendar className="w-4 h-4 text-gray-300" />
            <span className="text-sm md:text-sm text-gray-300">7+ years experience</span>
          </div>
        </div>

        <p className="text-gray-300 text-sm md:text-sm leading-relaxed text-center sm:text-left">
          FullStack Web Developer with 7+ years of experience developing scalable web applications and managing teams. <br />
          Experienced on the entire development cycle, from gathering requirements to deploying the final solution. <br />
          Focused on addressing technical challenges and building secure, scalable, easy-to-use solutions.
        </p>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded p-4 md:p-6">
        <h2 className="text-lg md:text-lg font-bold text-orange-500 mb-4 font-mono text-center sm:text-left">
          SKILL_MATRIX.json
        </h2>
        <div className="space-y-3 md:space-y-4">
          {skills.map((skill, index) => (
            <div key={index} className="flex items-start gap-3">
              <skill.icon className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
              <div className="min-w-0 flex-1">
                <div className="text-sm md:text-sm font-medium text-white">{skill.label}</div>
                <div className="text-xs md:text-xs text-gray-300 break-words">{skill.tech}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded p-4 md:p-6">
        <h2 className="text-lg md:text-lg font-bold text-orange-500 mb-4 font-mono text-center sm:text-left">
          CONNECT.exe
        </h2>
        <div className="space-x-4">
          {socialLinks.map((link, index) => (
            <Button
              key={index}
              variant="ghost"
              asChild
              className=" gap-3 transition-all duration-200 hover:bg-black h-auto py-3"
            >
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                <link.icon className={`w-5 h-5 ${link.color} flex-shrink-0`} />
                <span className="text-sm md:text-sm text-gray-300">{link.label}</span>
              </a>
            </Button>
          ))}
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded p-4">
        <div className="flex items-center justify-center sm:justify-start gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse flex-shrink-0"></div>
          <span className="text-xs md:text-xs text-green-500 font-mono">AVAILABLE_FOR_HIRE</span>
        </div>
        <div className="text-xs md:text-xs text-gray-500 mt-1 text-center sm:text-left">Open to new opportunities</div>
      </div>
    </div>
  )
}
