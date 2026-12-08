# Architecture

The project is a dependency-free single-page Canvas game.

- **HTML:** semantic page structure, canvas, HUD, instructions, and controls.
- **CSS:** responsive layout, console panels, colour palette, and overlays.
- **Canvas renderer:** stained-glass rose, target nodes, beam, crystal, and particles.
- **Game state:** current level, mode, alignment angle, stability, focus, balance, and target completion.
- **Animation loop:** requestAnimationFrame with a capped delta time for stable updates.