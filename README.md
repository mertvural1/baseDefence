# Base Defence

Minimal Three.js + TypeScript starter for a tower/base defence prototype.

Run locally:

```bash
cd "c:\Users\HUAWEI\Desktop\calismalar\baseDefence"
npm install
npm run dev
```

Open http://localhost:5173

Notes:
- Put optional GLB models in `public/models/` (e.g. `public/models/base.glb`).
- Put optional audio files in `public/audio/` (e.g. `public/audio/explosion.wav`).
 - Put optional GLB models in `public/models/` (e.g. `public/models/base.glb`).
 - Put optional audio files in `public/audio/` (e.g. `public/audio/explosion.wav`).
 - To use your provided images for visuals, save the images as:
	 - `public/assets/terminator.png` (enemy texture)
	 - `public/assets/base.png` (base texture)
	 If these files are not present, the game will attempt to load the remote URLs you gave as a fallback. Note: remote loading may be blocked by CORS.

Copyright note:
- The image at the Terminator link is likely copyrighted (movie character). Make sure you have the right to use it in a public project or portfolio. Consider using an original or royalty-free asset if you plan to publish.

What's included:
- Basic game loop and renderer: `src/core/*`
- Entities: `src/entities/*` (Base, Enemy, Turret, Bullet)
- Managers: `src/managers/*` (Wave, UI, Effects, Audio)
- Simple particle explosion effect

Next steps you can do:
- Run the project and verify the scene.
- Add your own models/audio into `public/`.
- Tweak values for gameplay and visuals.
