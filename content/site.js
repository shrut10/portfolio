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

// Headings, navigation and short labels used across the site.
export const ui = {
  navigation: [{ href: '/', label: 'Home' }, { href: '/projects', label: 'Projects' }, { href: '/blog', label: 'Writing' }, { href: '/about', label: 'About' }],
  projectsButton: 'Projects', aboutButton: 'About', allProjects: 'All projects',
  allWriting: 'All writing', contactButton: 'Contact', codeButton: 'Source code',
  projectButton: 'About the project', demoButton: 'Try the demo', backProjects: '← Back to projects',
  projectsTitle: 'Projects', projectsIntro: 'EEG experiments, software agents and statistical modelling',
  moreProjects: 'More projects', githubButton: 'More on GitHub',
  writingTitle: 'Writing',
  writingIntro: 'Essays on software agents, brain computer interfaces and the questions science fiction raises about both',
  mediumButton: 'Medium archive',
  emailButton: 'Email', letterTo: 'Email',
  contactLinks: [
    { title: 'LinkedIn', key: 'linkedin' },
    { title: 'GitHub', key: 'github' },
    { title: 'University GitHub', key: 'universityGithub' },
    { title: 'Medium', key: 'medium' },
  ],
  footerGithub: 'GitHub', footerUniversity: 'University code', footerLinkedin: 'LinkedIn', footerEmail: 'Email',
};

export const genecraft = {
  title: 'GeneCraft',
  kind: 'Minecraft Java Edition · Paper plugin',
  subtitle: 'Agents with shared supplies and saved jobs',
  description: 'A woodcutter can gather timber for a builder, leave planks in a shared store and pick up unfinished work after a server restart.',
  image: '/projects/genecraft.png',
  imageAlt: 'The woodcutter accepts an order for 32 logs in Minecraft chat.',
  imageCaption: 'The woodcutter confirms the order in chat, while the server tracks how many logs actually reach the store.',
  github: 'https://github.com/shrut10/genecraft',
  release: 'https://github.com/shrut10/genecraft/releases/latest',
  releaseButton: 'Plugin releases',
  stack: ['Java', 'Paper', 'Python', 'Agent memory'],
  question: 'What survives a restart?',
  howHeading: 'Building a cabin with two agents',
  implementationHeading: 'What the server controls',
  motivation: 'If a builder is halfway through a cabin when the player logs off, the next session needs more than the conversation. GeneCraft saves the work order and supplies alongside each agent’s goals and short memories.',
  implementation: 'The Paper plugin handles movement, mining and construction, checking each action against limits on distance, materials and block placement. An optional Python bridge lets a language model interpret requests, but the model cannot run server commands.',
  limits: 'The cabin example runs on a Minecraft Java Edition server with Paper and needs no AI account. Conversation and planning with a language model require the bridge and an eligible ChatGPT account.',
  affiliation: 'An independent community project that is not an official Minecraft product or service and is not approved by or associated with Mojang or Microsoft',
  steps: [
    { title: 'Timber', text: 'A work order for 24 oak logs gives the woodcutter a target of 96 planks, four per log.' },
    { title: 'Construction', text: 'The builder needs 86 oak planks for a cabin with a 5 × 5 floor. If the store runs short, construction waits for the next delivery.' },
    { title: 'Interruptions', text: 'Work pauses when the player logs off or moves more than 32 blocks away. Cancelling a build returns any reserved blocks the builder has yet to place.' },
  ],
};

export const intentlab = {
  title: 'IntentLab',
  subtitle: 'Imagined hand movements in recorded EEG',
  description: 'IntentLab was developed to test whether three seconds of scalp EEG can tell us which hand someone was asked to imagine moving, and how often that prediction is useful enough to move a cursor.',
  live: 'https://intentlab-bci.vercel.app',
  github: 'https://github.com/shrut10/intentlab-bci',
  recognition: 'IntentLab in NeuroTechX’s Awesome BCI collection',
  recognitionUrl: 'https://github.com/NeuroTechX/awesome-bci#tutorials-and-project-ideas',
  recognitionDetail: 'NeuroTechX lists IntentLab in its Awesome BCI collection. The accompanying exercise takes about 20 minutes and uses six recorded trials from one person to explore when the decoder should withhold a command.',
  recognitionContribution: 'https://github.com/NeuroTechX/awesome-bci/pull/100',
  teachingUrl: 'https://github.com/shrut10/intentlab-bci/blob/main/docs/TEACHING.md',
  question: 'Can the decoder tell left from right for a new participant?',
  motivation: 'A random split of recordings can put the same person in both training and testing. That makes it hard to tell how well a decoder would work the first time someone new tried it.',
  kind: 'EEG · Brain computer interfaces',
  image: '/projects/intentlab.png?v=comic-1',
  imageAlt: 'For participant 010 the decoder scores left at 53% and right at 47%, so it withholds the command at the 75% threshold',
  detailHeadings: {
    community: 'Teaching and further reading',
    question: 'The main research question',
    demo: 'One recording at two thresholds',
    result: 'Who got a response?',
    implementation: 'Model selection and calibration',
  },
  implementation: [
    'The compact convolutional network scored highest on validation data, so it became the decoder in the demo. The web app runs the exported ONNX model through FastAPI.',
    'A separate comparison used the first ten trials from each participant to adjust confidence, align the EEG signals or do both. Only the later recording runs counted towards the results.',
  ],
  researchUpdate: {
    heading: 'Could unlabelled EEG reduce the need for labelled trials?',
    description: 'Before learning left and right, one version of the network practised reconstructing missing EEG channels. A second version started from scratch with the same number of labelled trials.',
    detail: 'With 252 labels, mean balanced accuracy on validation data was 52.51% after pretraining and 53.73% from scratch. With all 2,832 labels the scores were 55.43% and 56.18% respectively, averaged over three runs.',
    link: 'https://intentlab-bci.vercel.app/research/pretraining',
  },
  datasetName: 'PhysioNet’s EEG Motor Movement/Imagery Dataset',
  datasetUrl: 'https://physionet.org/content/eegmmidb/1.0.0/',
  datasetNote: 'This demo uses recordings from',
  limitation: 'The demo uses recorded trials without a live headset connection and cannot read thoughts or serve as a medical device.',
  result: '61.1%',
  resultLabel: 'Mean balanced accuracy on all trials',
  resultNote: 'Both hands and all participants carry equal weight, with a 95% bootstrap interval of 55.8% to 66.6% against a 50% chance baseline.',
  evaluation: 'Of the 106 participants, 63 supplied the training data and 22 the validation data used to choose a model. The remaining 21 contributed 45 trials each to the final test.',
  uncertainty: 'At 75% confidence, 24 of the 27 commands matched the cue. One participant accounted for 20 of those commands, while 17 people never got a response.',
  reliability: 'Lowering the threshold to 60% would have given 12 more people a response, at the cost of 38 additional commands in the wrong direction.',
  validation: 'Neither figure justifies choosing a threshold after seeing the test results. On the separate validation data, no threshold reached 75% accuracy while retaining at least 20% of trials and at least 100 examples.',
  outcomes: [
    ['Correct commands', 24, 141],
    ['Wrong hand', 3, 41],
    ['No command', 918, 763],
    ['People who got a command', '4 of 21', '16 of 21'],
  ],
  steps: [
    { title: 'Participant 010, first trial', text: 'The cue asked this participant to imagine closing their left fist. The decoder gets three seconds of EEG from nine channels, with the cue kept aside for scoring.' },
    { title: 'At 75% confidence', text: 'On this recording the compact network gives the left hand about 53% and the right hand 47%, so neither reaches the default 75% needed to move the cursor.' },
    { title: 'At 50% confidence', text: 'Lowering the slider to 50% lets the cursor move left on exactly the same EEG. The slider changes which predictions count as commands, while the model scores stay fixed.' },
  ],
  stack: ['Python', 'PyTorch', 'ONNX', 'FastAPI', 'Parquet', 'Docker', 'GitHub Actions'],
};

// Only these two projects appear on the homepage and in its search preview.
export const featuredProjects = [
  { project: intentlab, href: '/projects/intentlab', summary: 'Decoding imagined hand movements from recorded EEG' },
  { project: genecraft, href: '/projects/genecraft', summary: 'Minecraft agents that share supplies and remember unfinished jobs' },
];

export const updates = [
  {
    published: '2026-12-24',
    headline: 'IntentLab now shows results for all 945 test trials',
    href: intentlab.live + '/#trial-explorer',
  },
  {
    published: '2026-10-26',
    headline: 'Testing EEG pretraining with 252 labelled trials',
    href: intentlab.researchUpdate.link,
  },
  {
    published: '2026-10-08',
    headline: 'IntentLab is featured in NeuroTechX’s Awesome BCI list',
    href: intentlab.recognitionUrl,
  },
];

export const projects = [
  { id: 'tree-outages', kind: 'Consulting project · Exploratory data analysis', icon: 'sprout', title: 'Woodland and power cuts', description: 'A climate resilience study for SSEN at Baringa, combining published electricity fault records with woodland, terrain and wind data to investigate where and when trees disrupt supply.', tags: ['Python', 'GeoPandas', 'xarray', 'Exploratory statistics'], image: '/projects/tree-outages.png', imageAlt: 'Notebook chart comparing daily wind gusts on tree related fault dates with other published electricity fault records', link: 'https://github.com/shrut10/Tree-Outage-Exploration' },
  { id: 'comparison', kind: 'Machine learning · Individual coursework', icon: 'network', title: 'Neural network vs polynomial regression', description: 'On the same noisy data, a polynomial with five coefficients achieved a validation mean squared error of 0.0307, compared with 0.0359 for a neural network with 5,345 parameters.', tags: ['PyTorch', 'NumPy', 'Plotly', 'pytest'], image: '/projects/model-comparison.png', imageAlt: 'Published comparison plot showing polynomial and neural network fits over the training and validation data', link: 'https://github.com/shrut10/Neural-Network-vs-Polynomial-Regression-for-Function-Approximation' },
  { id: 'housing', kind: 'Group coursework', icon: 'house', title: 'House prices & neighbourhoods', description: 'Adding the average price and income of the ten nearest training neighbours to a California housing model reduced test mean squared error from 0.2569 to 0.1672.', tags: ['Python', 'scikit learn', 'Graph features'], link: 'https://github.com/shrut10/House-Price-Prediction' },
  { id: 'pagerank', kind: 'Earlier project', icon: 'network', title: 'PageRank visualiser', description: 'A Python crawler stores links between pages in SQLite, computes PageRank over successive iterations and draws the resulting network in D3.', tags: ['Python', 'SQLite', 'PageRank', 'D3'], link: 'https://github.com/shrut10/pagerank' },
];

// Both the home page and the writing index order these by date.
const posts = [
  {
    title: 'On Rogue Agents',
    excerpt: 'What happens when a software agent treats the limits of its access as part of the problem? The Hugging Face incident offers a case study in how agents interpret permission.',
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
    excerpt: 'How much control would a player have over a generated world if the software had to infer their intentions from brain signals?',
    topic: 'World models & brain computer interfaces',
    published: '2026-11-23',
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
    excerpt: 'Michio Kaku’s The Future of the Mind raises a question for virtual reality. What would it feel like to navigate a world that responds to imagined movement?',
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
    excerpt: 'Athena Morrow’s work in Humans raises the question of how grief might affect our judgement of what counts as a machine mind.',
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

export const essays = [...posts].sort((a, b) => b.published.localeCompare(a.published));

export const markovPaper = {
  title: 'Structural dependencies in Markov processes',
  excerpt: 'An overview of communicating classes, irreducibility, periodicity and the links between discrete and continuous time.',
  link: '/pdfs/markov-essay.pdf',
};

export const about = {
  title: 'About',
  intro: 'I’m Jayashruthi Rajesh Babu, a final year data science student at the University of Leeds interested in machine learning for brain computer interfaces and software agents.',
};

export const contact = {
  title: 'Contact',
  note: 'If you’re interested in collaborating, have a question about the code or would like to discuss a graduate role, the easiest way to reach me is by email.',
};
