export interface Publication {
  title: string;
  year: number;
  venue: string;
  award?: string;
  summary: string;
  paperUrl?: string;
  codeUrl?: string;
  selected?: boolean;
}

export const publications: Publication[] = [
  {
    title: 'AlphaProof Nexus',
    year: 2026,
    venue: 'Google DeepMind',
    summary:
      'Advancing AI-assisted formal mathematics and automated reasoning within DeepMind’s Science & Strategic Initiatives Unit.',
    paperUrl: 'https://arxiv.org/html/2605.22763v1',
    selected: true,
  },
  {
    title: 'Learning Interestingness in Automated Mathematical Theory Formation (FERMAT)',
    year: 2025,
    venue: 'NeurIPS 2025',
    award: 'Spotlight',
    summary:
      'An RL environment and LLM-guided evolutionary approach for discovering interesting mathematical concepts and theorems from scratch.',
    paperUrl: 'https://arxiv.org/abs/2511.14778',
    codeUrl: 'https://github.com/trishullab/Fermat',
    selected: true,
  },
  {
    title: 'CLEVER: A Curated Benchmark for Formally Verified Code Generation',
    year: 2025,
    venue: 'NeurIPS 2025',
    summary:
      'A benchmark of 161 end-to-end formally verified code generation problems in Lean, testing both specification synthesis and provably correct implementation.',
    paperUrl: 'https://arxiv.org/abs/2505.13938',
    codeUrl: 'https://github.com/trishullab/clever',
    selected: true,
  },
  {
    title: 'ProofWala: Multilingual Proof Data Synthesis and Theorem-Proving',
    year: 2025,
    venue: 'Preprint / ITP 2026',
    summary:
      'A unified framework for multilingual proof-step synthesis and cross-assistant transfer across Lean and Coq.',
    paperUrl: 'https://arxiv.org/abs/2502.04671',
    codeUrl: 'https://github.com/trishullab/proof-wala',
    selected: true,
  },
  {
    title: 'PutnamBench: Evaluating Neural Theorem-Provers on the Putnam Mathematical Competition',
    year: 2024,
    venue: 'NeurIPS 2024',
    award: 'ICML AI4Math Best Paper',
    summary:
      'A multilingual benchmark of 1,697 formalizations across 640 Putnam competition problems in Lean 4, Isabelle, and Coq.',
    paperUrl: 'https://arxiv.org/pdf/2407.11214',
    selected: true,
  },
  {
    title: 'COPRA: An In-Context Learning Agent for Formal Theorem-Proving',
    year: 2024,
    venue: 'COLM 2024',
    summary:
      'A stateful backtracking in-context learning agent for formal theorem-proving in Lean and Coq.',
    paperUrl: 'https://arxiv.org/abs/2310.04353',
    codeUrl: 'https://github.com/trishullab/copra',
  },
  {
    title: 'k-NIM Trees: Characterization and Enumeration',
    year: 2022,
    venue: 'Preprint',
    summary:
      'Graph-theoretic characterization and enumeration of k-NIM trees in inverse eigenvalue problems for graphs.',
    paperUrl: 'https://arxiv.org/pdf/2208.05450',
  },
];
