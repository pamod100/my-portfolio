export const heroTechnologies = [
  "Java", "C#", "C++", "JavaScript", "PHP", "HTML5", "CSS3", "MySQL", "SQL Server",
  ".NET", "Android Studio", "SQLite", "Firebase", "Git", "GitHub", "Bootstrap", "Tailwind CSS", "Figma", "Postman",
];

const icons: Record<string, string> = {
  Java: "java", "Java (Android)": "java", "C#": "csharp", "C++": "cplusplus",
  JavaScript: "javascript", PHP: "php", HTML5: "html5", CSS3: "css3", MySQL: "mysql",
  "SQL Server": "microsoftsqlserver", ".NET": "dotnetcore", "ASP.NET Core": "dotnetcore",
  "Android Studio": "androidstudio", "Android SDK": "android", SQLite: "sqlite",
  Firebase: "firebase", Git: "git", GitHub: "github", Bootstrap: "bootstrap",
  "Tailwind CSS": "tailwindcss", Figma: "figma", Postman: "postman",
  Jira: "jira", XML: "xml", "Material Design": "materialui",
};

export function technologyLogo(name: string) {
  return icons[name] ? `/technology/${icons[name]}.svg` : undefined;
}

export const skillGroups = [
  { title: "Programming Languages", items: ["Java", "C#", "C++", "JavaScript", "PHP", "SQL"] },
  { title: "Web Development", items: ["HTML5", "CSS3", "AJAX", "ASP.NET Core", "Bootstrap", "Tailwind CSS", "REST APIs"] },
  { title: "Mobile Development", items: ["Android Studio", "Android SDK", "Java (Android)", "XML", "Material Design"] },
  { title: "Database Technologies", items: ["MySQL", "SQL Server", "SQLite", "Firebase", "Normalization (1NF–3NF)"] },
  { title: "Development Tools", items: ["Git", "GitHub", "Figma", "Postman", "Jira", "ClickUp"] },
  { title: "Software Engineering and QA", items: ["Agile / Scrum", "SDLC", "OOP", "SOA", "RBAC", "Black-box testing"] },
];
