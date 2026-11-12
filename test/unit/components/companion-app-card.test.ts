import { expect, fixture, html } from "@open-wc/testing";
import "../../../src/components/companion-app-card.js";
import type { CompanionAppCard } from "../../../src/components/companion-app-card.js";

describe("companion-app-card", () => {
  it("says what the app does, with one labelled QR code to get it", async () => {
    const el = await fixture<CompanionAppCard>(
      html`<companion-app-card></companion-app-card>`
    );
    const root = el.shadowRoot!;

    expect(root.querySelector("h3")!.textContent!.trim()).to.equal(
      "Install the app now, so it's ready when your home is"
    );
    expect(
      [...root.querySelectorAll("li")].map((item) => item.textContent!.trim())
    ).to.deep.equal([
      "Control your smart home, at home or away",
      "Get notified, even on your smartwatch",
      "Automate with your location, battery and more",
      "Data goes straight to your home, no third parties",
    ]);
    // The card is a region named by its title
    expect(
      root.getElementById(
        root.querySelector("section")!.getAttribute("aria-labelledby")!
      )
    ).to.equal(root.querySelector("h3"));
    const codes = root.querySelectorAll("svg.qr");
    expect(codes).to.have.length(1);
    expect(codes[0].getAttribute("aria-label")).to.equal(
      "QR code to get the Home Assistant app"
    );
    expect(root.querySelector(".scan")!.textContent).to.contain(
      "Scan with your phone"
    );
    expect(root.querySelector(".scan")!.textContent).to.contain(
      "iPhone and Android"
    );
  });
});
