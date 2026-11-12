import { LitElement, css, html, svg } from "lit";
import { customElement } from "lit/decorators.js";
import { localize } from "../localization/localize.js";
import { panelStyles } from "../utils/panel-styles.js";
import { renderCompanionQr } from "../utils/companion-qr.js";
import { roomForMascotBeside } from "../utils/breakpoints.js";

// Outlined, 24px icons: a phone, a bell, a map pin and a lock
const phone = svg`<rect x="6" y="2" width="12" height="20" rx="2" /><path d="M11 18h2" />`;
const bell = svg`<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" /><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />`;
const pin = svg`<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" />`;
const lock = svg`<rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" />`;

/**
 * What the companion app does for the user, with a QR code to get it. Shown
 * while an install runs, so the app is ready when Home Assistant is.
 */
@customElement("companion-app-card")
export class CompanionAppCard extends LitElement {
  static styles = css`
    :host {
      display: block;
      width: 100%;
      max-width: var(--ha-content-wide-width);
    }

    .card {
      ${panelStyles}
      max-width: none;
      gap: 1.5rem;
    }

    .text {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      min-width: 0;
    }

    .eyebrow {
      margin: 0 0 0.25rem;
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--ha-primary-color);
    }

    h3 {
      margin: 0;
      font-size: 1rem;
      font-weight: 500;
      line-height: 1.3;
      color: var(--ha-text-color);
    }

    ul {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      margin: 0;
      padding: 0;
      list-style: none;
    }

    li {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      font-size: 0.9375rem;
      color: var(--ha-text-color);
    }

    .icon {
      display: flex;
      flex: none;
      align-items: center;
      justify-content: center;
      width: 2.25rem;
      height: 2.25rem;
      border-radius: var(--ha-small-border-radius);
      background-color: var(--wa-color-brand-fill-quiet);
      color: var(--ha-primary-color);
    }

    .icon svg {
      width: 1.25rem;
      height: 1.25rem;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .scan {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.75rem;
      text-align: center;
    }

    .qr {
      display: block;
      width: 160px;
      height: 160px;
      border-radius: var(--ha-small-border-radius);
    }

    .scan-title {
      margin: 0;
      font-size: 0.9375rem;
      font-weight: 500;
      color: var(--ha-text-color);
    }

    .scan-note {
      margin: 0;
      font-size: 0.8125rem;
      color: var(--ha-secondary-text-color);
    }

    /* Wide enough, the code stands beside what the app does */
    @container ${roomForMascotBeside} {
      .card {
        flex-direction: row;
        align-items: center;
        gap: 2rem;
      }

      .text {
        flex: 1;
      }
    }
  `;

  render() {
    const benefits = [
      [phone, localize("components.companion_app_card.control")],
      [bell, localize("components.companion_app_card.notifications")],
      [pin, localize("components.companion_app_card.automations")],
      [lock, localize("components.companion_app_card.privacy")],
    ] as const;
    return html`
      <section class="card" aria-labelledby="companion-title">
        <div class="text">
          <div>
            <p class="eyebrow">
              ${localize("components.companion_app_card.eyebrow")}
            </p>
            <h3 id="companion-title">
              ${localize("components.companion_app_card.title")}
            </h3>
          </div>
          <ul>
            ${benefits.map(
              ([icon, text]) =>
                html`<li>
                  <span class="icon" aria-hidden="true"
                    ><svg viewBox="0 0 24 24">${icon}</svg></span
                  >
                  <span>${text}</span>
                </li>`
            )}
          </ul>
        </div>
        <div class="scan">
          ${renderCompanionQr()}
          <div>
            <p class="scan-title">
              ${localize("components.companion_app_card.scan")}
            </p>
            <p class="scan-note">
              ${localize("components.companion_app_card.platforms")}
            </p>
          </div>
        </div>
      </section>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "companion-app-card": CompanionAppCard;
  }
}
