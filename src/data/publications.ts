export interface Publication {
  title: string;
  authors: string[];
  date: string;
  venue: string;
  award?: string;
  summary: string;
  paperUrl?: string;
  codeUrl?: string;
  selected?: boolean;
}

export const publications: Publication[] = [
  {
    title: 'Discovering Formally Verified Quantum Programs with AI',
    authors: [
      'Sergey Shirobokov',
      'Ben Jaderberg',
      'Katerina Hristova',
      'George Tsoukalas',
      'Johannes Bausch',
      'et al.',
    ],
    date: 'Nov 2026',
    venue: 'Preprint',
    summary:
      'Developed "formal-quantum-computation", a Lean library for modeling quantum computation, which AI agents use to discover and verify novel quantum algorithms across quantum primitives, chemistry, and simulation, achieving order-of-magnitude speedups over previous best constructions.',
    paperUrl: 'https://arxiv.org/abs/2611.09822',
    selected: true,
  },
  {
    title: 'Advancing Mathematics Research with AI-Driven Formal Proof Search (AlphaProof Nexus)',
    authors: [
      'George Tsoukalas',
      'Anton Kovsharov',
      'Sergey Shirobokov',
      'Anja Surina',
      'Moritz Firsching',
      'Gergely Bérczi',
      'et al.',
    ],
    date: 'May 2026',
    venue: 'Science',
    summary:
      'An early agentic formal proof-search system in Lean that autonomously resolved open Erdős problems and conjectures in algebraic geometry and quantum optics.',
    paperUrl: 'https://www.science.org/doi/10.1126/science.aej2213',
    selected: true,
  },
  {
    title: 'Learning Interestingness in Automated Mathematical Theory Formation',
    authors: [
      'George Tsoukalas',
      'Rahul Saha',
      'Amitayush Thakur',
      'Sabrina Reguyal',
      'Swarat Chaudhuri',
    ],
    date: 'Nov 2025',
    venue: 'NeurIPS 2025',
    award: 'Spotlight',
    summary:
      'An RL environment and LLM-guided evolutionary approach for discovering interesting mathematical concepts and theorems without any priors.',
    paperUrl: 'https://arxiv.org/abs/2511.14778',
    selected: true,
  },
  {
    title: 'CLEVER: A Curated Benchmark for Formally Verified Code Generation',
    authors: [
      'Amitayush Thakur',
      'Jasper Lee',
      'George Tsoukalas',
      'Meghana Sistla',
      'Matthew Zhao',
      'Stefan Zetzsche',
      'Greg Durrett',
      'Yisong Yue',
      'Swarat Chaudhuri',
    ],
    date: 'May 2025',
    venue: 'NeurIPS 2025',
    summary:
      'A benchmark of 161 end-to-end formally verified code generation problems in Lean, testing both specification synthesis and provably correct implementation.',
    paperUrl: 'https://arxiv.org/abs/2505.13938',
    codeUrl: 'https://github.com/trishullab/clever',
    selected: true,
  },
  {
    title: 'PutnamBench: Evaluating Neural Theorem-Provers on the Putnam Mathematical Competition',
    authors: [
      'George Tsoukalas',
      'Jasper Lee',
      'John Jennings',
      'Jimmy Xin',
      'Michelle Ding',
      'Michael Jennings',
      'Amitayush Thakur',
      'Swarat Chaudhuri',
    ],
    date: 'Jul 2024',
    venue: 'NeurIPS 2024',
    award: 'ICML AI4Math Best Paper',
    summary:
      'A benchmark of 672 Putnam competition problems formalized in Lean, Isabelle, and Coq.',
    paperUrl: 'https://arxiv.org/pdf/2407.11214',
    codeUrl: 'https://github.com/trishullab/PutnamBench',
    selected: true,
  },
  {
    title: 'COPRA: An In-Context Learning Agent for Formal Theorem-Proving',
    authors: [
      'Amitayush Thakur',
      'George Tsoukalas',
      'Yeming Wen',
      'Jimmy Xin',
      'Swarat Chaudhuri',
    ],
    date: 'May 2024',
    venue: 'COLM 2024',
    summary:
      'A stateful backtracking in-context learning agent for formal theorem-proving in Lean and Coq.',
    paperUrl: 'https://arxiv.org/abs/2310.04353',
    codeUrl: 'https://github.com/trishullab/copra',
  },
  {
    title: 'k-NIM Trees: Characterization and Enumeration',
    authors: [
      'Charles R. Johnson',
      'George Tsoukalas',
      'Greyson C. Wesley',
      'Zachary Zhao',
    ],
    date: 'Aug 2022',
    venue: 'Preprint',
    summary:
      'Graph-theoretic characterization and enumeration of k-NIM trees in inverse eigenvalue problems for graphs.',
    paperUrl: 'https://arxiv.org/pdf/2208.05450',
  },
];
