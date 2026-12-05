export type SkillGroup = { name: string; skills: string[] };
export type Experience = { role: string; company: string; period: string; bullets: string[] };
export type Project = { name: string; description: string; stack: string };
export type Education = { degree: string; institution: string; year: string; result: string };

export const profile = {
  name: 'Mehedi Hasan',
  headline: 'Senior Full-Stack Engineer | AI Chatbot & Cloud Integration',
  email: 'mhrana.csse@gmail.com',
  phone: '+8801751339533',
  location: 'Bangladesh',
  linkedin: 'https://www.linkedin.com/in/mehedi-hasan-5b0921ba/',
  github: 'https://github.com/mhrana007',
  facebook: 'https://www.facebook.com/mehedi.rana.90',
  summary: 'Full-stack Software Engineer specializing in enterprise-grade web applications, microservices, AI chatbot platforms, and cloud-integrated systems. Strong experience in .NET Core, React, Angular, Next.js, FastAPI, PostgreSQL, SQL Server, MongoDB, and AWS services. Skilled in building secure, scalable, multi-tenant applications with JWT/SSO authentication, role-based access control, streaming AI chat, knowledge retrieval, and automation workflows. Experienced in delivering business-critical systems for smart infrastructure, security management, ERP, eCommerce, and Town Council operations.',
} as const;

export const skillGroups: SkillGroup[] = [
  { name: 'Backend', skills: ['C#', '.NET Core', 'ASP.NET MVC', 'FastAPI', 'Python', 'Microservices', 'REST APIs', 'Entity Framework', 'Dapper'] },
  { name: 'Frontend', skills: ['React', 'Angular', 'Next.js 15', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'jQuery', 'Bootstrap', 'HTML5', 'CSS3'] },
  { name: 'Cloud & AI', skills: ['Amazon Bedrock', 'Strands Agents', 'Amazon Lex', 'Knowledge Base', 'AWS Lambda', 'API Gateway', 'ECS/Fargate', 'AWS CDK', 'CloudWatch'] },
  { name: 'Data', skills: ['SQL Server', 'PostgreSQL', 'MongoDB', 'DocumentDB', 'Redis', 'Valkey'] },
  { name: 'Security', skills: ['JWT', 'SSO', 'OAuth 2.0', 'OIDC', 'SAML', 'OpenIddict', 'RBAC', 'Audit logging'] },
  { name: 'Tools & Platforms', skills: ['Git', 'Docker', 'PowerShell deployment scripts', 'OpenSSL', 'MQTTX', 'EMQX', 'MCP Servers', 'Visual Studio', 'RDLC', 'Crystal Reports', 'Responsive UI', 'Admin dashboards', 'Embeddable iframe chatbot'] },
];

export const experiences: Experience[] = [
  { role: 'Senior Software Engineer', company: 'Xtroit', period: 'July 2025 - September 2026', bullets: [
    'Built and maintained AI SMART Assistance, a secure multi-tenant AI chatbot platform for Town Council operations using Next.js, FastAPI, Amazon Bedrock, and Strands Agents.',
    'Implemented streaming AI chat responses, session management, chat history restoration, file upload, and tool execution progress tracking.',
    'Integrated MCP-based tools for knowledge base retrieval, database querying, case retrieval, PDF extraction, noticeboard access, and building maintenance workflows.',
    'Developed tenant-aware runtime configuration for tools, models, security settings, business rules, and user access control.',
    'Implemented JWT/SSO authentication, RBAC authorization, audit logging, and secure tenant/user context propagation.',
    'Worked on AWS deployment architecture using ECS/Fargate, Lambda, API Gateway, CDK, CloudWatch, and PowerShell automation.',
  ] },
  { role: 'Senior Software Engineer', company: 'Surbana Jurong Bangladesh Ltd.', period: 'May 2023 - June 2025', bullets: [
    "Developed cloud-integrated smart infrastructure solutions using .NET Core, React, PostgreSQL, Docker, OpenIddict, MQTTX, EMQX, and microservice-based architecture.",
    "Contributed to the HDB Smart Lighting Platform for Singapore's Housing & Development Board, supporting smart lighting management, motion traffic statistics, and operational insights.",
    'Designed and reviewed backend services, APIs, and frontend modules to improve system maintainability and code quality.',
    'Worked on secure authentication, IoT data communication, and scalable service integration for Town Council and smart infrastructure use cases.',
  ] },
  { role: 'Senior Software Engineer', company: 'Masco Group', period: 'November 2016 - May 2023', bullets: [
    'Led development of ERP, eCommerce, admin panel, and chat application features using .NET Core, ASP.NET MVC, Angular, React, PostgreSQL, and SQL Server.',
    'Developed garments ERP modules including merchandising, supply chain, knitting, reporting, and business workflow management.',
    'Built and maintained Masco Bazar, an online platform for daily commodity sales with admin management and customer-facing features.',
    'Created reports using RDLC and Crystal Reports and optimized database queries for business analytics and operational reporting.',
  ] },
  { role: 'Software Engineer', company: 'Advanced Software and IT Service', period: 'October 2015 - October 2016', bullets: [
    'Developed Hospital Management System software using C# and WPF, with SQL Server for data management and RDLC for reporting.',
    'Worked on Real Estate, Apartments, Construction & Land Management software solutions.',
  ] },
];

export const projects: Project[] = [
  { name: 'AI SMART Assistance', description: 'Secure Town Council AI chatbot platform with streaming AI chat, tenant-aware tool/model configuration, JWT/SSO authentication, MCP tool integrations, admin dashboards, chat history, file upload, and cloud deployment automation.', stack: 'Next.js 15, FastAPI, Amazon Bedrock, Strands Agents, MongoDB/DocumentDB, AWS' },
  { name: 'HDB Smart Lighting Platform', description: 'Centralized smart lighting management platform for HDB and Town Councils to manage vendor-based lighting systems, motion traffic statistics, heat map metrics, and maintenance planning support.', stack: 'React, .NET Core 6, Microservices, OpenIddict, PostgreSQL, MQTTX, EMQX, OpenSSL, Docker' },
  { name: 'KONDOLINK', description: 'Web-based security management platform for building operations, supporting clients including SMS Security Canada and MAGNUM Security USA.', stack: '.NET Core, Angular, SQL Server' },
  { name: 'Parking Management System', description: 'Parking management system that allows residents to book available parking spaces based on parking permissions, register guest vehicles, provide temporary parking access, and support security guard monitoring with parking violations and fines.', stack: 'C#, .NET Core, Angular, PostgreSQL' },
  { name: 'CRM (DealerCRM)', description: 'CRM solution for car dealerships and car finance providers in the USA, supporting vehicle inventory management and customer lead management.', stack: 'C#, ASP.NET MVC, JavaScript, jQuery, SQL Server' },
  { name: 'ERP & eCommerce Systems', description: 'ERP, eCommerce, admin panel, reporting, and chat application features for Masco Group and Masco Bazar.', stack: '.NET Core, ASP.NET MVC, Angular, React, PostgreSQL, SQL Server, RDLC, Crystal Reports' },
];

export const education: Education[] = [
  { degree: 'M.Sc. in Computer Science', institution: 'Jahangirnagar University', year: '2017', result: 'CGPA: 3.35/4.00' },
  { degree: 'B.Sc. in Computer Science and Software Engineering (CSSE)', institution: 'American International University-Bangladesh (AIUB)', year: '2015', result: 'CGPA: 3.53/4.00' },
];
