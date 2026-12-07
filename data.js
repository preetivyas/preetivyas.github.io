const SITE_DATA = {
  bio: {
    name: "Preeti Vyas, Ph.D.",
    role: "",
    // "PhD Candidate · Computer Science",
    affiliation: 
    "Haptics  · Human-Computer Interaction  · Social-Physical Human-Robot Interaction",
    links: {
      cv: "authors/admin/cv.pdf",
      email: "mailto:preetiv@stanford.edu",
      scholar: "https://scholar.google.ca/citations?user=T6flY2cAAAAJ",
      github: "https://github.com/preetivyas",
      linkedin: "https://linkedin.com/in/preetivyas94",
      twitter: "https://twitter.com/preetivyas_",
      bluesky: "https://bsky.app/profile/preetivyas.bsky.social"
    },
    education: [
      { degree: "PhD in Computer Science (2026)", school: "University of British Columbia, Canada" },
      { degree: "M.Sc. in Electrical and Computer Engineering (2020)", school: "McGill University, Canada" },
      { degree: "B.Tech. in Electronics and Communication Engineering (2017)", school: "Maulana Azad National Institute of Technology" }
    ]
  },

  news: [
    {
      date: "Jan 2027",
      text: `Starting as a <strong>Postdoctoral Researcher</strong> at the <a href="https://charm.stanford.edu/" target="_blank">CHARM Lab</a>, Stanford University, working with <a href="https://profiles.stanford.edu/allison-okamura" target="_blank">Prof. Allison M. Okamura</a>. Looking forward to collaborating with Allison, her group, and the SAP Innovation Research team!`,
      isAward: false
    },
    {
      date: "Dec 2026",
      text: `Moving to Stanford, California.`,
      isAward: false
    },
    {
      date: "Dec 2026",
      text: `Meetup accepted at <a href="https://chi2027.acm.org/" target="_blank">ACM CHI 2027</a>: <strong>"You've Got a PhD. Now What? Navigating Career Crossroads in HCI."</strong> Stay tuned for updates!`,
      isAward: false
    },
    {
      date: "Nov 2026",
      text: `🎓 Attendeds Ph.D. convocation at the <a href="https://www.ubc.ca/" target="_blank">University of British Columbia</a>. Class of 2026!`,
      isAward: true
    },
  ],

  // To hide any item from all pages: set  hidden: true
  // To show it again:                set  hidden: false
  publications: [
    {
      hidden: false,
      pubtype: "thesis",
      title: "From Comfort Objects to Haptic Co-Regulation Adjunct: Theory-Driven Design and Evaluation of an Affective Haptic System for Emotion Regulation",
      authors: "Preeti Vyas",
      venue: "University of British Columbia", year: "2026", badge: "PhD Thesis", badgeClass: "thesis",
      link: "paper-phd-thesis.html", thumb: "images/thumbnails/paper-phd-thesis.webp",
      pdf: "https://open.library.ubc.ca/media/stream/pdf/24/1.0452816/3", doi: "https://dx.doi.org/10.14288/1.0452816", video: "", data: "", tool: ""
    },
    {
      hidden: false,
      pubtype: "conference",
      title: "Tattered Teddies and Pentagram Charms: How People Use Touchable Comfort Objects and What This Means for Designing Affective Haptic Systems",
      authors: "Preeti Vyas, Bereket Guta, Angel Bao, Rúbia Reis Guerra, Mara Solen, Noor Naila Imtinan Himam, Andero Uusberg, Karon E. MacLean",
      venue: "ACM CHI", year: "2026", badge: "🏆 Best Paper Honorable Mention · ACM CHI 2026", badgeClass: "hm",
      link: "paper-tco.html", thumb: "images/thumbnails/paper-tco-hero.webp",
      pdf: "pdfs/Touchable_Comfort_Objects.pdf", doi: "https://doi.org/10.1145/3772318.3793190", video: "https://www.youtube.com/watch?v=eGj8PekyMWw", data: "https://osf.io/7ctvz/overview", tool: "https://ubcspin.github.io/TCO-visualization-dashboard/index.html"
    },
    {
      hidden: false,
      pubtype: "journal",
      title: "Haptically Experienced Animacy Through Affiliative Touch Facilitates Emotion Regulation: A Theory-Driven Investigation",
      authors: "Preeti Vyas, Bereket Guta, Tim G. Zhou, Noor Naila Imtinan Himam, Andero Uusberg, Karon E. MacLean",
      venue: "IEEE Transactions on Affective Computing", year: "Early Access, 2026", badge: "New · IEEE TAC 2026", badgeClass: "new",
      link: "paper-animacy.html", thumb: "images/thumbnails/paper-animacy-hero.webp",
      pdf: "https://arxiv.org/pdf/2602.07395", doi: "https://doi.org/10.1109/TAFFC.2026.3679286", video: "", data: "", tool: ""
    },
    {
      hidden: true,
      pubtype: "journal",
      title: "The Ways that Touch Helps People Hold it Together: Informing Haptic ER Tool Design with Profiles of Individual Susceptibility",
      authors: "Preeti Vyas, Bereket Guta, Negin Hashemzadeh, Noor Naila Imtinan Himam, Labella Li, Andero Uusberg, Karon E. MacLean",
      venue: "", year: "2026", badge: "Under Review", badgeClass: "review",
      link: "paper-inddiff.html", thumb: "images/thumbnails/paper-inddiff-hero.webp",
      pdf: "", doi: "", video: "", data: "", tool: ""
    },
    {
      hidden: false,
      pubtype: "conference",
      title: "Towards a Model for Haptics as a Co-Regulation Adjunct in Cognitive Reappraisal",
      authors: "Preeti Vyas, Andero Uusberg, Karon E. MacLean",
      venue: "EuroHaptics (EH)", year: "2024", badge: "🏆 Honorable Mention", badgeClass: "hm",
      link: "paper-coregulation.html", thumb: "images/thumbnails/paper-coregulation-hero.webp",
      pdf: "https://www.cs.ubc.ca/labs/spin/sites/default/files/local_pdfs/2024_EuroHaptics_Happraisal_Vyas_Camera_Ready.pdf", doi: "https://doi.org/10.1007/978-3-031-70061-3_15", video: "", data: "", tool: ""
    },
    {
      hidden: false,
      pubtype: "conference",
      title: "What is Affective Touch Made Of? A Soft Capacitive Sensor Array Reveals the Interplay between Shear, Normal Stress and Individuality",
      authors: "Devyani McLaren, Jian Gao, Xiulun Yin, Rúbia Reis Guerra, Preeti Vyas, Chrys Morton, Xi Laura Cang, Yizhong Chen, Yiyuan Sun, Ying Li, John David Wyndham Madden and Karon E. MacLean",
      venue: "UIST", year: "2024", badge: "", badgeClass: "",
      link: "paper-shearsense.html", thumb: "images/thumbnails/paper-shearsense-hero.webp",
      pdf: "https://www.cs.ubc.ca/labs/spin/sites/default/files/local_pdfs/Affective%20Touch%20Study%20%281%29.pdf", doi: "https://doi.org/10.1145/3654777.3676346", video: "https://www.youtube.com/watch?v=yrp0rnbUZkc", data: "", tool: ""
    },
    {
      hidden: false,
      pubtype: "conference",
      title: "A Descriptive Analysis of a Formative Decade of Research in Affective Haptic System Design",
      authors: "Preeti Vyas, Unma Desai, Karin Yamakawa, Karon E. MacLean",
      venue: "ACM CHI", year: "2023", badge: "", badgeClass: "",
      link: "paper-decade-review.html", thumb: "images/thumbnails/paper-decade-review-hero.webp",
      pdf: "https://www.cs.ubc.ca/~pv/publication/2023-chi-affective-haptics/paper.pdf", doi: "https://doi.org/10.1145/3544548.3580735", video: "https://youtu.be/qusxA4SSFoE?si=LBUMepTFnPOwHUkQ", data: "https://osf.io/kg2sm/overview", tool: ""
    },
    {
      hidden: false,
      pubtype: "extended-abstract",
      title: "Demonstrating Virtual Teamwork with Synchrobots: A Robot-Mediated Approach to Improving Connectedness",
      authors: "Yuna Watanabe, Xi Laura Cang, Rúbia Reis Guerra, Devyani McLaren, Preeti Vyas, Jun Rekimoto, Karon E. MacLean",
      venue: "ACM CHI (Demo)", year: "2023", badge: "", badgeClass: "",
      link: "paper-synchrobots.html", thumb: "images/thumbnails/paper-synchrobots-hero.webp",
      pdf: "https://www.cs.ubc.ca/~pv/publication/2023-chi-synchrobots/paper.pdf", doi: "https://doi.org/10.1145/3544549.3583896", video: "https://youtu.be/-wU3XuPb_ts?si=YbJux4yOIklRiVAW", data: "", tool: ""
    },
    {
      hidden: false,
      pubtype: "journal",
      title: "Characterizing Affiliative Touch in Humans and its Role in Advancing Haptic Design",
      authors: "James Kryklywy, Preeti Vyas, Karon E. MacLean, Rebecca Todd",
      venue: "Annals of the New York Academy of Sciences", year: "2023", badge: "", badgeClass: "",
      link: "paper-affiliative-touch.html", thumb: "images/thumbnails/paper-affiliative-touch-hero.webp",
      pdf: "https://www.cs.ubc.ca/~pv/publication/2023-nyas-affiliative-touch/paper.pdf", doi: "https://doi.org/10.1111/nyas.15056", video: "", data: "", tool: ""
    },
    {
      hidden: false,
      pubtype: "conference",
      title: "HapToes: Vibrotactile Numeric Information Delivery via Tactile Toe Display",
      authors: "Preeti Vyas, Feras Al Taha, Jeffrey Blum, Jeremy Cooperstock",
      venue: "IEEE Haptics Symposium", year: "2020", badge: "", badgeClass: "",
      link: "paper-haptoes-hs.html", thumb: "images/thumbnails/paper-haptoes-hs-hero.webp",
      pdf: "https://www.cs.ubc.ca/~pv/publication/2020-hs-haptoes/paper.pdf", doi: "https://doi.org/10.1109/HAPTICS45997.2020.ras.HAP20.34.8ad689d4", video: "https://www.youtube.com/watch?v=vkHgt0vcSk8", data: "", tool: ""
    },
    {
      hidden: false,
      pubtype: "journal",
      title: "Ten Little Fingers, Ten Little Toes: Can Toes Match Fingers for Haptic Discrimination?",
      authors: "Preeti Vyas, Feras Al Taha, Jeffrey Blum, Antoine Weill-Duflos, Jeremy Cooperstock",
      venue: "IEEE Transactions on Haptics", year: "2020", badge: "", badgeClass: "",
      link: "paper-toh.html", thumb: "images/thumbnails/paper-toh-hero.webp",
      pdf: "https://www.cs.ubc.ca/~pv/publication/2020-toh-ten-little/paper.pdf", doi: "https://doi.org/10.1109/TOH.2020.2966969", video: "https://www.youtube.com/watch?v=wPfoVUY7HEY", data: "", tool: ""
    },
    {
      hidden: false,
      pubtype: "work-in-progress",
      title: "HaptiColour: A Haptic Colouring Platform for Practising Mindfulness",
      authors: "Preeti Vyas, Linnea Kirby, Marco Moran-Ledesma",
      venue: "IEEE World Haptics Conference (WHC)", year: "2021", badge: "", badgeClass: "",
      link: "paper-hapticolour.html", thumb: "images/thumbnails/paper-hapticolour-hero.webp",
      pdf: "https://www.cs.ubc.ca/~pv/publication/2021-whc-hapticolour/paper.pdf",
      doi: "https://doi.org/10.1109/WHC49131.2021.9517153", video: "https://www.youtube.com/watch?v=stAzZfOQVIc", data: "", tool: "https://github.com/preetivyas/HaptiColour"
    },
    {
      hidden: false,
      pubtype: "thesis",
      title: "Foot-Based Haptic Interfaces for Numeric Information Delivery and Dance Learning",
      authors: "Preeti Vyas",
      venue: "McGill University", year: "2020", badge: "Master's Thesis", badgeClass: "thesis",
      link: "paper-thesis.html", thumb: "images/thumbnails/paper-thesis-hero.webp",
      pdf: "https://www.cs.ubc.ca/~pv/publication/2020-mcgill-masters-thesis/paper.pdf", doi: "https://www.proquest.com/openview/d429b7ed7aff5747e315257df087e573/1?pq-origsite=gscholar&cbl=44156", video: "", data: "", tool: ""
    }
  ],

  teaching: [
      {
      role: "Curriculum Designer",
      institution: "University of British Columbia",
      location: "Vancouver, Canada",
      courses: [
        { code: "CPSC 444", name: "Advanced Methods in Human-Computer Interaction", term: "Sep–Dec 2025" }
      ]
    },
    {
      role: "Sessional Instructor",
      institution: "University of British Columbia",
      location: "Vancouver, Canada",
      courses: [
        { code: "CPSC 444", name: "Advanced Methods in Human-Computer Interaction", term: "Jan–Apr 2025" }
      ]
    },
    {
      role: "Graduate Teaching Assistant",
      institution: "University of British Columbia",
      location: "Vancouver, Canada",
      courses: [
        { code: "CPSC 344", name: "Introduction to Human-Computer Interaction Methods (🏆 Graduate Teaching Assistant Award)", term: "Sep–Dec 2024" },
        { code: "CPSC 444", name: "Advanced Methods in Human-Computer Interaction", term: "Jan–Apr 2024" },
        { code: "CPSC 554K", name: "Topics in HCI: DFP Research Project Course", term: "Jan–Apr 2023" },
        { code: "CPSC 554K", name: "Topics in HCI: DFP Research Project Course", term: "Jan–Apr 2022" },
        { code: "CPSC 543", name: "Physical User Interface Design and Evaluation", term: "Jan–Apr 2022" },
        { code: "CPSC 344", name: "Introduction to Human-Computer Interaction Methods (🏆 Graduate Teaching Assistant Award)", term: "Sep–Dec 2020" }
      ]
    },
    {
      role: "Graduate Teaching Assistant",
      institution: "McGill University",
      location: "Montreal, Canada",
      courses: [
        { code: "ECSE 424/542", name: "Human-Computer Interaction", term: "Sep–Dec 2019" }
      ]
    },
    {
      role: "iOS Instructor",
      institution: "Axiom Academy · Summer Coding Camp",
      location: "Montreal, Canada",
      courses: [
        { code: "", name: "iOS Development", term: "Jul 2018" }
      ]
    }
  ],

  projects: [

    {
      hidden: false,
      featured: true,
      active: true,
      year: "2024",
      title: "Happraisal: Facilitating Reappraisal through Haptic Co-Regulation",
      tags: [{label: "Haptics", class: "tag-haptics"}, {label: "Affective Computing", class: "tag-affective"}, {label: "Psychology", class: "tag-psychology"}],
      desc: "Designed and evaluated how haptic interactions with a co-regulating agent can facilitate individuals in practising cognitive reappraisal.",
      link: "project-happraisal.html", thumb: "images/thumbnails/project-happraisal-hero.webp"
    },
    {
      hidden: false,
      featured: true,
      active: false,
      year: "2025",
      title: "Understanding Touchable Comfort Objects",
      tags: [{label: "Haptics", class: "tag-haptics"}, {label: "Affective Computing", class: "tag-affective"}],
      desc: "Characterized the types of objects that give people comfort through touch and what makes them emotionally supportive.",
      link: "project-tco.html", thumb: "images/thumbnails/project-tco-hero.webp"
    },
    {
      hidden: false,
      featured: true,
      active: false,
      year: "2023",
      title: "Synchrobots: Haptically-Mediated Online Collaboration",
      tags: [{label: "Haptics", class: "tag-haptics"}, {label: "Robotics", class: "tag-robotics"}, {label: "Psychology", class: "tag-psychology"}],
      desc: "Designed and evaluated how haptic interactions with a social robot can improve connectedness and collaboration in virtual teamwork environments.",
      link: "project-synchrobots.html", thumb: "images/thumbnails/project-synchrobots-hero.webp"
    },
    {
      hidden: false,
      featured: false,
      active: false,
      year: "2023",
      title: "Analyzing a Decade of Affective Haptics Research",
      tags: [{label: "Haptics", class: "tag-haptics"}, {label: "Affective Computing", class: "tag-affective"}],
      desc: "Conducted a scoping review and descriptive analysis of affective haptics research for years 2010-2021.",
      link: "project-decade-review.html", thumb: "images/thumbnails/project-decade-review-hero.webp"
    },
    {
      hidden: false,
      featured: false,
      active: false,
      year: "2024",
      title: "Flexible Conformable Multi-Touch Sensors for Affective Haptics",
      tags: [{label: "Haptics", class: "tag-haptics"}, {label: "Robotics", class: "tag-robotics"}],
      desc: "Fabricated and evaluated customizable soft multi-touch pressure/shear sensors, designed for affective robotics and wearable applications.",
      link: "project-multitouch.html", thumb: "images/thumbnails/project-multitouch-hero.webp"
    },
    {
      hidden: false,
      featured: false,
      active: false,
      year: "2022",
      title: "Digitizing KidsAction Coaching",
      tags: [{label: "HCI", class: "tag-hci"}],
      desc: "Designed a web app to support home-based physical activity for children with neurodevelopmental disabilities, developed in collaboration with healthcare specialists.",
      link: "project-kidsaction.html", thumb: "images/thumbnails/project-kidsaction-hero.webp"
    },
    {
      hidden: false,
      featured: false,
      active: false,
      year: "2021",
      title: "Haptic Coloring Platform for Practising Mindfulness",
      tags: [{label: "Haptics", class: "tag-haptics"}, {label: "HCI", class: "tag-hci"}],
      desc: "Designed and developed HaptiColour, a haptic-assisted colouring platform based on a Haply 2-DOF device to help individuals decrease anxiety and foster mindfulness.",
      link: "project-hapticolor.html", thumb: "images/thumbnails/project-hapticolour-hero.webp"
    },
    {
      hidden: true,
      featured: false,
      active: false,
      year: "2022",
      title: "Firest: Visualizing the Impact of Wildfires Across Canada",
      tags: [{label: "HCI", class: "tag-hci"}],
      desc: "Developed a comprehensive visualization dashboard representing wildfires, their effects on air quality, and connections with changing climate patterns.",
      link: "project-firest.html", thumb: "images/thumbnails/project-firest-hero.webp"
    },
    {
      hidden: false,
      featured: false,
      active: false,
      year: "2019",
      title: "Facilitating Human Interaction with Robot Exercise Coach using Smart Objects",
      tags: [{label: "Robotics", class: "tag-robotics"}, {label: "HCI", class: "tag-hci"}],
      desc: "Developed engaging human-robot interaction scenarios involving smart objects to facilitate engagement with a Baxter robot exercise coach.",
      link: "project-robot-coach.html", thumb: "images/thumbnails/project-robot-coach-hero.webp"
    },
    {
      hidden: false,
      featured: false,
      active: false,
      year: "2020",
      title: "HapToes: Using Toes as a Medium for Implicit Haptic Communication",
      tags: [{label: "Haptics", class: "tag-haptics"}],
      desc: "Explored the usability of toes as a ten-unit tactile display for conveying semantic information and guidance cues.",
      link: "project-haptoes.html", thumb: "images/thumbnails/project-haptoes-hero.webp"
    },
    {
      hidden: false,
      featured: false,
      active: false,
      year: "2020",
      title: "Haptic-Assisted Motor Learning for Novice Dancers",
      tags: [{label: "Haptics", class: "tag-haptics"}],
      desc: "Developed a prototype of haptic-based smart shoes to assist new dancers in learning spatial foot movements.",
      link: "project-dancers.html", thumb: "images/thumbnails/project-dancers-hero.webp"
    },
    {
      hidden: true,
      featured: false,
      active: false,
      year: "2018",
      title: "Wine and Meal Pairing Recommendation Engine",
      tags: [{label: "HCI", class: "tag-hci"}],
      desc: "Evaluated an experimental mobile application to provide personalized wine suggestions tailored to user preferences and specific meals.",
      link: "project-wine-pairing.html", thumb: "images/thumbnails/project-wine-pairing-hero.webp"
    },
    {
      hidden: true,
      featured: false,
      active: false,
      year: "2018",
      title: "Mémoire: Note taking revolutionized",
      tags: [{label: "HCI", class: "tag-hci"}],
      desc: "Designed novel interaction designs to consolidate and streamline the functionality of various note-taking mediums for students.",
      link: "project-memoire.html", thumb: "images/thumbnails/project-memoire-hero.webp"
    },
    {
      hidden: true,
      featured: false,
      active: false,
      year: "2016",
      title: "Automatic Ripe Fruit Detection and Sorting Technique",
      tags: [{label: "Robotics", class: "tag-robotics"}],
      desc: "Designed and developed a 4-DOF robotic arm with gripper and implemented image processing algorithms for real-time automated segregation of fruits.",
      link: "project-ripe-fruit.html", thumb: "images/thumbnails/project-ripe-fruit-hero.webp"
    },
    {
      hidden: false,
      featured: false,
      active: false,
      year: "2016",
      title: "Development of Novel Design for a Hybrid Robot",
      tags: [{label: "Robotics", class: "tag-robotics"}],
      desc: "Developed a novel design for a hybrid robot during aMitacs Globalink Research Internship at York University.",
      link: "project-hybrid-robot.html", thumb: "images/thumbnails/project-hybrid-robot-hero.webp"
    },
    {
      hidden: true,
      featured: false,
      active: false,
      year: "2017",
      title: "Barcode Scanner: An Inexpensive Product for Small-Scale Retailers",
      tags: [{label: "HCI", class: "tag-hci"}],
      desc: "Designed and developed a barcode scanner equipped with a Raspberry Pi processor and camera for automated billing and inventory management.",
      link: "project-barcode.html", thumb: "images/thumbnails/project-barcode-hero.webp"
    }
  ]
};

