# Portfolio Room

Een interactief portfolio in een gestileerde 3D-kamer. De televisie toont een presentatie en de computer opent een bureaublad met projecten, vaardigheden en een vaste portfolio-terminal. De kamer ondersteunt vaste camerastandpunten, toetsenbordbediening en een liggende mobiele weergave.

## Lokaal starten

Gebruik Node.js 20.19+ of 22.12+.

```sh
npm ci
npm run dev
```

Open de lokale URL die Vite toont. Deze versie gebruikt voorbeeldinhoud.

## Controleren en bouwen

```sh
npm run typecheck
npm run lint
npm test
npm run build
```

De productiebuild staat in `dist/`.

## Opbouw

- `src/scene/` bevat de 3D-modellen, camera’s en schermprojectie.
- `src/features/navigation/` beheert de camerastandpunten, panelen en terugnavigatie.
- `src/features/content/` bevat de televisie en bureaubladapps.
- `src/content/` bevat de voorbeeldinhoud.
