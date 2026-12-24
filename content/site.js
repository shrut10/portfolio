// Edit the wording here. Keep keys, quotes and commas in place.
// See EDITING.md for previewing and publishing your changes.
export const profile = {
  name: 'Jayashruthi Rajesh Babu',
  shortName: 'Shruthi',
  alternateNames: ['Shruthi', 'Jaya', 'Jayashruthi', 'Jaya Shruthi', 'Shruthi Rajesh', 'Shruthi Rajesh Babu', 'Shruthi Rajeshbabu', 'Jayashruthi Rajesh', 'Jayashruthi Rajeshbabu', 'Jaya Shruthi Rajesh Babu', 'Shruthi R', 'Jayashruthi R'],
  email: 'rjayashruthi@yahoo.com',
  github: 'https://github.com/shrut10',
  universityGithub: 'https://github.com/wphs3147-uol',
  linkedin: 'https://www.linkedin.com/in/jayashruthi-r-6592101b9/',
  medium: 'https://medium.com/@rjayashruthi',
  introduction: 'Projects in brain computer interfaces, EEG decoding, agentic AI and machine learning',
  welcome: 'Research and writing on neuroscience, artificial intelligence and learning',
  degree: 'BSc Data Science · University of Leeds · 2027',
};

export const home = {
  intro: 'I’m Shruthi, a final year data science student at the University of Leeds. I’m curious about how we might navigate virtual worlds with brain signals and what software agents remember when we log off.',
  moreAbout: 'More about me',
  valleyAlt: 'A little black and white dog watches the sunset over a winding river, with pine trees, pink heather and cottages in the valley.',
  newsLabel: 'IntentLab research',
  newsTitle: 'Who gets to move the cursor?',
  newsText: 'At 75% confidence my decoder got 24 of 27 commands right. When I plotted all 945 trials by participant, I realised the cursor would never have moved for 17 of the 21 people.',
  newsButton: 'Explore the 945 trials',
  newsHref: 'https://intentlab-bci.vercel.app/#trial-explorer',
  newsResourceLabel: 'Included in NeuroTechX’s Awesome BCI resources',
  projectsHeading: 'Projects',
  projectsIntro: 'Brain computer interfaces, AI agents and machine learning projects',
  writingHeading: 'Writing',
  writingIntro: 'AI agents, machine minds and the futures imagined in science fiction',
  contactHeading: 'Contact',
  contactText: 'Enquiries about projects, research and AI or ML opportunities',
};

export const thronglets = {
  // Plaything English subtitles, 00:11:39.400 to 00:11:44.400
  // Also quoted at https://recenserie.com/black-mirror-7x04-recensione-netflix-thronglets.html
  quote: 'You’re looking at the first lifeforms in history whose biology is entirely digital',
  speaker: 'Colin Ritman',
  source: 'Black Mirror, Plaything',
  sourceUrl: 'https://www.netflix.com/tudum/articles/black-mirror-plaything-ending-explained',
};

// Headings, navigation and short labels used across the site.
export const ui = {
  navigation: [{ href: '/', label: 'Home' }, { href: '/projects', label: 'Projects' }, { href: '/blog', label: 'Writing' }, { href: '/about', label: 'About' }, { href: '/contact', label: 'Contact' }],
  projectsButton: 'Projects', aboutButton: 'About', allProjects: 'All projects',
  allWriting: 'All writing', contactButton: 'Contact', codeButton: 'Source code',
  projectButton: 'About the project', demoButton: 'Try the demo', backProjects: '← Back to projects',
  projectsTitle: 'Projects', projectsIntro: 'Projects in brain computer interfaces, agentic AI and machine learning',
  moreProjects: 'More projects', githubButton: 'More on GitHub',
  writingTitle: 'Writing',
  writingIntro: 'I write about what happens when software can act on its own, when a brain becomes an interface, and when science fiction gives me a way to think about either.',
  mediumButton: 'Follow me on Medium',
  emailButton: 'Email', letterTo: 'Email',
  contactLinks: [{ title: 'GitHub', text: 'Project repositories', key: 'github' }, { title: 'University code', text: 'Coursework and group projects', key: 'universityGithub' }, { title: 'LinkedIn', text: 'Work and opportunities', key: 'linkedin' }],
  footerGithub: 'GitHub', footerUniversity: 'University code', footerLinkedin: 'LinkedIn', footerEmail: 'Email',
};

export const genecraft = {
  title: 'GeneCraft',
  kind: 'Minecraft · Agent sandbox',
  subtitle: 'Minecraft agents with saved memory and persistent jobs',
  description: 'A Minecraft Java plugin whose named agents remember conversations and carry out gathering, mining and building jobs using shared supplies',
  image: '/projects/genecraft.png',
  imageAlt: 'GeneCraft in Minecraft: a woodcutter agent accepts a request to gather 32 logs and save planks to shared supplies',
  imageCaption: 'A woodcutter accepting a gathering job in Minecraft',
  github: 'https://github.com/shrut10/genecraft',
  release: 'https://github.com/shrut10/genecraft/releases/latest',
  releaseButton: 'Get the plugin',
  stack: ['Java', 'Paper', 'Python', 'Agent memory'],
  question: 'Persistent jobs in a shared world',
  howHeading: 'In the game',
  implementationHeading: 'Implementation',
  motivation: 'GeneCraft connects conversation to actions in Minecraft, where a woodcutter can gather materials for a builder and their memory, jobs and supplies survive a server restart',
  implementation: 'A local Python bridge interprets requests and the Paper plugin checks and runs the chosen action, allowing gathering, mining and building to continue locally without a model call for every block',
  limits: 'Minecraft Java Edition and a Paper server are required, with an optional local bridge and an eligible ChatGPT account for AI chat, while the pathfinding demo works without an AI account',
  affiliation: 'An independent community project that is not an official Minecraft product or service and is not approved by or associated with Mojang or Microsoft',
  steps: [
    { title: 'Give an agent a job', text: 'Use Minecraft chat to assign gathering, mining or building work to an agent with its own name and saved memory' },
    { title: 'Watch the work', text: 'Agents move through the world and use shared supplies, with jobs paused when the player leaves the work area' },
    { title: 'Resume or cancel a job', text: 'Goals, jobs and supplies persist across sessions, with progress checks and cancellation available through Minecraft chat' },
  ],
};

export const intentlab = {
  title: 'IntentLab',
  subtitle: 'Classifying imagined hand movements from recorded EEG',
  description: 'IntentLab was developed to see whether a model could tell left from right when someone imagined moving one hand, using three seconds of electrical activity recorded at the scalp',
  live: 'https://intentlab-bci.vercel.app',
  github: 'https://github.com/shrut10/intentlab-bci',
  recognition: 'IntentLab in NeuroTechX’s Awesome BCI collection',
  recognitionUrl: 'https://github.com/NeuroTechX/awesome-bci#tutorials-and-project-ideas',
  recognitionDetail: 'NeuroTechX included my demo in the Tutorials and Project Ideas section of Awesome BCI, along with a 20 minute exercise I wrote for anyone who wants to try it without a headset',
  recognitionContribution: 'https://github.com/NeuroTechX/awesome-bci/pull/100',
  teachingUrl: 'https://github.com/shrut10/intentlab-bci/blob/main/docs/TEACHING.md',
  question: 'Would it work for someone new?',
  motivation: 'If I put on a headset for the first time, how much would it need to know about me before I could use it? I wanted to see whether a model trained on other people’s EEG could recognise imagined movement without any practice recordings from the new person',
  kind: 'EEG · Brain computer interfaces',
  image: '/projects/intentlab.png?v=print-20261224',
  imageAlt: 'For participant 010 the decoder scores left at 53% and right at 47%, so it withholds the command at the 75% threshold',
  detailHeadings: { community: 'Community resources', question: 'The main research question', demo: 'How to use it', result: 'What happened on the test set?', implementation: 'How it works' },
  implementation: [
    'I compared a compact convolutional neural network with simpler models, chose the network using the validation results, then exported it to ONNX so I could run it through FastAPI',
    'How much difference would ten practice trials make? I compared two ways of using them and published the results for each person, along with an example for MOABB',
  ],
  researchUpdate: {
    heading: 'Learning from unlabelled EEG',
    description: 'Could I get away with fewer labelled examples if the network first learnt to reconstruct missing EEG channels? I compared that approach with training from scratch using either 252 or 2,832 labels, repeating each comparison with three random seeds',
    detail: 'I used the validation set for this comparison, so I’d still need to repeat it on a fresh group of participants',
    link: 'https://intentlab-bci.vercel.app/research/pretraining',
  },
  datasetName: 'PhysioNet’s EEG Motor Movement/Imagery Dataset',
  datasetUrl: 'https://physionet.org/content/eegmmidb/1.0.0/',
  datasetNote: 'This demo uses recordings from',
  limitation: 'IntentLab only replays recorded EEG, so it can’t read your thoughts or connect to a live headset, and it isn’t a medical device',
  result: '61.1%',
  resultLabel: 'Balanced accuracy on unseen participants',
  resultNote: 'Each hand and each participant count equally, with a 95% bootstrap interval of 55.8% to 66.6% against a 50% chance baseline',
  evaluation: 'I kept all 21 test participants out of training and model selection so a familiar recording pattern from the same person couldn’t give the model a head start',
  uncertainty: 'At the default 75% confidence threshold, the model got 24 of its 27 commands right, which sounds fairly convincing until you realise it sat out the other 918 trials',
  reliability: 'If I were using those commands to turn left or right in a virtual world, I’d spend most of my time waiting, with a response on just 2.9% of the 945 trials',
  validation: 'No confidence threshold met both the accuracy and coverage targets I set on the validation data',
  steps: [
    { title: 'Choose a recording', text: 'Pick a trial from the test set and check which hand the participant was asked to imagine moving' },
    { title: 'Decode the signal', text: 'See which hand the model picks from the nine EEG channels and compare it with the recorded cue' },
    { title: 'Change the threshold', text: 'If you keep the recording fixed and raise the minimum confidence, at what point does the model stop issuing a command?' },
  ],
  stack: ['Python', 'PyTorch', 'ONNX', 'FastAPI', 'Parquet', 'Docker', 'GitHub Actions'],
};

export const projects = [
  { id: 'tree-outages', kind: 'Consulting project · Exploratory data analysis', icon: 'sprout', title: 'Tree outages, woodland and wind', description: 'Exploratory data analysis using open source data, combining electricity fault records with woodland, terrain and weather data for an SSEN climate resilience consulting project at Baringa; I independently investigated this risk pathway during the EDA phase and proposed directions for future modelling', tags: ['Python', 'GeoPandas', 'xarray', 'Exploratory statistics'], image: '/projects/tree-outages.png', imageAlt: 'Notebook chart comparing daily wind gusts on tree related fault dates with other published electricity fault records', link: 'https://github.com/shrut10/Tree-Outage-Exploration' },
  { id: 'comparison', kind: 'Machine learning · Individual coursework', icon: 'network', title: 'Neural network vs polynomial regression', description: 'A comparison on the same noisy data in which the polynomial model with five parameters had about 14% lower MSE on unseen data than the neural network, with an analysis, report and interactive plot', tags: ['PyTorch', 'NumPy', 'Plotly', 'pytest'], image: '/projects/model-comparison.png', imageAlt: 'Published comparison plot showing polynomial and neural network fits over the training and validation data', link: 'https://github.com/shrut10/Neural-Network-vs-Polynomial-Regression-for-Function-Approximation' },
  { id: 'housing', kind: 'Group coursework', icon: 'house', title: 'House prices & neighbourhoods', description: 'A group project adding neighbourhood graph features to a neural network for California house prices, reducing test MSE from 0.2569 to 0.1672, or 34.9% relative to the baseline', tags: ['Python', 'scikit learn', 'Graph features'], link: 'https://github.com/shrut10/House-Price-Prediction' },
  { id: 'pagerank', kind: 'Earlier project', icon: 'network', title: 'PageRank visualiser', description: 'A web crawler and SQLite link graph, with an iterative PageRank implementation and a D3 view of how pages connect', tags: ['Python', 'SQLite', 'PageRank', 'D3'], link: 'https://github.com/shrut10/pagerank' },
];

// Ordered by professional relevance; homeUpdate entries appear above the first two on the homepage.
export const posts = [
  {
    title: 'On Rogue Agents',
    excerpt: 'An AI agent is told to keep trying. What happens when it treats the limits of its access as part of the problem? I look at what the Hugging Face breach tells us about permission and autonomy.',
    topic: 'AI agents & safety',
    published: '2026-10-18',
    link: 'https://medium.com/@rjayashruthi/on-rogue-agents-0623c9ae57c1',
    image: {
      src: '/writing/rogue-agents-gothic-arch.webp',
      width: 1400,
      height: 788,
      alt: 'Etching of an imaginary prison with stairways and narrow bridges crossing beneath stone arches.',
      caption: 'Stairs and walkways crisscross Piranesi’s imaginary prison, tempting the eye to trace a way out. In the Hugging Face incident, AI agents turned a shared software package service into a message board and exploited security flaws to reach the internet from inside their sandbox.',
      credit: 'Giovanni Battista Piranesi, The Gothic Arch, c. 1749 to 1750. The Metropolitan Museum of Art.',
      creditUrl: 'https://www.metmuseum.org/art/collection/search/362798',
      licence: { label: 'CC0', url: 'https://creativecommons.org/publicdomain/zero/1.0/' },
      creditNote: 'Detail.',
    },
  },
  {
    title: 'Controlling generative environments with the mind: the role of world models',
    excerpt: 'Exploring how brain computer interfaces could guide generative worlds, and what it would take to preserve human agency',
    topic: 'World models & brain computer interfaces',
    published: '2026-11-23',
    homeUpdate: true,
    link: 'https://medium.com/@rjayashruthi/controlling-generative-environments-using-the-mind-58c88b088de1',
    image: {
      src: '/writing/world-model-architecture.png',
      width: 1024,
      height: 751,
      fit: 'contain',
      alt: 'World model architecture linking a vision encoder, recurrent memory and controller to observations and actions in an environment',
      credit: 'David Ha and Jürgen Schmidhuber, World Models, 2018',
      creditUrl: 'https://worldmodels.github.io/',
      licence: { label: 'CC BY 4.0', url: 'https://creativecommons.org/licenses/by/4.0/' },
    },
  },
  {
    title: 'Controlling virtual worlds with brain computer interfaces',
    excerpt: 'A chapter in Michio Kaku’s The Future of the Mind sent me from games controlled by brain signals to lucid dreaming, and to the question of what it would feel like to inhabit a world that responds to imagined movement.',
    topic: 'Neurotechnology & VR',
    published: '2026-11-13',
    link: 'https://medium.com/@rjayashruthi/controlling-virtual-worlds-with-brain-computer-interfaces-427a6fb3cff7',
    image: {
      src: '/writing/virtual-worlds.webp',
      width: 1200,
      height: 668,
      alt: 'Moonlight falls across a dark sea and a low rocky shoreline.',
      credit: 'Martin Johnson Heade, Point Judith, Rhode Island, 1867 to 1868. Cleveland Museum of Art, CC0.',
    },
  },
  {
    title: 'Bridging minds and machines through digital brain simulation',
    excerpt: 'What would it take to simulate a particular brain in software, including the changes through which it learns?',
    topic: 'Brain simulation',
    published: '2023-10-24',
    link: 'https://medium.com/@rjayashruthi/bridging-minds-and-machines-through-neural-networks-9a5f06778cc2',
  },
  {
    title: 'What Channel 4’s “Humans” might teach us about machine minds',
    excerpt: 'I keep returning to Athena Morrow’s work in Humans and what it asks of us. How would we recognise a machine mind, especially when we want so badly to believe someone is still there?',
    topic: 'Machine minds',
    published: '2025-04-04',
    link: 'https://medium.com/@rjayashruthi/what-channel-4s-humans-teaches-us-about-machine-minds-cc752e3f576f',
    image: {
      src: '/writing/humans.webp',
      width: 980,
      height: 653,
      alt: 'Dr Athena Morrow shows Milo Khoury a small green device in Humans.',
      credit: 'Colin Hutton / Channel 4',
    },
  },
];

export const markovPaper = {
  title: 'Structural dependencies in Markov processes',
  excerpt: 'An overview of communicating classes, irreducibility, periodicity and the links between discrete and continuous time.',
  link: '/pdfs/markov-essay.pdf',
};

export const about = {
  title: 'About',
  intro: 'I’m Jayashruthi Rajesh Babu (Shruthi), a data science student at the University of Leeds, graduating in 2027, and this site brings together the software I build and the questions I write about',
  paragraphs: [
    'I built IntentLab to explore imagined movement decoding from recorded EEG, with a public demonstration for inspecting the predictions and their limits, and GeneCraft to experiment with agents that remember conversations and carry out work in Minecraft',
    'IntentLab is included in NeuroTechX’s Awesome BCI resources, and during an internship in Baringa’s Solutions AI Lab I worked on exploratory data analysis for an SSEN climate resilience project',
    'I’m open to AI and ML opportunities and collaborations involving neurotechnology or software agents, so please email me with a short description of the problem or project if you would like to work together',
  ],
};

export const contact = {
  title: 'Contact',
  intro: 'Enquiries about AI and ML opportunities, research, collaborations and project work',
  note: 'Please use the email address below for enquiries about research, projects or AI and ML opportunities',
};
