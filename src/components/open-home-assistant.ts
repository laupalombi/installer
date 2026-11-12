import { LitElement, css, html } from "lit";
import { customElement, property } from "lit/decorators.js";
import { localize } from "../localization/localize.js";
import {
  EXTERNAL_LINK_HINT_STYLE,
  EXTERNAL_LINK_REL,
  EXTERNAL_LINK_TARGET,
  homeAssistantUrl,
  openExternalLink,
} from "../utils/external-url.js";
import { renderCompanionQr } from "../utils/companion-qr.js";
import "@home-assistant/webawesome/dist/components/button/button.js";

/**
 * The two ways into a running Home Assistant, side by side: in the browser,
 * at the address it was found at, and in the app, which the QR code gets.
 */
@customElement("open-home-assistant")
export class OpenHomeAssistant extends LitElement {
  static styles = css`
    :host {
      display: flex;
      flex-wrap: wrap;
      align-items: stretch;
      gap: 1rem;
    }

    .option {
      display: flex;
      flex: 1 1 14rem;
      flex-direction: column;
      gap: 1rem;
      min-width: 0;
      padding: 1rem;
      background-color: var(--ha-background-color);
      border: 1px solid var(--ha-border-color);
      border-radius: var(--ha-card-border-radius);
    }

    .or {
      align-self: center;
      font-size: 0.8125rem;
      color: var(--ha-secondary-text-color);
    }

    h5 {
      margin: 0;
      font-size: 1rem;
      font-weight: 500;
      color: var(--ha-text-color);
    }

    /* The address on the left and "Open" on the right, as one button */
    wa-button {
      width: 100%;
    }

    wa-button::part(label) {
      display: flex;
      flex: 1;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
    }

    .address {
      font-family: var(--ha-font-family-code);
      overflow-wrap: anywhere;
    }

    .open {
      display: flex;
      align-items: center;
      gap: 0.375rem;
    }

    .open svg {
      width: 1rem;
      height: 1rem;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .app {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .qr {
      display: block;
      flex: none;
      width: 80px;
      height: 80px;
      border-radius: var(--ha-small-border-radius);
    }

    .app p {
      margin: 0;
      font-size: 0.8125rem;
      color: var(--ha-secondary-text-color);
    }
  `;

  /** Where Home Assistant answers, as the waiting step found it */
  @property() address = "";

  render() {
    return html`
      <div class="option">
        <h5>${localize("components.open_home_assistant.open_in_browser")}</h5>
        <wa-button
          variant="brand"
          href=${homeAssistantUrl(this.address)}
          target=${EXTERNAL_LINK_TARGET}
          rel=${EXTERNAL_LINK_REL}
          @click=${openExternalLink}
        >
          <span class="address" dir="ltr">${this.address}</span>
          <span class="open"
            >${localize("components.open_home_assistant.open")}<svg
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M7 17 17 7M8 7h9v9" /></svg
            ><span style=${EXTERNAL_LINK_HINT_STYLE}
              >${` ${localize("common.opens_in_browser")}`}</span
            ></span
          >
        </wa-button>
      </div>
      <span class="or">${localize("components.open_home_assistant.or")}</span>
      <div class="option">
        <h5>${localize("components.open_home_assistant.open_in_app")}</h5>
        <div class="app">
          ${renderCompanionQr()}
          <p>${localize("components.open_home_assistant.get_app")}</p>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "open-home-assistant": OpenHomeAssistant;
  }
}
