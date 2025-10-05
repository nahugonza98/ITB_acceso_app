import CryptoJS from "crypto-js";

// ⚙️ Codificación base64url (sin padding y segura)
function base64UrlEncode(str) {
  return btoa(unescape(encodeURIComponent(str)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

// 🔐 Clave secreta temporal compartida con PHP
const SECRET_KEY = "clave_local_temporal_123"; // ¡Debe ser la misma en PHP!

// 📦 Generador de token firmado
export function makeSignedToken(userId) {
  const ts = Math.floor(Date.now() / 1000); // timestamp actual
  const payload = { uid: userId, ts };
  const payloadStr = JSON.stringify(payload);
  const payloadB64 = base64UrlEncode(payloadStr);

  const signature = CryptoJS.HmacSHA256(payloadB64, SECRET_KEY).toString(CryptoJS.enc.Hex);
  return `${payloadB64}.${signature}`;
}
