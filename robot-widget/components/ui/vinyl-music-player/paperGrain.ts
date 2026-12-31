const grainDataUrlCache = new Map<number, string>();

function rng(seed: number): () => number {
  let a = (Number.isFinite(seed) ? Math.floor(seed) : 0) >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function createPaperGrainCanvas(seed = 42): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = 160;
  canvas.height = 160;
  const context = canvas.getContext("2d");
  if (!context) return null;

  const image = context.createImageData(160, 160);
  const random = rng(seed);
  for (let i = 0; i < image.data.length; i += 4) {
    const value = random() < 0.5 ? 0 : 255;
    image.data[i] = value;
    image.data[i + 1] = value;
    image.data[i + 2] = value;
    image.data[i + 3] = Math.floor(random() * 46);
  }
  context.putImageData(image, 0, 0);
  return canvas;
}

export function generatePaperGrainDataUrl(seed = 42): string {
  const cached = grainDataUrlCache.get(seed);
  if (cached) return cached;
  const canvas = createPaperGrainCanvas(seed);
  if (!canvas) return "";
  const url = canvas.toDataURL();
  if (url) grainDataUrlCache.set(seed, url);
  return url;
}
