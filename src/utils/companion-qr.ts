import { svg } from "lit";
import { localize } from "../localization/localize.js";

/*
 * The QR code for the companion app, drawn once for COMPANION_APP_URL: the
 * dark modules as one path, 29 modules to a side. It is a fixed code, so the
 * installer needs no QR library at run time. If COMPANION_APP_URL changes,
 * draw the code again (error correction level M) and replace the path.
 */
const MODULES = 29;
// The quiet zone a scanner needs around the code, in modules
const QUIET_ZONE = 4;
const PATH =
  "M0 0h7v1h-7zM8 0h2v1h-2zM12 0h2v1h-2zM15 0h1v1h-1zM17 0h3v1h-3zM22 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h1v1h-1zM11 1h3v1h-3zM16 1h3v1h-3zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM9 2h3v1h-3zM15 2h1v1h-1zM18 2h3v1h-3zM22 2h1v1h-1zM24 2h3v1h-3zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h3v1h-3zM14 3h1v1h-1zM17 3h1v1h-1zM22 3h1v1h-1zM24 3h3v1h-3zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h1v1h-1zM12 4h1v1h-1zM14 4h2v1h-2zM17 4h1v1h-1zM19 4h1v1h-1zM22 4h1v1h-1zM24 4h3v1h-3zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM11 5h1v1h-1zM13 5h1v1h-1zM19 5h2v1h-2zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h7v1h-7zM8 7h2v1h-2zM15 7h4v1h-4zM0 8h1v1h-1zM2 8h2v1h-2zM5 8h3v1h-3zM11 8h3v1h-3zM15 8h4v1h-4zM22 8h1v1h-1zM25 8h1v1h-1zM27 8h2v1h-2zM0 9h3v1h-3zM4 9h1v1h-1zM7 9h1v1h-1zM11 9h1v1h-1zM13 9h2v1h-2zM16 9h1v1h-1zM19 9h6v1h-6zM28 9h1v1h-1zM1 10h2v1h-2zM4 10h3v1h-3zM8 10h1v1h-1zM12 10h2v1h-2zM16 10h1v1h-1zM23 10h1v1h-1zM26 10h2v1h-2zM0 11h2v1h-2zM3 11h1v1h-1zM5 11h1v1h-1zM8 11h1v1h-1zM10 11h1v1h-1zM16 11h1v1h-1zM18 11h1v1h-1zM20 11h3v1h-3zM28 11h1v1h-1zM0 12h2v1h-2zM3 12h4v1h-4zM8 12h5v1h-5zM14 12h1v1h-1zM17 12h1v1h-1zM19 12h1v1h-1zM23 12h1v1h-1zM25 12h2v1h-2zM0 13h1v1h-1zM3 13h1v1h-1zM8 13h2v1h-2zM11 13h2v1h-2zM14 13h6v1h-6zM22 13h1v1h-1zM26 13h3v1h-3zM1 14h1v1h-1zM4 14h1v1h-1zM6 14h2v1h-2zM9 14h2v1h-2zM12 14h2v1h-2zM16 14h2v1h-2zM19 14h1v1h-1zM21 14h1v1h-1zM23 14h1v1h-1zM26 14h3v1h-3zM0 15h1v1h-1zM3 15h1v1h-1zM5 15h1v1h-1zM8 15h1v1h-1zM11 15h1v1h-1zM14 15h1v1h-1zM16 15h1v1h-1zM21 15h3v1h-3zM27 15h1v1h-1zM0 16h2v1h-2zM4 16h1v1h-1zM6 16h1v1h-1zM8 16h1v1h-1zM10 16h1v1h-1zM14 16h2v1h-2zM18 16h4v1h-4zM23 16h3v1h-3zM27 16h1v1h-1zM1 17h2v1h-2zM4 17h2v1h-2zM7 17h1v1h-1zM9 17h3v1h-3zM14 17h4v1h-4zM20 17h1v1h-1zM23 17h1v1h-1zM25 17h3v1h-3zM0 18h1v1h-1zM4 18h3v1h-3zM12 18h4v1h-4zM18 18h1v1h-1zM21 18h3v1h-3zM26 18h1v1h-1zM2 19h2v1h-2zM5 19h1v1h-1zM9 19h2v1h-2zM13 19h2v1h-2zM16 19h4v1h-4zM21 19h1v1h-1zM24 19h1v1h-1zM26 19h1v1h-1zM1 20h1v1h-1zM4 20h1v1h-1zM6 20h2v1h-2zM9 20h6v1h-6zM17 20h2v1h-2zM20 20h7v1h-7zM8 21h1v1h-1zM11 21h1v1h-1zM16 21h1v1h-1zM20 21h1v1h-1zM24 21h5v1h-5zM0 22h7v1h-7zM8 22h2v1h-2zM11 22h1v1h-1zM14 22h1v1h-1zM19 22h2v1h-2zM22 22h1v1h-1zM24 22h2v1h-2zM27 22h1v1h-1zM0 23h1v1h-1zM6 23h1v1h-1zM8 23h1v1h-1zM12 23h4v1h-4zM18 23h3v1h-3zM24 23h2v1h-2zM28 23h1v1h-1zM0 24h1v1h-1zM2 24h3v1h-3zM6 24h1v1h-1zM9 24h1v1h-1zM11 24h1v1h-1zM17 24h1v1h-1zM20 24h5v1h-5zM26 24h1v1h-1zM0 25h1v1h-1zM2 25h3v1h-3zM6 25h1v1h-1zM8 25h1v1h-1zM11 25h2v1h-2zM15 25h4v1h-4zM21 25h1v1h-1zM23 25h3v1h-3zM28 25h1v1h-1zM0 26h1v1h-1zM2 26h3v1h-3zM6 26h1v1h-1zM8 26h3v1h-3zM12 26h2v1h-2zM18 26h1v1h-1zM20 26h1v1h-1zM23 26h1v1h-1zM26 26h1v1h-1zM28 26h1v1h-1zM0 27h1v1h-1zM6 27h1v1h-1zM10 27h1v1h-1zM14 27h2v1h-2zM18 27h1v1h-1zM20 27h1v1h-1zM22 27h2v1h-2zM25 27h1v1h-1zM27 27h1v1h-1zM0 28h7v1h-7zM8 28h1v1h-1zM10 28h1v1h-1zM13 28h2v1h-2zM18 28h6v1h-6zM27 28h1v1h-1z";

/**
 * The code as an image, on white whatever the theme, since scanners need dark
 * modules on a light ground. Its size is the CSS's to set.
 */
export function renderCompanionQr() {
  const side = MODULES + 2 * QUIET_ZONE;
  return svg`<svg
    class="qr"
    viewBox="0 0 ${side} ${side}"
    role="img"
    aria-label=${localize("utils.companion_qr.label")}
    shape-rendering="crispEdges"
  >
    <rect width=${side} height=${side} fill="#ffffff" />
    <path
      transform="translate(${QUIET_ZONE} ${QUIET_ZONE})"
      fill="#000000"
      d=${PATH}
    />
  </svg>`;
}
