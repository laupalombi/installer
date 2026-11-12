import { LitElement, html, css, type TemplateResult } from "lit";
import { customElement, property } from "lit/decorators.js";
import { localize } from "../localization/localize.js";
import { renderExternalLink } from "../utils/external-link.js";
import { badgeStyles } from "../utils/card-styles.js";
import { linkStyles } from "../utils/link-styles.js";
import { panelStyles } from "../utils/panel-styles.js";
import { roomForMascotBeside } from "../utils/breakpoints.js";
import { sectionLabelStyles } from "../utils/section-label-styles.js";
import { getPlatform } from "../utils/platform.js";
import { mdiApple, mdiCheckCircle, mdiGooglePlay } from "../utils/icons.js";
import { APP_STORE_URL, GOOGLE_PLAY_URL } from "../utils/urls.js";
import { renderIcon } from "../utils/render-icon.js";
import { renderCasitaHappy } from "./install-mascot.js";
import "./inline-notice.js";
import {
  ViewAccessibility,
  reducedMotionStyles,
} from "../utils/view-accessibility.js";

/** A step with a title of its own, under which its detail follows */
export interface InstallSuccessStep {
  title: string;
  description?: string | TemplateResult;
  /** What the step shows, such as the choices it offers */
  content?: TemplateResult;
}

@customElement("install-success")
export class InstallSuccess extends LitElement {
  protected readonly _accessibility = new ViewAccessibility(this);

  static styles = [
    reducedMotionStyles,
    badgeStyles,
    linkStyles,
    sectionLabelStyles,
    css`
      /* Its own width, not the window's, decides between the layouts */
      :host {
        display: flex;
        flex-direction: column;
        height: 100%;
        text-align: center;
        container-type: inline-size;
      }

      /* Narrow, Casita stands above the heading */
      .layout {
        display: flex;
        flex-direction: column;
        align-items: center;
      }

      .hero {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-bottom: 1.5rem;
      }

      .details {
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 100%;
      }

      .mascot-container {
        width: 160px;
        height: 160px;
        margin-bottom: 1.5rem;
      }

      .casita-mascot {
        width: 100%;
        height: 100%;
      }

      .status {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        margin: 0 0 0.25rem;
        font-size: 0.9375rem;
        font-weight: 500;
        color: var(--ha-success-color);
      }

      .status svg {
        width: 18px;
        height: 18px;
        fill: currentColor;
      }

      h2 {
        font-size: 2rem;
        font-weight: 500;
        color: var(--ha-text-color);
        margin: 0 0 0.5rem 0;
      }

      .subtitle {
        font-size: 1rem;
        color: var(--ha-secondary-text-color);
        margin: 0 0 2rem 0;
      }

      /* The steps in a card, wide enough for the choices a step offers */
      .next-steps {
        ${panelStyles}
        gap: 1rem;
        max-width: var(--ha-content-wide-width);
        text-align: start;
        margin-bottom: 1rem;
      }

      .next-steps[hidden] {
        display: none;
      }

      .steps-list {
        display: flex;
        flex-direction: column;
        gap: 1.25rem;
        margin: 0;
        padding: 0;
        list-style: none;
      }

      .step-item {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
      }

      .badge {
        font-weight: 500;
      }

      /* Step 0, which may be skipped: quieter than the steps that follow */
      .optional .badge {
        background-color: transparent;
        border: 1.5px solid var(--ha-secondary-text-color);
        color: var(--ha-secondary-text-color);
        box-sizing: border-box;
      }

      .optional .step-text {
        color: var(--ha-secondary-text-color);
      }

      @media (forced-colors: active) {
        .optional .badge {
          background-color: Canvas;
          border-color: CanvasText;
          color: CanvasText;
        }
      }

      /* A step with a title: its detail under it, and its choices below */
      .step-body {
        display: flex;
        flex: 1;
        flex-direction: column;
        gap: 0.25rem;
        min-width: 0;
      }

      .step-title {
        margin: 0;
        padding-top: 2px;
        font-size: 1rem;
        font-weight: 500;
        line-height: 1.5;
        color: var(--ha-text-color);
      }

      .step-description {
        margin: 0;
        font-size: 0.9375rem;
        color: var(--ha-secondary-text-color);
      }

      .step-content {
        margin-top: 0.5rem;
      }

      .step-text {
        font-size: 1rem;
        color: var(--ha-text-color);
        line-height: 1.5;
        padding-top: 2px;
        min-width: 0;
        overflow-wrap: anywhere;
      }

      /* Its heading as close to the links as the next steps' heading is
         to the steps */
      .companion-section {
        ${panelStyles}
        gap: 1rem;
        max-width: var(--ha-content-wide-width);
      }

      .companion-title {
        font-size: 1rem;
        font-weight: 500;
        color: var(--ha-text-color);
        margin: 0;
      }

      .app-links {
        display: flex;
        justify-content: center;
        gap: 1rem;
        flex-wrap: wrap;
      }

      .app-link {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.625rem 1rem;
        background-color: var(--ha-background-color);
        border: 1px solid var(--ha-control-border-color);
        border-radius: var(--ha-small-border-radius);
        color: var(--ha-text-color);
        text-decoration: none;
        font-size: 0.875rem;
        font-weight: 500;
        transition: all 0.2s ease;
      }

      .app-link:hover {
        background-color: var(--ha-primary-fill);
        border-color: var(--ha-primary-color);
        color: var(--wa-color-brand-on-loud);
      }

      .app-link:hover svg {
        fill: var(--wa-color-brand-on-loud);
      }

      .app-link svg {
        width: 20px;
        height: 20px;
        fill: var(--ha-text-color);
        transition: fill 0.2s ease;
      }

      .tip-section {
        width: 100%;
        box-sizing: border-box;
        max-width: var(--ha-content-wide-width);
        margin-bottom: 1rem;
        padding: 1rem;
        background-color: var(--wa-color-brand-fill-quiet);
        border-radius: var(--ha-small-border-radius);
        font-size: 0.875rem;
        color: var(--ha-text-color);
        text-align: start;
      }

      .next-steps-footer {
        margin: 1.25rem 0 0;
      }

      .tip-section strong {
        color: var(--ha-primary-color);
      }

      /* Wide enough, Casita stands beside the heading, so the artwork
         doesn't push the next steps down and out of view */
      @container ${roomForMascotBeside} {
        .hero {
          flex-direction: row;
          justify-content: center;
          gap: 3rem;
          width: 100%;
          max-width: var(--ha-content-wide-width);
          text-align: start;
        }

        .status {
          justify-content: flex-start;
        }

        .subtitle {
          margin-bottom: 1.5rem;
        }

        .hero .heading {
          flex: 1;
          min-width: 0;
        }

        .mascot-container {
          flex-shrink: 0;
          margin-bottom: 0;
        }

        .layout > .details {
          max-width: var(--ha-content-wide-width);
        }
      }
    `,
  ];
  /** What the heading says, if not that all is set */
  @property({ attribute: false }) heading: string | null = null;
  @property({ attribute: false }) subtitle: string | TemplateResult = "";
  /** Above the heading, with a check: what happened, such as "Installed" */
  @property({ attribute: false }) status = "";
  /** Under "Next steps", which is left out without any */
  @property({ attribute: false }) steps: (
    | string
    | TemplateResult
    | InstallSuccessStep
  )[] = [];
  /** A step before the first, numbered 0, that may be skipped */
  @property({ attribute: false }) optionalStep: string | TemplateResult = "";
  @property({ attribute: false }) tip: string | TemplateResult = "";
  /** Warns not to format the written drive, where the OS offers to. */
  @property({ attribute: false }) formatWarning = false;
  /** Shown below the steps, such as a link to further documentation. */
  @property({ attribute: false }) footer: string | TemplateResult = "";
  /** Links to the companion app, once Home Assistant is there to use it */
  @property({ type: Boolean }) companion = true;

  render() {
    const title = this.heading ?? localize("components.install_success.title");
    const platform = this.formatWarning && getPlatform();
    const notice =
      platform === "macos"
        ? localize("common.success.do_not_format.macos")
        : platform === "windows"
          ? localize("common.success.do_not_format.windows")
          : "";

    return html`
      <div class="layout">
        <div class="hero">
          <div class="mascot-container" aria-hidden="true">
            ${renderCasitaHappy()}
          </div>
          <div class="heading">
            ${this.status
              ? html`<p class="status">
                  ${renderIcon(mdiCheckCircle)}<span>${this.status}</span>
                </p>`
              : ""}
            <h2>${title}</h2>
            <p class="subtitle">${this.subtitle}</p>
            <!-- On the heading's axis, with what it follows from -->
            <slot name="action"></slot>
          </div>
        </div>
        <div class="details">
          <div class="next-steps" ?hidden=${!this.steps.length}>
            <h3 class="section-label next-steps-title">
              ${localize("components.install_success.next_steps")}
            </h3>
            ${notice
              ? html`<inline-notice><p>${notice}</p></inline-notice>`
              : ""}
            <ol
              class="steps-list"
              role="list"
              aria-label=${localize("components.install_success.next_steps")}
            >
              ${this.optionalStep
                ? html`<li class="step-item optional">
                    <span class="badge">0</span>
                    <span class="step-text">${this.optionalStep}</span>
                  </li>`
                : ""}
              ${this.steps.map(
                (step, index) => html`
                  <li class="step-item">
                    <span class="badge">${index + 1}</span>
                    ${this._renderStep(step)}
                  </li>
                `
              )}
            </ol>
            ${this.footer
              ? html`<p class="next-steps-footer">${this.footer}</p>`
              : ""}
          </div>
          <slot></slot>
          ${this.tip ? html`<div class="tip-section">${this.tip}</div>` : ""}
          ${this.companion
            ? html`<!-- A heading of its own, so the app links don't read as part of
                 the next steps -->
                <div class="companion-section">
                  <h3 class="companion-title">
                    ${localize("components.install_success.companion_app")}
                  </h3>
                  <div class="app-links">
                    ${renderExternalLink(
                      APP_STORE_URL,
                      html`${renderIcon(mdiApple)}
                        <span
                          >${localize(
                            "components.install_success.app_store"
                          )}</span
                        >`,
                      { className: "app-link" }
                    )}
                    ${renderExternalLink(
                      GOOGLE_PLAY_URL,
                      html`${renderIcon(mdiGooglePlay)}
                        <span
                          >${localize(
                            "components.install_success.google_play"
                          )}</span
                        >`,
                      { className: "app-link" }
                    )}
                  </div>
                </div>`
            : ""}
        </div>
      </div>
    `;
  }

  private _renderStep(step: string | TemplateResult | InstallSuccessStep) {
    if (typeof step === "string" || !("title" in step)) {
      return html`<span class="step-text">${step}</span>`;
    }
    return html`<div class="step-body">
      <h4 class="step-title">${step.title}</h4>
      ${step.description
        ? html`<p class="step-description">${step.description}</p>`
        : ""}
      ${step.content
        ? html`<div class="step-content">${step.content}</div>`
        : ""}
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "install-success": InstallSuccess;
  }
}
