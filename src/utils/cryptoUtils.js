// src/utils/cryptoUtils.js

// Convert string to ArrayBuffer
export const str2ab = (str) => new TextEncoder().encode(str);

// Convert ArrayBuffer to string
export const ab2str = (buf) => new TextDecoder().decode(buf);

// Convert ArrayBuffer to hex string
export const buf2hex = (buffer) =>
  Array.from(new Uint8Array(buffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

// Convert hex string back to ArrayBuffer
export const hex2buf = (hex) =>
  new Uint8Array(hex.match(/.{1,2}/g).map((byte) => parseInt(byte, 16))).buffer;
