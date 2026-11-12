import { expect, fixture, html } from "@open-wc/testing";
import "../../../src/components/open-home-assistant.js";
import type { OpenHomeAssistant } from "../../../src/components/open-home-assistant.js";
import { captureOpenedUrls, restoreTauriIpc, settle } from "../tauri-ipc.js";

describe("open-home-assistant", () => {
  afterEach(() => restoreTauriIpc());

  it("offers the address in the browser, or a QR code for the app", async () => {
    const el = await fixture<OpenHomeAssistant>(
      html`<open-home-assistant address="192.0.2.60"></open-home-assistant>`
    );
    const root = el.shadowRoot!;

    expect(
      [...root.querySelectorAll("h5")].map((heading) => heading.textContent)
    ).to.deep.equal(["In your browser", "In the app"]);
    const button = root.querySelector("wa-button")!;
    expect(button.getAttribute("variant")).to.equal("brand");
    // Not pill-shaped, unlike the other buttons
    expect(button.hasAttribute("pill")).to.be.false;
    expect(button.getAttribute("href")).to.equal("http://192.0.2.60");
    expect(button.querySelector(".address")!.textContent).to.equal(
      "192.0.2.60"
    );
    expect(button.textContent).to.contain("Opens in your browser.");
    expect(root.querySelectorAll("svg.qr")).to.have.length(1);
  });

  it("opens the address outside the installer", async () => {
    const opened = captureOpenedUrls();
    const el = await fixture<OpenHomeAssistant>(
      html`<open-home-assistant address="192.0.2.60"></open-home-assistant>`
    );
    el.shadowRoot!.querySelector("wa-button")!.click();
    await settle();
    expect(opened).to.deep.equal(["http://192.0.2.60"]);
  });
});
