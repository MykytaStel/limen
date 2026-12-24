# Laboratory
Signal: radix-2 FFT, normalized single-sided spectrum, 256 samples over one second. Particle: semi-implicit Euler with bounded central acceleration, illustrative rather than precision orbital mechanics. Biosphere: toroidal Conway grid, seeded initialization. Neural: fixed weights, not trained. Performance: worker-isolated CPU DFT/FFT median of seven batches of five transforms at 1024 samples. No GPU timing claims.
Run npm ci, npm test, npm run build. Browser QA: run/pause, reset, seed reproducibility, tab switching, worker completion, mobile layout, export. No backend or paid APIs.

Optional 3D view renders the same numerical results as instanced geometry with orbit controls. Performance remains a CPU-only experiment; no GPU benchmark is claimed. Mobile users can reach the lab directly from the header.
