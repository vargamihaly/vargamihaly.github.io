import { TechBadge } from "./TechBadge";
import { ExperienceCard } from "./ExperienceCard";
import { EducationCard } from "./EducationCard";
import { ProjectCard } from "./ProjectCard";
import { FileText, Code, Briefcase, GraduationCap, Mail, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

const skills = {
    backendAndArchitecture: [
        { name: ".NET 8/9/10", color: "bg-purple-600" },
        { name: "C#", color: "bg-purple-500" },
        { name: "ASP.NET Core", color: "bg-indigo-600" },
        { name: "Entity Framework", color: "bg-blue-600" },
        { name: "RabbitMQ", color: "bg-orange-500" },
        { name: "Azure SQL", color: "bg-blue-400" }
    ],

    cloudAndDevOps: [
        { name: "Azure", color: "bg-blue-500" },
        { name: "Pulumi", color: "bg-violet-500" },
        { name: "Docker", color: "bg-sky-600" },
        { name: "CI/CD Pipelines", color: "bg-orange-600" },
        { name: "PowerShell", color: "bg-gray-600" }
    ],

    securityAndIdentity: [
        { name: "OAuth 2.0 / OIDC", color: "bg-emerald-600" },
        { name: "Keycloak", color: "bg-emerald-800" }
    ],

    frontendAndDesktop: [
        { name: "TypeScript", color: "bg-blue-500" },
        { name: "WPF & MVVM", color: "bg-cyan-600" }
    ],

    aiAndIntegration: [
        { name: "Python", color: "bg-blue-700" },
        { name: "Azure Databricks", color: "bg-red-500" },
        { name: "Semantic Kernel", color: "bg-pink-600" },
        { name: "Azure OpenAI", color: "bg-blue-600" },
        { name: "RAG Architecture", color: "bg-indigo-500" },
        { name: "AI Agents", color: "bg-violet-600" }
    ],

    methodologies: [
        { name: "SAFe (Scaled Agile)", color: "bg-slate-600" },
        { name: "TDD / Unit Testing", color: "bg-green-600" }
    ]
};

const categoryLabels: Record<string, string> = {
    backendAndArchitecture: "Backend & Core Architecture",
    cloudAndDevOps: "Cloud & DevOps",
    securityAndIdentity: "Security & Identity",
    frontendAndDesktop: "Frontend & Desktop",
    aiAndIntegration: "AI & Modernization",
    methodologies: "Methodologies"
};

const projects = [
  {
    title: "BottleBuddy",
    role: "Founder & Lead Developer",
    period: "2025 - Present",
    description: "A free, non-profit community platform connecting people with returnable bottles with volunteers who collect them. Built as a PWA with an Android app available on the Play Store, featuring real-time messaging, map discovery, and a robust gamification system. Around 120 users.",
    link: "https://bottlebuddy.hu",
    technologies: [".NET 10", "React", "SignalR", "Azure", "PWA", "Leaflet", "TanStack Query", "Web Push"],
  },
  {
    title: "Homelab",
    role: "Self-hosted home automation",
    period: "Ongoing",
    description: "Self-hosted home automation that runs most of my home: Home Assistant on Raspberry Pi, Zigbee2MQTT / MQTT, WireGuard VPN for remote access and a NAS, plus custom integrations such as syncing a BLE body scale to Garmin Connect.",
    technologies: ["Home Assistant", "Raspberry Pi", "Zigbee2MQTT", "MQTT", "WireGuard", "Linux"],
  }
];

const experiences = [
  {
    title: "Senior Software Engineer",
    company: "HEITEC Hungary Kft.",
    period: "Jan 2026 - Present",
    description: "External backend developer on a client's distributed B2B e-commerce platform. Building and operating cloud-native .NET 10 services on Azure — Durable Functions orchestrations, ASP.NET Core REST APIs, EF Core / Azure SQL — with responsibility for the end-to-end integrity of long-running, data-heavy workflows and for production reliability across the platform. Working in an AI-first workflow with Claude Code integrated into Azure DevOps: automated AI review on every pull request, reusable agent skills and guardrails for AI-written code.",
    technologies: ["Azure Durable Functions", "Azure", "Pulumi", ".NET 10", "C#", "TypeScript", "Azure Databricks", "Python", "Azure DevOps", "Azure SQL", "Claude Code"],
  },
  {
    title: "Senior Software Engineer",
    company: "BlackBelt Technology Kft.",
    period: "Sep 2021 - Jan 2026",
    description: "Client: ELPRO-BUCHS AG (Switzerland) — a platform for monitoring, auditing and alarming on sensor data. Built new web applications and modernized legacy systems in an international SAFe team, migrated authentication to OpenID Connect / OAuth 2.0, and designed and built the Keycloak-based authorization service for identities, groups and permissions, used by 6 enterprise applications — from architecture and data model to APIs and parts of the React UI.",
    technologies: [".NET 8", "C#", "React", "Keycloak", "OAuth 2.0 / OIDC", "RabbitMQ", "MSSQL", "MongoDB", "Azure", "WPF"],
  },
  {
    title: ".NET Instructor",
    company: "Soter-Line Educational Center",
    period: "Sep 2022 - Sep 2023",
    description: "Designed and taught 2 courses on .NET and software design, with an emphasis on design patterns, for about 30 students.",
    technologies: [".NET", "Design Patterns", "Software Architecture"],
  },
  {
    title: "Software Development Engineer",
    company: "Evosoft Hungary Kft.",
    period: "Jun 2018 - Sep 2021",
    description: "Test-Infrastructure team of 8 building UI test automation tooling for Siemens TIA Portal. Built a WPF/MVVM recorder that captures UI controls via Microsoft Active Accessibility (MSAA) so testers can compose complex UI functional tests, and the C# interpreter that executes the XML-defined test scenarios (around 100 automated UI tests) against the TIA Portal UI. Maintained the WPF/WCF test-scenario editor and .NET Web API services.",
    technologies: ["C#", "WPF", "MVVM", "WCF", "MSAA", "MSSQL", "NUnit"],
  },
  {
    title: "Software Test Automation Engineer",
    company: "Evosoft Hungary Kft.",
    period: "Feb 2017 - Jun 2018",
    description: "Improved the existing automation environment and designed new automated tests for Siemens TIA Portal, used worldwide. Built and maintained the test environment for its integration and smoke tests.",
    technologies: ["PowerShell", "Batch", "Test Automation"],
  },
  {
    title: "Software QA Analyst",
    company: "star/trac Supply chain solution GmbH",
    period: "Sep 2015 - Feb 2017",
    description: "Created comprehensive end-to-end test plans. Performed functionality, stability, and performance testing for supply chain solutions.",
    technologies: ["Java EE", "Spring", "Hibernate", "QA"],
  },
];

const education = [
  {
    title: "Computer Scientist (BSc)",
    institution: "University of Nyíregyháza",
    period: "2010 - 2014",
    isCertification: false,
  },
  {
    title: "ISTQB Foundation Level",
    institution: "ISTQB",
    period: "2018",
    isCertification: true,
  },
  {
    title: "Programming in C# (70-483)",
    institution: "Course",
    period: "2019",
    isCertification: false,
  },
  {
    title: "Secure Desktop Application Development in C#",
    institution: "SCADEMY",
    period: "2020",
    isCertification: true,
  },
];

export function MainContent() {
  return (
    <main className="flex-1 min-h-screen p-6 lg:p-8 xl:p-12 overflow-y-auto">
      {/* Header path */}
      <div className="text-sm text-muted-foreground font-mono mb-8 animate-fade-in">
        <span className="text-primary">vargamihaly</span>
        <span className="mx-1">/</span>
        <span>README</span>
        <span className="text-muted-foreground">.md</span>
      </div>

      {/* Hero Section */}
      <section className="mb-12 animate-slide-up">
        <h2 className="text-3xl lg:text-4xl font-mono font-bold text-foreground mb-4">
          Hi 👋, I'm Mihály Varga
        </h2>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-3xl mb-6">
          I'm a senior software engineer with 10+ years in software — from QA and test automation to building
          cloud-native .NET systems on Azure. I care about clean architecture and DDD, secure-by-design software
          (identity, authorization), and systems that stay reliable in production. I'm currently deepening my
          focus on application security.
        </p>
        
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <a href="mailto:contact@mihaly-varga.com">
              <Mail className="w-4 h-4 mr-2" />
              Get in Touch
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a href="/Varga_Mihaly_CV.pdf" target="_blank" rel="noopener noreferrer">
              <FileText className="w-4 h-4 mr-2" />
              Download CV
            </a>
          </Button>
        </div>
      </section>

        {/* Technologies Section  */}
        <section className="mb-12">
            <div className="flex items-center gap-3 mb-6">
                <Code className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-mono font-bold text-foreground">Technologies I've Worked With</h2>
            </div>

            <div className="grid gap-6 animate-slide-up" style={{ animationDelay: "100ms" }}>
                {Object.entries(skills).map(([key, items]) => (
                    <div key={key}>
                        <h3 className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
                            {categoryLabels[key] || key}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {items.map((tech) => (
                                <TechBadge key={tech.name} name={tech.name} color={tech.color} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>

      {/* Side Projects Section */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <Rocket className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-mono font-bold text-foreground">Non-Profit & Side Projects</h2>
        </div>
        <div className="grid gap-6 md:grid-cols-1">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.title}
              {...project}
              delay={index * 100}
            />
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <Briefcase className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-mono font-bold text-foreground">Work Experience</h2>
        </div>
        <div className="space-y-0">
          {experiences.map((exp, index) => (
            <ExperienceCard
              key={exp.title + exp.company}
              {...exp}
              delay={index * 100}
            />
          ))}
        </div>
      </section>

      {/* Education Section */}
      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <GraduationCap className="w-6 h-6 text-primary" />
          <h2 className="text-2xl font-mono font-bold text-foreground">Education & Certifications</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {education.map((edu, index) => (
            <EducationCard
              key={edu.title}
              {...edu}
              delay={index * 100}
            />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-8 border-t border-border text-center text-muted-foreground text-sm">
        <p>© {new Date().getFullYear()} Mihály Varga. Built with passion for clean code.</p>
      </footer>
    </main>
  );
}
