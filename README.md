# VidTSX Full Project

Полный рабочий проект Remotion для рендера TSX в MP4.

## Запуск

```bash
npm install
npm run dev
```

## Рендер в MP4

```bash
npm run render
```

Готовое видео будет сохранено в `out/video.mp4`.

## Что внутри

- `src/AnimatedSlide.tsx` — ваш исходный TSX-файл
- `src/Root.tsx` — подключение композиции
- `src/index.ts` — точка входа Remotion
- `remotion.config.ts` — базовая конфигурация
