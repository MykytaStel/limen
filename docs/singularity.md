# Singularity development slice
The current branch integrates procedural galaxy rendering, spatial project graph, a local recommendation algorithm, frame timing, GPU square-kernel verification and spatial agent visualization.
The orbital model is circular and illustrative, not an astrophysical N-body simulation. Spatial agents use deterministic three-dimensional separation, alignment and cohesion with periodic boundaries. Recommendations use local visit counts, not a trained model. The WebGPU timing includes adapter/device initialization and readback.
No remote analytics or paid services are required. Verify npm ci, npm test, npm run build and manually exercise WebGL/WebGPU, mobile navigation and hidden-tab behavior before deployment.
