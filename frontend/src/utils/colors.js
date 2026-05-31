const fallbackPalette = {
  primary: "#111821",
  secondary: "#233247",
  accent: "#7dd3fc",
  text: "#f8fafc",
};

const clamp = (value) => Math.max(0, Math.min(255, value));

const toHex = (value) => clamp(value).toString(16).padStart(2, "0");

const rgbToHex = (red, green, blue) =>
  `#${toHex(red)}${toHex(green)}${toHex(blue)}`;

const shiftColor = (color, amount) => {
  const normalized = color.replace("#", "");
  const red = parseInt(normalized.slice(0, 2), 16);
  const green = parseInt(normalized.slice(2, 4), 16);
  const blue = parseInt(normalized.slice(4, 6), 16);

  return rgbToHex(red + amount, green + amount, blue + amount);
};

export const getPaletteFromImage = (imageUrl) => {
  return new Promise((resolve) => {
    if (!imageUrl) {
      resolve(fallbackPalette);
      return;
    }

    const image = new Image();
    image.crossOrigin = "anonymous";

    image.onload = () => {
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d", { willReadFrequently: true });
      const sampleSize = 48;

      canvas.width = sampleSize;
      canvas.height = sampleSize;
      context.drawImage(image, 0, 0, sampleSize, sampleSize);

      const imageData = context.getImageData(0, 0, sampleSize, sampleSize).data;
      let red = 0;
      let green = 0;
      let blue = 0;
      let count = 0;

      for (let index = 0; index < imageData.length; index += 16) {
        const alpha = imageData[index + 3];

        if (alpha > 120) {
          red += imageData[index];
          green += imageData[index + 1];
          blue += imageData[index + 2];
          count += 1;
        }
      }

      if (!count) {
        resolve(fallbackPalette);
        return;
      }

      const base = rgbToHex(
        Math.round(red / count),
        Math.round(green / count),
        Math.round(blue / count),
      );

      resolve({
        primary: shiftColor(base, -54),
        secondary: shiftColor(base, -18),
        accent: shiftColor(base, 58),
        text: "#f8fafc",
      });
    };

    image.onerror = () => resolve(fallbackPalette);
    image.src = imageUrl;
  });
};
