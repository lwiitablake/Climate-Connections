// Each connection links a discipline or campus role to a shared climate topic.
const topics = {
  heat: { title: 'Extreme heat', mark: '☀', color: 'peach' },
  smoke: { title: 'Wildfire smoke', mark: '≋', color: 'lilac' },
  water: { title: 'Water and drought', mark: '≈', color: 'blue' },
  energy: { title: 'Energy transitions', mark: 'ϟ', color: 'gold' },
  coast: { title: 'Coastal change', mark: '∿', color: 'blue' },
};

const disciplines = [
  {
    id: 'earth', title: 'Earth & environmental science', mark: '△', color: 'mint',
    description: 'Investigate how climate changes over time and how those changes show up in local landscapes.',
    connections: [
      ['heat', 'How has extreme heat changed where we live?', 'Compare local temperature records across multiple decades using a consistent definition of extreme heat.', 'A chart with a written interpretation that distinguishes a long-term trend from short-term variability.'],
      ['coast', 'What makes one stretch of coastline more exposed than another?', 'Compare elevation, landforms, and development on two coastal maps.', 'An annotated comparison that identifies what each map can and cannot establish about exposure.'],
    ],
  },
  {
    id: 'math', title: 'Math & statistics', mark: '∑', color: 'blue',
    description: 'Use climate data to practice interpreting patterns, variation, and uncertainty.',
    connections: [
      ['heat', 'How are tree canopy and surface temperature related?', 'Compare canopy and temperature measurements across neighborhoods using a scatterplot.', 'An interpretation of the pattern and an explanation of why the plot alone cannot establish causation.'],
      ['water', 'How sensitive is a drought comparison to the years we choose?', 'Compare rainfall summaries across time windows and examine how the baseline affects the story.', 'Two comparisons with a short justification for the chosen baseline.'],
    ],
  },
  {
    id: 'language', title: 'English & communication', mark: '“A”', color: 'peach',
    description: 'Build arguments, evaluate evidence, and communicate with a real audience.',
    connections: [
      ['heat', 'Where should a college add shade first?', 'Write a recommendation for campus leaders using a campus map and two evidence sources.', 'A memo with a defensible claim, credible evidence, and a response to a tradeoff.'],
      ['smoke', 'How should a campus communicate when smoke disrupts outdoor activities?', 'Compare two public-facing advisories, then revise one for students who commute or work outdoors.', 'An advisory with clear actions and an explanation of choices about audience, evidence, and tone.'],
    ],
  },
  {
    id: 'society', title: 'History & social sciences', mark: '◫', color: 'gold',
    description: 'Trace how institutions, policies, and community decisions influence climate exposure.',
    connections: [
      ['heat', 'How did past land-use decisions shape heat exposure today?', 'Compare historical planning records with present-day maps and identify what additional evidence would help establish a link.', 'An evidence-based argument that distinguishes documented decisions from plausible explanations.'],
      ['coast', 'Whose priorities shape decisions about coastal adaptation?', 'Compare public records from a coastal planning decision and identify whose concerns appear in the record.', 'A source analysis that explains how competing interests shaped the options considered.'],
    ],
  },
  {
    id: 'business', title: 'Business & accounting', mark: '◩', color: 'mint',
    description: 'Compare costs, tradeoffs, and assumptions behind climate-related decisions.',
    connections: [
      ['heat', 'How should a college compare two cooling investments?', 'Build a cost comparison for two campus cooling options over the same time horizon.', 'A comparison that separates upfront and operating costs and explains how a key assumption changes the result.'],
      ['energy', 'When might an energy upgrade pay back its initial cost?', 'Compare two utility-price scenarios for an equipment upgrade.', 'A spreadsheet and a recommendation that explains which assumptions drive the decision.'],
    ],
  },
  {
    id: 'health', title: 'Nursing & allied health', mark: '+', color: 'lilac',
    description: 'Connect environmental exposure with patient education and access to care.',
    connections: [
      ['heat', 'How can patient education reflect someone’s access to cooling?', 'Adapt a heat-safety conversation for a case involving outdoor work and limited cooling at home.', 'A simulated conversation that identifies practical options and checks patient understanding.'],
      ['smoke', 'How can a patient make sense of air quality information?', 'Use a case to practice explaining a local air quality advisory in plain language.', 'A teach-back exchange that checks whether the patient can explain the advice and how it applies to their situation.'],
    ],
  },
  {
    id: 'trades', title: 'Career & technical education', mark: '◇', color: 'gold',
    description: 'Apply trade skills to real conditions in buildings, worksites, and infrastructure.',
    connections: [
      ['heat', 'What contributes to heat exposure on a worksite?', 'Compare two jobsite layouts and identify a feasible change using course safety criteria.', 'An annotated site plan and a rationale that connects the change to the source of exposure.'],
      ['energy', 'What could lower cooling demand in a building?', 'Evaluate equipment, shading, or envelope options for a given building scenario.', 'A recommendation supported by technical criteria and a description of the information needed before installation.'],
    ],
  },
  {
    id: 'arts', title: 'Arts & design', mark: '◒', color: 'peach',
    description: 'Use visual choices to communicate environmental change and community experience.',
    connections: [
      ['coast', 'How can a visual work show coastal change over time?', 'Create an illustrated sequence from dated photographs or maps.', 'A sequence that makes time and place legible and documents where the source material came from.'],
      ['smoke', 'How can signage communicate changing air quality quickly?', 'Prototype an air quality display and test how participants interpret it.', 'A revised prototype with a rationale grounded in observed comprehension.'],
    ],
  },
  {
    id: 'agriculture', title: 'Agriculture & plant science', mark: '❋', color: 'mint',
    description: 'Explore how water, heat, and landscape choices shape growing conditions.',
    connections: [
      ['water', 'How would drought affect an irrigation plan?', 'Adapt an irrigation plan to a reduced water budget using crop needs and site conditions.', 'A plan that explains how the water allocation follows from the constraints.'],
      ['heat', 'Which factors matter when choosing plants for a hot campus site?', 'Compare candidates using shade, water needs, soil, and maintenance constraints.', 'A planting recommendation with evidence for the selected criteria and tradeoffs.'],
    ],
  },
  {
    id: 'services', title: 'Library, advising & student services', mark: '◎', color: 'blue', staff: true,
    description: 'Examine how students find and use support when climate events interrupt daily routines.',
    connections: [
      ['heat', 'Can a student quickly find an accessible place to cool down?', 'Walk through the campus information from the perspective of a student arriving by transit.', 'A list of observed gaps and a proposed revision with hours, directions, and accessibility information.'],
      ['smoke', 'How will students learn what changed when smoke disrupts campus activities?', 'Trace where students would look for current schedule and service updates.', 'A walkthrough that identifies conflicting or missing information and proposes a clear update path.'],
    ],
  },
];
