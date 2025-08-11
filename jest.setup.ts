import { TextEncoder, TextDecoder } from "util";

if (typeof global.TextEncoder === "undefined") {
  (global as any).TextEncoder = TextEncoder;
}

if (typeof global.TextDecoder === "undefined") {
  (global as any).TextDecoder = TextDecoder;
}

// Polyfill para Jest (solo si sigue fallando)
if (typeof global.TextEncoder === "undefined") {
  // @ts-ignore
  global.TextEncoder = class {
    encode(input: string) {
      return Buffer.from(input);
    }
  };
}

if (typeof global.TextDecoder === "undefined") {
  // @ts-ignore
  global.TextDecoder = class {
    decode(buffer: Uint8Array) {
      return Buffer.from(buffer).toString();
    }
  };
}
