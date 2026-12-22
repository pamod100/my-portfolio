import type { Project } from "@/components/ProjectCard";

export const projects: Project[] = [
  {
    category: "Web",
    title: "AgriLease – Agricultural Machinery Rental Platform",
    description:
      "Final HND computing project. Web-based sharing economy marketplace connecting machine owners (Lessors) with farmers (Lessees) across Sri Lanka. Built with Vanilla PHP, MySQL, Tailwind CSS, and JavaScript. Designed and executed a 30-case black-box test plan; developed backend PHP API endpoints for fleet management, booking lifecycle, and the Lessor dashboard. Implemented OWASP security audits, PHP PDO prepared statements, and RBAC with session-based authentication.",
    tags: ["PHP", "MySQL", "Tailwind CSS", "Leaflet.js", "Tesseract.js", "RBAC", "QA", "Agile/Scrum"],
    year: "Nov 2025 – May 2026",
    githubUrl: "https://github.com/pamod100",
    images: [
      "/projects/agrilease-1.png",
      "/projects/agrilease-2.png",
      "/projects/agrilease-3.png",
      "/projects/agrilease-4.png",
      "/projects/agrilease-5.png",
      "/projects/agrilease-6.png",
      "/projects/agrilease-7.png",
      "/projects/agrilease-8.png",
      "/projects/agrilease-9.png",
      "/projects/agrilease-10.png",
      
    ],
  },
  {
    category: "Web",
    title: "KMC Event Management Platform",
    description:
      "SOA-based REST API + web client for the Kandy Municipal Council. Supports event creation/management, participant registration, and public search/filter by date and type. Implemented RBAC with organizer and public dashboards; enables third-party API integrations to eliminate manual data entry.",
    tags: ["ASP.NET Core", "C#", "REST API", "SQL Server", "JavaScript", "RBAC"],
    year: "Feb – Apr 2026",
    githubUrl: "https://github.com/pamod100",
    images: [
      "/projects/kmc-1.png",
      "/projects/kmc-2.png",
      "/projects/kmc-3.png",
      "/projects/kmc-4.png",
      "/projects/kmc-5.png",
      "/projects/kmc-6.png",
      "/projects/kmc-7.png",
      "/projects/kmc-8.png",
      "/projects/kmc-9.png",
      "/projects/kmc-10.png",
    ],
  },
  {
    category: "Web",
    title: "Medicare Plus – Healthcare Web App",
    description:
      "Secure web application to digitize hospital operations and patient-doctor communication. Features Role-Based Access Control with Admin, Doctor, and Patient portals, plus real-time appointment checker and live chat via AJAX. Normalised MySQL database for patient records, appointments, and authentication.",
    tags: ["PHP", "MySQL", "JavaScript", "AJAX", "RBAC", "Bootstrap"],
    year: "Oct – Nov 2025",
    githubUrl: "https://github.com/pamod100",
    images: [
      "/projects/medicare-1.png",
      "/projects/medicare-2.png",
      "/projects/medicare-3.png",
      "/projects/medicare-4.png",
      "/projects/medicare-5.png",
      "/projects/medicare-6.png",
      "/projects/medicare-7.png",
      "/projects/medicare-8.png",
      "/projects/medicare-9.png",
      "/projects/medicare-10.png",
    ],
  },
  {
    category: "Mobile",
    title: "TechCare – Device Repair App",
    description:
      "Native Android application for device repair services with SQLite database for user authentication, booking management, and service records. Built smooth Material Design UI with navigation across repair service categories.",
    tags: ["Java", "XML", "Android Studio", "SQLite", "Material Design", "GitHub"],
    year: "Dec 2025 – Jan 2026",
    githubUrl: "https://github.com/pamod100",
    images: [
      "/projects/techcare-1.png",
      "/projects/techcare-2.png",
      "/projects/techcare-3.png",
      "/projects/techcare-4.png",
      "/projects/techcare-5.png",
      "/projects/techcare-6.png",
      "/projects/techcare-7.png",
      "/projects/techcare-8.png",
      "/projects/techcare-9.png",
      "/projects/techcare-10.png",
    ],
  },
  {
    category: "Mobile",
    title: "BrainPath – Educational Roadmap App",
    description:
      "Mobile application digitizing the Sri Lankan national curriculum into an interactive node-based roadmap. Contributed as QA — conducted functional testing, bug tracking, and participated in Agile sprint reviews across multiple release cycles.",
    tags: ["Android Studio", "REST APIs", "JSON", "Agile/Scrum", "Jira", "Figma"],
    year: "Sep 2025 – Present",
    githubUrl: "https://github.com/pamod100",

  },
  {
    category: "Desktop",
    title: "Little Haven – Bookstore Management",
    description:
      "Management system to digitize bookstore workflows including inventory tracking and sales processing. Implemented CRUD operations, user role management, and data modeling with Java and MySQL using OOP design patterns.",
    tags: ["Java", "MySQL", "JDBC", "CRUD", "OOP"],
    year: "Apr – Jul 2025",
    githubUrl: "https://github.com/pamod100",
    images: [
      "/projects/littlehaven-1.png",
      "/projects/littlehaven-2.png",
      "/projects/littlehaven-3.png",
      "/projects/littlehaven-4.png",
      "/projects/littlehaven-5.png",
      "/projects/littlehaven-6.png",
      "/projects/littlehaven-7.png",
      "/projects/littlehaven-8.png",
      "/projects/littlehaven-9.png",
      "/projects/littlehaven-10.png",
    ],
  },
  {
    category: "Desktop",
    title: "Furniture Village – Ordering System",
    description:
      "Menu-driven C++ console application automating furniture inventory control and order processing. Includes user login, item management, order placement with live inventory updates, and a full SRS document with test cases.",
    tags: ["C++", "OOP", "File Handling", "Menu-Driven Architecture"],
    year: "Feb – Mar 2025",
    githubUrl: "https://github.com/pamod100",
  
  },
  {
    category: "Database",
    title: "TechVille Municipal Database System",
    description:
      "Centralised relational database for municipal management covering citizens, land use, and building permits. Normalised schemas to 3NF, wrote SQL DDL/DML scripts, and validated correctness with a structured black-box test plan.",
    tags: ["MySQL", "SQL", "Schema Design", "Normalisation (3NF)", "Black-Box Testing"],
    year: "Jun 2025",
    githubUrl: "https://github.com/pamod100",
    
  },
];
