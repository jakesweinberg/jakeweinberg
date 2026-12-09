// ─────────────────────────────────────────────────────────────
// BEHIND THE SCENES
// Drop photos and videos into  public/images/bts/  and list them
// here. Order doesn't matter: the BTS page shuffles them into a new
// collage on every visit. Videos (.mp4) play silently on a loop.
// Leave the list empty to hide the BTS page.
// ─────────────────────────────────────────────────────────────

export type BtsItem = {
  file: string; // filename inside public/images/bts/
  width: number;
  height: number;
  alt?: string;
};

export const bts: BtsItem[] = [
  { file: "IMG_0211.JPG", width: 2250, height: 3000 },
  { file: "IMG_0325.JPG", width: 2250, height: 3000 },
  { file: "IMG_0535.JPG", width: 2250, height: 3000 },
  { file: "IMG_0589.JPG", width: 2250, height: 3000 },
  { file: "IMG_0661.jpg", width: 1688, height: 3000 },
  { file: "IMG_0746.JPG", width: 2250, height: 3000 },
  { file: "IMG_8259.JPG", width: 2250, height: 3000 },
  { file: "IMG_8493.JPG", width: 2250, height: 3000 },
  { file: "IMG_9038.JPG", width: 2250, height: 3000 },
  { file: "IMG_9409.JPG", width: 1688, height: 3000 },
  { file: "IMG_9846.JPG", width: 1688, height: 3000 },
  { file: "IMG_9899.JPG", width: 1688, height: 3000 },
  { file: "IMG_9946.JPG", width: 1688, height: 3000 },
  { file: "IMG_6973.jpeg", width: 1512, height: 2016 },
  { file: "IMG_7239.jpeg", width: 1932, height: 2576 },
  { file: "IMG_7426.jpeg", width: 1718, height: 2576 },
  { file: "IMG_8348.jpeg", width: 1932, height: 2576 },
  { file: "IMG_8399.jpeg", width: 1932, height: 2576 },
  { file: "JWP.jpeg", width: 1726, height: 2158 },
  { file: "IMG_8597.jpeg", width: 1932, height: 2576 },
  { file: "JWPx_25.jpeg", width: 1932, height: 2576 },
  { file: "IMG_1139.jpeg", width: 2576, height: 1932 },
  { file: "IMG_1276.jpeg", width: 1449, height: 2576 },
  { file: "IMG_1419.jpeg", width: 1512, height: 2016 },
  { file: "ShaqFinal.mp4", width: 508, height: 960 },
  { file: "g2.mp4", width: 960, height: 720 },
];

export const isVideo = (file: string) => /\.(mp4|webm|mov)$/i.test(file);
