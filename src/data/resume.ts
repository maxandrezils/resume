export type Experience = {
    role: string;
    company: string;
    period: string;
    location?: string;
    bullets?: string[];
};

export const name = "Max-Andre Zils";
export const title = "Senior QA Engineer / SDET";

export const skills = {
    "Test Automation": ["Playwright", "Cypress", "Selenium", "Appium"],
    Languages: ["TypeScript", "Python", "Java", "SQL"],
    "API & Performance": ["Postman", "REST Assured", "k6", "JMeter"],
    "CI/CD & Tooling": ["GitHub Actions", "Docker", "Jenkins", "Jira"],
};

export const experience: Experience[] = [
    {
        role: "Senior QA",
        company: "Lalu",
        period: "Feb 2024 – Present",
        location: "Cape Town, South Africa · Hybrid",
    },
    {
        role: "QA Engineer",
        company: "Kantan",
        period: "May 2023 – Feb 2024",
        location: "Remote",
    },
    {
        role: "QA Test Analyst",
        company: "takealot.com",
        period: "Apr 2022 – May 2023",
        location: "Cape Town, South Africa · Remote",
        bullets: [
            "Tested the Seller Portal and various APIs in the seller domain.",
            "Responsible for API automation using Pytest and UI automation using Robot Framework.",
        ],
    },
    {
        role: "Quality Analyst",
        company: "GhostPractice",
        period: "Sep 2020 – Apr 2022",
        location: "Cape Town, South Africa",
    },
    {
        role: "Scrum Master",
        company: "Pick n Pay",
        period: "Feb 2019 – Sep 2020",
        location: "Cape Town, South Africa",
    },
    {
        role: "Test Analyst",
        company: "Pick n Pay",
        period: "Jun 2018 – Jan 2019",
        location: "Cape Town, South Africa",
    },
    {
        role: "Junior Agile Test Analyst",
        company: "DVT",
        period: "Jun 2016 – May 2018",
        location: "Cape Town, South Africa",
        bullets: [
            "Manual testing and test case creation in HP Quality Center.",
            "Defect creation and management in Jira.",
            "Contracted to Pick n Pay on a number of projects and the mobile application.",
        ],
    },
    {
        role: "QA Controller",
        company: "Hellocomputer",
        period: "Nov 2014 – May 2016",
        location: "Cape Town, South Africa",
        bullets: [
            "Manual, mobile, cross-browser and device testing; test case writing, test management, SEO optimisation and research into testing tools.",
            "Projects: FCB Global (website rebuild and country site roll-out), Engen, Alexander Forbes, Investec (Journal 2–4, Global Insights, Opportunity Fund, Investors View), Freddy Hirsch, Toyota (Automark, Hilux and Fortuner Configurators), The Inner Circle CRM, Ballantine's and Olmeca campaigns.",
        ],
    },
    {
        role: "Junior Test Analyst",
        company: "Liquorice DigitasLBi",
        period: "Jan 2014 – Oct 2014",
        location: "Cape Town, South Africa",
        bullets: [
            "Manual, mobile, cross-browser and device testing; Jira, test case writing, test management, SEO optimisation and research into testing tools.",
        ],
    },
    {
        role: "Tutor and Lecturer's Assistant",
        company: "University of the Western Cape",
        period: "Feb 2010 – Nov 2013",
        location: "Cape Town, South Africa",
        bullets: [
            "Provided one-to-one support to students in HTML, CSS, JavaScript, PHP, Racket, C and Java.",
        ],
    },
];

export const summary =
    "As a Senior QA Engineer at Lalu, I collaborate with developers and product owners to ensure the quality and reliability of the software solutions we deliver to our clients. I have over 6 years of experience in automated testing of web applications and APIs, using tools such as Playwright, Pytest, RobotFramework, and Jira I am passionate about solving technical challenges and learning new skills. I have completed multiple online courses and certifications in web development, SQL, and Test Automation frameworks like Playwright, and I am always eager to explore new technologies and frameworks. My goal is to contribute to the innovation and excellence of the software industry.";

export const education = [
    {
        name: "University of the Western Cape",
        detail: "B.Com. Management Information Systems",
        period: "2007 – 2010",
    },
    {
        name: "Full Stack Web Development Certification",
        detail: "Code School",
        period: "2017",
    },
];

export const certifications = ["ICAgile Certified Professional – Agile Testing"];
