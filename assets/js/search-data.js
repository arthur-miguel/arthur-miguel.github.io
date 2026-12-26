// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "Journal and conference papers, thesis, and patent application.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Research projects, with code where it is available.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Undergraduate courses at the Federal University of Santa Catarina (UFSC), Joinville campus.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "The PDF button downloads the full version.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "projects-valve-leak-detection",
          title: 'Valve leak detection',
          description: "Deep learning on acoustic signals to measure leaks inside closed valves.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_valve_leaks/";
            },},{id: "projects-machine-learning-for-heat-exchangers",
          title: 'Machine learning for heat exchangers',
          description: "Predicting performance and spotting the deformation that comes before a leak.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_heat_exchangers/";
            },},{id: "projects-mooring-design-with-distributed-genetic-algorithms",
          title: 'Mooring design with distributed genetic algorithms',
          description: "Searching thousands of mooring designs in parallel to reposition an offshore platform.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_mooring_optimization/";
            },},{id: "projects-robot-vision-for-palletizing",
          title: 'Robot vision for palletizing',
          description: "Finding boxes with a webcam so that a robot arm can pick them up.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_robot_vision/";
            },},{id: "projects-submarine-hull-design",
          title: 'Submarine hull design',
          description: "Automated CFD simulations to map the trade-off between drag and volume.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_submarine_hulls/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%61%72%74%68%75%72.%6D%69%67%75%65%6C@%75%66%73%63.%62%72", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/arthur-miguel", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=FNa4QMYAAAAJ", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0006-6025-3220", "_blank");
        },
      },{
        id: 'social-scopus',
        title: 'Scopus',
        section: 'Socials',
        handler: () => {
          window.open("https://www.scopus.com/authid/detail.uri?authorId=60007023700", "_blank");
        },
      },{
        id: 'social-lattes',
        title: 'Lattes',
        section: 'Socials',
        handler: () => {
          window.open("http://lattes.cnpq.br/7050333450538934", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
