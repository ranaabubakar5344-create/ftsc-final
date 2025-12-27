export type Programme = {
  slug: string;
  type: "Certificate" | "Training";
  title: string;
  duration?: string;
  intake?: string;
  delivery?: string;
  image?: string;
  description: string;

  aims?: string[]; // ✅ optional
  programmeInformation?: {
    courseAssessment?: string;
    teachingMethod?: string;
  };

  courseStructure?: {
    semester1?: string[];
    semester2?: string[];
  };
};

export const programmes: Programme[] =[
  {
    slug: "international-foundation-studies",
    type: "Training",
    title: "International Foundation Studies",
    duration: "3 - 6 months",
    intake: "September",
    delivery: "Day",
    image: "/foundation.avif",
    description:
      "The International Foundation Studies programme is designed to provide students with the academic and professional skills they need to succeed in further study or employment.",

    aims: [
      "A strong foundation in academic English.",
      "A solid understanding of mathematics.",
      "Development of professional and academic skills.",
      "Understanding of management, computing, and psychology.",
    ],

    programmeInformation: {
      courseAssessment:
        "Online written assessments such as reports, essay, examination that includes seen and unseen exams such as coursework assignments (including problem solving activities, simulations, consultancy projects, individual and group presentation and collaborative projects); that focuses on reflective form of assessments (e.g. portfolios, learner logs, and peer engagement.",
      teachingMethod:
        "Teaching and learning are delivered through lectures, tutorials and seminars, live and simulated case studies through our own platform Study Lab. It also includes both individual and group works (class and non-class based). Students will also get a chance to have Guest Speakers and specialists from industries to enhance their learning.",
    },

    courseStructure: {
      semester1: [
        "Academic English",
        "Mathematics",
        "Professional and Academic Skills",
      ],
      semester2: [
        "Principles of Management",
        "Fundamentals of Computing",
        "Psychology",
      ],
    },
  },

  {
    slug: "certificate-business-management",
    type: "Certificate",
    title: "Business and Management",
    duration: "1 Year",
    intake: "September",
    delivery: "Day",
    image: "/foundation.avif",
    description:
      "Through this program the student will be able to achieve their potential with the insights on how the real corporate (business) world works. At the end of this course students will have the skills required for both starting their own business and being employed at any organisation, for example the private or public sectors, or a charity. The aim is to provide the necessary skills to implement in a wide range of situations in any sector. Furthermore, this will also develop their awareness and interest to prepare for further studies.",

    programmeInformation: {
      courseAssessment:
        "Students will be assessed in a wide range of ways that will test their business knowledge and management skills, that includes presentations, work-related projects, group-work, computer- based simulations, podcasts, examinations, essays, videos, research reports and interviewing the real corporate world managers.",
      teachingMethod:
        "The lessons are delivered through lectures that challenge the students to look for answers and enhance their analytical and researching skills. Most modules use a mix of lectures and small group seminars with a good blend of online activities. Providing opportunities for our students to listen to business leaders through a series of talks describing their professional experiences. We also arrange visits to local businesses. The teaching method aims to facilitate the development of our students with self-directed learning. Providing a friendly team of faculty members who are committed to helping students achieve their goals.",
    },

    courseStructure: {
      semester1: [
        "The Business Environment",
        "Statistics for Managers",
        "Professional Development",
      ],
      semester2: [
        "Economics and Globalisation",
        "Organisational Behaviour",
        "Enterprise Design Thinking",
      ],
    },
  },

  {
    slug: "certificate-creative-computing",
    type: "Certificate",
    title: "Creative Computing",
    duration: "1 Year",
    intake: "September",
    delivery: "Day",
    image: "/cre.webp",
    description:
      "This course celebrates digital creativity. Teaching our students broad computing and designing skills, from smartphone app building to VR game development and beyond. Students will learn to merge creativity with logical thinking and see the output of combining both elements for any given problem. Students will have coding seminars for each class, the flow-chart, algorithms that will help the student to learn the basics from the ground up, through a mix of workshops, tech demos, creative problem solving challenges, and collaborative briefs. Furthermore, this will also develop their awareness and interest to prepare for further studies at Honours degree level.",

    programmeInformation: {
      courseAssessment:
        "Creative Computing is almost entirely coursework-assessed. Being delivered a varied and balanced collection of artefacts including prototype software, experiment portfolios, digital interfaces, interactive stories, mobile and web apps. Project work is supported by contextual essays, reflective commentaries, sketchbooks, reports, pitches, presentations, debates and b/vlogs.",
      teachingMethod:
        "Teaching through creative workshops, technical labs, seminars and project drop-ins. These sessions are supported by individual and team tutorials throughout this programme. A network of visiting speakers and mentors keeping our students in touch with developments in the tech/creative sectors, while a team of technical demonstrators reinforce the ‘skills training’ aspects of learning.",
    },

    courseStructure: {
      semester1: [
        "Introduction to Programming",
        "Visual Design Fundamental",
        "Digital Media and Storytelling",
      ],
      semester2: [
        "UI/UX Design",
        "Web Programming",
        "Creative Strategies",
      ],
    },
  },

  {
    slug: "certificate-psychology",
    type: "Certificate",
    title: "Psychology",
    duration: "1 Year",
    intake: "September",
    delivery: "Day",
    image: "/physo.webp",
    description:
      "This programme equips students with the knowledge and skills necessary to comprehend the models, tools, and techniques used in the fields of Psychology. Learners will be able to develop competencies necessary to enter work in psychology-related fields and prepare for further study.",

    programmeInformation: {
      courseAssessment:
        "Examination includes seen and unseen exam such as: Coursework assignments (including problem solving activities, simulations, consultancy projects, individual and group reports, as well as more conventional written forms such as essays and other discursive assignments), Course presentations, and Reflective forms of assessment (e.g. portfolios, learner logs, and peer engagement).",
      teachingMethod:
        "The learners will be taught through different seminars, live and simulated case studies. It also includes independent and group activities (class and non-class based). Students will also get a chance to have Guest Speakers and subject specialists. A network of visiting speakers and mentors keep you in touch with developments in the psychology sectors.",
    },

    courseStructure: {
      semester1: [
        "Introduction to Psychology",
        "Introduction to Business Psychology",
        "Research Methods in Psychology 1",
      ],
      semester2: [
        "Individual Differences: Personality and Intelligence",
        "Debates in Psychology and Critical Thinking",
        "Organizational Behaviour and Management",
      ],
    },
  },

  {
    slug: "certificate-cyber-security",
    type: "Certificate",
    title: "Cyber Security",
    duration: "1 Year",
    intake: "September",
    delivery: "Day",
    image: "/cyber.webp",
    description:
      "Our Cyber Security programme provides a comprehensive understanding of cybersecurity, equipping students to view the field from multiple perspectives. Students will develop both theoretical knowledge and hands-on skills essential for protecting systems, networks, and data.",

    programmeInformation: {
      courseAssessment:
        "Students will be assessed through a combination of reports, presentations and set exercises. Tabletop exercises, technical challenges and other practical tasks allow them to demonstrate their understanding of cyber security from a real-world perspective.",
      teachingMethod:
        "Our teaching methods encompass lectures, seminars, and discussion forums, complemented by hands-on activities like scenario simulations and technical exercises. This approach is crafted to equip students with essential cybersecurity knowledge, the analytical mindset required for industry success, and a strong awareness of the field.",
    },

    courseStructure: {
      semester1: [
        "Cyber Security Fundamentals",
        "Intro to Programming ",
        "Introduction to Computing",
      ],
      semester2: [
        "Digital Forensics",
        "Databases",
        "Web Programming",
      ],
    },
  },

  {
    slug: "creative-media-l4",
    type: "Certificate",
    title: "Creative Media",
    duration: "1 Year",
    intake: "September",
    delivery: "Day",
    image: "/creativ-m.webp",
    description:
      "This programme provides students with the knowledge and skills needed to understand the models, tools, and techniques used in creative media. Learners develop creative potential through an innovative curriculum designed for modern communication industries.",

    programmeInformation: {
      courseAssessment:
        "Assessment includes both structured and open-ended tasks, such as coursework assignments (which may involve creative problem-solving activities, media simulations, industry-based projects, filming, animation, individual and group reports, as well as traditional formats like essays and analytical assignments), media presentations, and reflective assessments (e.g., digital portfolios, creative journals, and peer collaboration activities).",
      teachingMethod:
        "The learning is supported through various methods. Students will be engaged in media production sessions using the state-of-the-art media facilities. In seminars and workshops, students will plan, discuss, and analyze projects and reference materials, culminating in exhibitions and showcases of their work. An experienced team of media professionals and technical staff will provide guidance, while guest speakers and mentors from the media industry will enhance the student's experience, connecting them with current practices and trends within the creative sector.",
    },

    courseStructure: {
      semester1: [
        "Audiovisual Production for Digital Platforms",
        "Cinematic Drama Production",
        "PhotographyArtistic Photographic Expression",
      ],
      semester2: [
        "Media Production in the Digital Age",
        "Capturing Reality in Short Documentary Films",
        "Storytelling Techniques for Captivating Content",
      ],
    },
  },

  {
    slug: "business-management-l5",
    type: "Training",
    title: "Business Management",
    duration: "1 Year",
    intake: "September",
    delivery: "Day",
    image: "/foundation.avif",
    description:
      "This programme empowers students to realise their full potential by gaining insights into the inner workings of the corporate world. It develops versatile skills applicable across diverse sectors and supports progression into advanced study or employment.",

    programmeInformation: {
      courseAssessment:
        "Assessment of students will be comprehensive, evaluating their business knowledge and management skills through various means. These include presentations, projects relevant to the workplace, collaborative group tasks, computer-based simulations, podcasts, examinations, essays, videos, research reports, and interactions involving interviews with managers from the actual corporate world.",
      teachingMethod:
        "Course instruction involves engaging lectures designed to stimulate students to seek answers and elevate their analytical and research capabilities. Many modules incorporate a combination of lectures and intimate small group seminars, complemented by a diverse array of online activities. Students are afforded the chance to gain insights from business leaders through a series of talks elucidating their professional journeys, and visits to local businesses are organized. The teaching approach is oriented towards fostering self-directed learning, supported by a dedicated team of faculty members committed to assisting students in attaining their objectives.",
    },

    courseStructure: {
      semester1: [
        "Business Creativity",
        "Financial Accounting for Managers/Contemporary Marketing Management/Contemporary Human Resource Managements        ",
        "Managing Operations & Projects",
      ],
      semester2: [
        "Economics & Globalisation",
        "Organisational Behaviour",
        "Enterprise Design Thinking",
      ],
    },
  },

  {
    slug: "creative-computing-l5",
    type: "Training",
    title: "Creative Computing",
    duration: "1 Year",
    intake: "September",
    delivery: "Day",
    image: "/cre.webp",
    description:
      "This programme champions digital creativity while imparting computing and design skills. Students will develop advanced applied knowledge through workshops, demonstrations, and collaborative project briefs.",

    programmeInformation: {
      courseAssessment:
        "The assessment in Creative Computing relies predominantly on coursework, encompassing a diverse and well-rounded array of artifacts. These include prototype software, experimental portfolios, digital interfaces, interactive stories, as well as mobile and games applications. Project work is complemented by contextual essays, reflective commentaries, sketchbooks, reports, pitches, presentations, debates, and video blogs.",
      teachingMethod:
        "Instruction is delivered through innovative workshops, technical laboratories, seminars, and project drop-in sessions. These are complemented by both individual and team tutorials throughout the program. A network of visiting speakers and mentors ensures that students stay connected with advancements in the tech and creative sectors. Additionally, a team of technical demonstrators reinforces the practical aspects of skill development within the learning process.",
    },

    courseStructure: {
      semester1: [
        "Advanced Programming",
        "Games Engine and Scripting",
        "Responsive Web Design Development",
      ],
      semester2: [
        "Emerging Technologies",
        "Creative Challenges",
        "Mobile Apps Development",
      ],
    },
  },

  {
    slug: "diploma-psychology",
    type: "Training",
    title: "Psychology",
    duration: "1 Year",
    intake: "September",
    delivery: "Day",
    image: "/physo.webp",
    description:
      "This programme provides deeper coverage of psychology themes and structured learning designed for progression into further study or related career pathways.",

    programmeInformation: {
      courseAssessment:
        "Assessment comprises both anticipated and unanticipated examinations, encompassing coursework assignments that involve diverse tasks such as problem-solving activities, simulations, consultancy projects, individual and group reports, alongside more traditional written formats like essays and other discursive assignments. Furthermore, assessment methods encompass course presentations, as well as reflective forms, including portfolios, learner logs, and peer engagement.",
      teachingMethod:
        "Students will receive instruction through a variety of mediums, including diverse seminars and real or simulated case studies. The learning experience encompasses both independent and group activities, both within and outside the classroom. Additionally, students will have the opportunity to engage with Guest Speakers and subject specialists, fostering a dynamic and enriched learning environment. A network of visiting speakers and mentors ensures that students stay abreast of the latest developments in the field of psychology.",
    },

    courseStructure: {
      semester1: [
        "Cognitive Development Through Ages",
        "Human Resource Management",
        "Research Methodology and Data Analysis II",
      ],
      semester2: [
        "Psychology in Clinical Settings",
        "Psychology based on Biology and Society",
        "Modern Applications in Business Psychology",
      ],
    },
  },

  {
    slug: "diploma-cyber-security",
    type: "Training",
    title: "Cyber Security",
    duration: "1 Year",
    intake: "September",
    delivery: "Day",
    image: "/cyber.webp",
    description:
      "This programme builds on core computing principles while emphasising security concepts, tools, and techniques for protecting digital systems. Students develop applied knowledge through structured learning and real-world security considerations.",

    programmeInformation: {
      courseAssessment:
        "Students will be assessed through a mix of reports, presentations, and structured exercises. Engaging in tabletop exercises, technical challenges, and other hands-on tasks, they will have the opportunity to apply their knowledge and demonstrate their understanding of cybersecurity in real-world scenarios.",
      teachingMethod:
        "Our teaching methods encompass lectures, seminars, and discussion forums, complemented by hands-on activities like scenario simulations and technical exercises. This approach is crafted to equip students with essential cybersecurity knowledge, the analytical mindset required for industry success, and a strong awareness of the field.",
    },

    courseStructure: {
      semester1: [
        "Networking Administration",
        "AI in Cyber Security",
        "Advanced Programming",
      ],
      semester2: [
        "Intrusion Analysis",
        "Cyber Resilience",
        "Computer Software",
      ],
    },
  },
] as const;



