# TSX Renderer App

Windows desktop app on Electron that lets you choose a `.tsx` file and render it to `.mp4` using Remotion.

## Install

```bash
npm install
```

## Run the app

```bash
npm start
```

## Build `.exe`

```bash
npm run make
```

The built installer / app package will appear inside the `out` folder.

## Notes

Your TSX file should export either:

```tsx
export const AnimatedSlide = () => { ... }
```

or

```tsx
export const HelloWorld = () => { ... }
```
