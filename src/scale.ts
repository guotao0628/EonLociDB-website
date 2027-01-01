export const sources = [
  { name: 'EonLociDB', repo: 'EonLociDB', commit: '50520e23c7b18e26fa85be38b4683dd6d7cdf8db', rust: 8222, ps: 557 },
  { name: 'EonLoci Studio', repo: 'EonLoci-Studio', commit: '98ba18264443976c41580fd1d9729e8691268244', rust: 1999, ps: 320 }
]
export const lines = sources.reduce((sum, s) => sum + s.rust + s.ps, 0).toLocaleString('en-US')
