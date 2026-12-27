// Minimalist Nordic medical-cross + dual-bar icon for se-vab-sjuklon.
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function inRoundedRect(x, y, rx, ry, rw, rh, rad) {
  if (x < rx || x > rx + rw || y < ry || y > ry + rh) return false;
  const cx = Math.max(rx + rad, Math.min(x, rx + rw - rad));
  const cy = Math.max(ry + rad, Math.min(y, ry + rh - rad));
  const dx = x - cx;
  const dy = y - cy;
  return dx * dx + dy * dy <= rad * rad;
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const px = (x + 0.5) / n;
      const py = (y + 0.5) / n;
      // Nordic cross / shield motif in off-white (#f5f3ec) over deep spruce (#345747)
      // with subtle warm gold accent bar (#e2b857) for 80/20 split
      const inFrame = inRoundedRect(px, py, 0.16, 0.16, 0.68, 0.68, 0.12) &&
        !inRoundedRect(px, py, 0.22, 0.22, 0.56, 0.56, 0.08);
      const inCross = (Math.abs(px - 0.42) < 0.048 && Math.abs(py - 0.44) < 0.15) ||
        (Math.abs(py - 0.44) < 0.048 && Math.abs(px - 0.42) < 0.15);
      const inAccentBar = inRoundedRect(px, py, 0.56, 0.56, 0.18, 0.14, 0.03);
      let color = 0x345747;
      if (inFrame || inCross) color = 0xf5f3ec;
      else if (inAccentBar) color = 0xe2b857;
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
