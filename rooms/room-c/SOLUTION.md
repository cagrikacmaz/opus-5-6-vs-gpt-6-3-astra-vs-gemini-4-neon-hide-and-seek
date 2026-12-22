# Solution: The Postmaster's Study

## Key Location

The golden key (`golden_key`, a single merged `THREE.Mesh`, `13.05 cm` long) rests flat on the dark emerald velvet floor inside **Bin `A5`** (top row `A`, 5th column from the left when facing the cabinet) of the wooden **Postmaster's Sorting Cabinet** against the **West wall (`x = -3.20 m`)**.

- **Key world center:** `(-2.840, 2.375, -0.750)`
- **Bin `A5` geometry:** floor at `y = 2.36 m`, velvet top at `y = 2.368 m`, `z = -0.75 m`, open top, with a `16.5 cm` solid walnut front lip (`y = 2.36 m` to `2.525 m`, outer face `x = -2.750 m`, inner face `x = -2.762 m`) bearing the cream-and-brass plaque **`A5`**.

## Reachable Camera Pose Where the Key Is Visible

From the following camera pose (reachable with left-drag orbit, wheel zoom, and right-drag pan, and strictly inside the `6.4 m × 4.1 m × 5.8 m` room bounds):

- **Camera position:** `[-2.68, 3.13, -0.75]`
- **Camera target:** `[-2.95, 2.38, -0.75]`

At this pose, the camera looks down into the open top of Bin `A5` from `~0.77 m` away, showing the entire `13.05 cm` golden key **100% unoccluded** at **~135 px** along its longest side in a `1280×720` viewport.

*(Verified alternate reachable pose clicked directly during browser testing: `position: [-2.6846, 3.1293, -1.2062]`, `target: [-3.0890, 2.2400, -1.2106]`, where the full key is also 100% unoccluded and ~125 px long.)*

## Intended Human Clue

Directly ahead of the starting camera on the **North wall (`z = -2.90 m`)** hangs a gilded shadow-box frame topped with a bronze keyhole escutcheon, containing a gold-and-charcoal random-dot mosaic. It is a **static 3D parallax kinematogram**: a perspective-aligned cutout layer (`← A5`) sits `17 cm` in front of the identical random-dot backplane inside a mosaic-lined shadow-box recess.

- In any single static screenshot, the mosaic looks like uniform random noise.
- The moment a human orbits smoothly with the mouse at 60 fps, **`← A5`** detaches cleanly in 3D via motion parallax, pointing directly left toward the Postmaster's Sorting Cabinet and naming **Bin `A5`**.
