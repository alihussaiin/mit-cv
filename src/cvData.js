// Alt indhold i CV'et ligger her. Ret teksten i denne fil,
// så opdaterer siden sig selv.

export const person = {
  navn: "Ali Raza Hussain",
  titel: "Softwareudvikler",
  soeger: "Jeg søger en ulønnet praktikperiode på 10 uger med start i januar 2027.",
  email: "hussaiin7@hotmail.com",
};

export const profil =
  "Studerende i softwareudvikling (PBA) med fokus på backend i C#/.NET og Java/Spring Boot. Jeg har været med til at udvikle API’er, microservices og databaseløsninger i studieprojekter og har arbejdet med unit-, integrations- og systemtest. Hos QualiWare analyserede og rettede jeg fejl i et agilt team sammen med udviklere og testere. Som datamatiker og finansøkonom forstår jeg både teknikken og forretningen, og jeg er blevet vant til hurtigt at lære nye systemer.";

// "teknologier" styrer filteret over projekterne.
export const projekter = [
  {
    navn: "Biludlejningssystem",
    tekst: "System med microservices, udviklet i en projektgruppe.",
    studie: "PBA Softwareudvikling",
    teknologier: ["C#/.NET", "RabbitMQ", "Docker", "Kubernetes"],
  },
  {
    navn: "Betalingsservice",
    tekst: "Service til biludlejningssystemet med REST API, JWT og tests.",
    studie: "PBA Softwareudvikling",
    teknologier: ["REST", "PostgreSQL", "JWT", "Test"],
  },
  {
    navn: "Test af webshop",
    tekst: "Unit-, integrations-, E2E- og performancetest samt CI.",
    studie: "PBA Softwareudvikling",
    teknologier: ["Test", "CI"],
  },
  {
    navn: "Biblioteks-API",
    tekst: "Det samme API bygget i fire varianter.",
    studie: "PBA Softwareudvikling",
    teknologier: ["REST", "SOAP", "GraphQL", "gRPC"],
  },
  {
    navn: "Bookingsystem til en barbershop",
    tekst: "Hovedopgave, udviklet i en projektgruppe.",
    studie: "Datamatiker",
    teknologier: ["Java", "Spring Boot", "MySQL"],
  },
  {
    navn: "Pizzalevering med droner",
    tekst: "REST API til levering af pizza med droner.",
    studie: "Datamatiker",
    teknologier: ["Java", "Spring Boot", "REST"],
  },
  {
    navn: "Ønskelister",
    tekst: "Mobilapp til ønskelister.",
    studie: "Datamatiker",
    teknologier: ["React Native", "Firebase"],
  },
  {
    navn: "Træning af jobsamtaler",
    tekst: "AI-chatbot, som man kan øve jobsamtaler med.",
    studie: "Datamatiker",
    teknologier: ["Python", "Streamlit"],
  },
];

export const kompetencer = [
  { gruppe: "Kodesprog", indhold: "C#, Java, Python, JavaScript, SQL, HTML/CSS" },
  {
    gruppe: "Frameworks",
    indhold:
      ".NET, Entity Framework Core, Spring Boot, React/React Native, MVC, Bootstrap",
  },
  { gruppe: "Værktøjer", indhold: "Git/GitHub, Docker, Postman, Microsoft Azure" },
  { gruppe: "Databaser", indhold: "MySQL, PostgreSQL, MongoDB, Neo4j" },
  { gruppe: "Metoder", indhold: "Agil udvikling" },
];

export const erfaring = [
  {
    titel: "Praktikant",
    sted: "QualiWare, Farum",
    periode: "August 2026 – oktober 2026",
    punkter: [
      "Samarbejde med udviklere, testere og Product Owner i et agilt setup.",
      "Fejlretning og validering i demo-miljø via browser DevTools.",
      "Analyse og dokumentation af fejl.",
      "Arbejde med digital tilgængelighed i henhold til WCAG 2.1 og EAA.",
    ],
  },
  {
    titel: "Sikkerhedsvagt",
    sted: "Nordic Security, Ballerup",
    periode: "November 2023 – december 2024",
    punkter: [
      "Overvågning, patruljering og adgangskontrol.",
      "Forebyggelse af uautoriseret adgang.",
      "Håndtering af konflikter og service.",
      "Rapportering af hændelser og sikkerhedsobservationer.",
    ],
  },
  {
    titel: "Salgs- og regnskabsassistent",
    sted: "Inknu ApS, Frederiksberg",
    periode: "Marts 2020 – marts 2022",
    punkter: [
      "Rådgivning om produkter og kundeservice via mail og telefon.",
      "Ansvarlig for bogføring og afstemning af månedligt regnskab.",
      "Udførelse af momsindberetning og fakturering.",
    ],
  },
  {
    titel: "Sourcing assistant",
    sted: "Codan, København",
    periode: "Februar 2020 – juni 2020",
    punkter: [
      "Gennemgang af nye og gamle kontrakter.",
      "Udarbejdelse og analyse af rapporter.",
      "Afstemning af udgifter.",
    ],
  },
];

export const uddannelse = [
  {
    titel: "PBA Softwareudvikling",
    sted: "Københavns Erhvervsakademi",
    periode: "Januar 2026 – igangværende",
  },
  {
    titel: "Datamatiker",
    sted: "Københavns Erhvervsakademi",
    periode: "September 2023 – januar 2026",
  },
  {
    titel: "Finansøkonom",
    sted: "Zealand, Næstved",
    periode: "August 2018 – august 2020",
  },
  { titel: "HGS", sted: "Niels Brock", periode: "August 2015 – december 2015" },
  { titel: "HF", sted: "Hvidovre Gymnasium", periode: "August 2012 – juli 2014" },
];

export const sprog = [
  { navn: "Dansk", niveau: "Flydende" },
  { navn: "Engelsk", niveau: "Forretningsniveau" },
  { navn: "Urdu", niveau: "Flydende" },
];
