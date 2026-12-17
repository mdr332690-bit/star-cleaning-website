// @vitest-environment node
import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import { createMemoryHistory } from "@tanstack/react-router";
import { RouterServer } from "@tanstack/react-router/ssr/server";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { getRouter } from "../router";

const adsId = "AW-18535502279";
const gtmId = "GTM-PL9T5ZPM";
const gtmLoader = "https://www.googletagmanager.com/gtm.js?id=";
const directAdsLoader = `https://www.googletagmanager.com/gtag/js?id=${adsId}`;
const sitemap = readFileSync(
  new URL("../../public/sitemap.xml", import.meta.url),
  "utf8",
);
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)]
  .map((match) => new URL(match[1]).pathname)
  .filter((path) => !path.endsWith("/review"));

async function renderPage(path: string) {
  const router = getRouter();
  router.update({ history: createMemoryHistory({ initialEntries: [path] }) });
  await router.load();
  return renderToString(<RouterServer router={router} />);
}

function headScripts(html: string) {
  const head = html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/)?.[1] ?? "";
  return [...head.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)];
}

describe("global Google Ads installation", () => {
  it.each(paths)(
    "server-renders one GTM loader in the head of %s",
    async (path) => {
      const html = await renderPage(path);
      const scripts = headScripts(html);
      expect(html.split(gtmLoader)).toHaveLength(2);
      const gtmScript = scripts.find((script) =>
        script[2].includes(gtmLoader),
      )!;
      expect(gtmScript[2]).toContain(gtmId);
      expect(html).not.toContain(directAdsLoader);
      expect(html).not.toContain(`gtag('config', '${adsId}'`);
      const privacyScript = scripts.find((script) =>
        script[2].includes("gtag('consent', 'default'"),
      )!;
      expect(privacyScript).toBeDefined();
      expect(html.indexOf(privacyScript[0])).toBeLessThan(
        html.indexOf(gtmScript[0]),
      );
      const isArabic = /^\/ar(?:\/|$)/.test(path);
      expect(html).toContain(`lang="${isArabic ? "ar" : "en"}"`);
      expect(html).toContain(`dir="${isArabic ? "rtl" : "ltr"}"`);
      expect(html).toContain('rel="canonical"');
    },
  );

  it.each([
    [false, null, null],
    [true, null, null],
    [true, "invalid", null],
    [true, "accepted", ["granted", "granted", "denied"]],
    [true, "rejected", ["denied", "denied", "denied"]],
    [true, "analytics", ["denied", "granted", "denied"]],
    [true, "measurement", ["granted", "denied", "granted"]],
    [true, "both", ["granted", "granted", "granted"]],
  ] as const)(
    "queues privacy commands before GTM (existing queue: %s, choice: %s)",
    async (hasExistingQueue, choice, expectedConsent) => {
      const html = await renderPage("/");
      const previousEvent = { event: "before-tag" };
      const dataLayer: unknown[] = hasExistingQueue ? [previousEvent] : [];
      const insertedScripts: Array<{ src?: string; async?: boolean; fetchPriority?: string }> = [];
      let queueAtInsertion: unknown[] = [];
      const firstScript = {
        parentNode: {
          insertBefore(script: { src?: string }) {
            queueAtInsertion = [...(context.dataLayer as unknown[])];
            insertedScripts.push(script);
          },
        },
      };
      const context = createContext({
        ...(hasExistingQueue ? { dataLayer } : {}),
        localStorage: { getItem: () => choice },
        document: {
          addEventListener() {},
          documentElement: { setAttribute() {} },
          getElementsByTagName: () => [firstScript],
          createElement: () => ({}),
        },
      });
      runInContext("window = globalThis", context);
      for (const script of headScripts(html)) {
        if (!/\bsrc=|application\/ld\+json/.test(script[1]) && script[2]) {
          expect(() => runInContext(script[2], context)).not.toThrow();
        }
      }
      const queue = context.dataLayer as unknown[];
      if (hasExistingQueue) {
        expect(queue).toBe(dataLayer);
        expect(queue[0]).toBe(previousEvent);
      }
      expect(queueAtInsertion).toEqual(queue);
      const commands = queueAtInsertion
        .filter(
          (entry) =>
            Object.prototype.toString.call(entry) === "[object Arguments]",
        )
        .map((entry) => Array.from(entry as IArguments));
      expect(commands.filter((command) => command[0] === "config")).toEqual([]);
      expect(commands[0]).toEqual([
        "consent",
        "default",
        {
          ad_storage: "denied",
          analytics_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
        },
      ]);
      const policy = commands.find((command) => command[0] === "policy")!;
      expect(policy.slice(0, 2)).toEqual([
        "policy",
        "detect_user_provided_data",
      ]);
      // Deny detection for current and future container IDs.
      const denyDetection = policy[2] as (...args: unknown[]) => boolean;
      for (const container of [adsId, gtmId, "GTM-PZQ6WQ9G"]) {
        for (const dataSource of ["auto", "manual", "code"]) {
          expect(
            denyDetection(container, "detect_user_provided_data", {
              dataSource,
            }),
          ).toBe(false);
        }
      }
      expect(commands.find((command) => command[0] === "set")).toEqual([
        "set",
        {
          allow_enhanced_conversions: false,
          allow_google_signals: false,
          allow_ad_personalization_signals: false,
          ads_data_redaction: true,
        },
      ]);
      const updates = commands.filter(
        (command) => command[0] === "consent" && command[1] === "update",
      );
      expect(updates).toEqual(
        expectedConsent === null
          ? []
          : [
              [
                "consent",
                "update",
                {
                  ad_storage: expectedConsent[0],
                  analytics_storage: expectedConsent[1],
                  ad_user_data: expectedConsent[2],
                  ad_personalization: "denied",
                },
              ],
            ],
      );
      expect(commands.filter((command) => command[0] === "js")).toHaveLength(1);
      expect(queueAtInsertion.at(-1)).toMatchObject({ event: "gtm.js" });
      expect(insertedScripts).toEqual([
        { src: `${gtmLoader}${gtmId}`, async: true, fetchPriority: "low" },
      ]);
    },
  );
});

it("measures trusted contact taps once before hydration without collecting link contents", async () => {
  const html = await renderPage("/");
  const script = headScripts(html).find((s) => s[2].includes("gtag('consent', 'default'"))!;
  let tap!: (event: unknown) => void;
  let now = 0;
  const context = createContext({
    performance: { now: () => now },
    document: { addEventListener: (name: string, callback: typeof tap) => {
      if (name === "click") tap = callback;
    } },
  });
  runInContext("window = globalThis", context);
  runInContext(script[2], context);
  const queue = context.dataLayer as unknown[];
  const initial = queue.length;
  const click = (contact: string, isTrusted = true) => tap({
    isTrusted, button: 0,
    target: { closest: () => ({
      dataset: { contact }, protocol: contact === "phone" ? "tel:" : "https:",
      origin: "https://wa.me", href: "https://wa.me/000?text=private",
    }) },
  });
  click("phone", false);
  click("whatsapp", false);
  expect(queue).toHaveLength(initial);
  for (const channel of ["phone", "whatsapp"]) {
    click(channel);
    click(channel);
  }
  expect(queue).toHaveLength(initial + 3);
  expect(queue[initial]).toEqual({ event: "verified_phone_click" });
  expect(Array.from(queue[initial + 1] as IArguments)).toEqual([
    "event", "conversion",
    { send_to: "AW-18535502279/1InDCOPy0McdEMejtYZF", value: 1, currency: "USD" },
  ]);
  expect(queue[initial + 2]).toEqual({ event: "contact_click" });
  now = 2000;
  click("whatsapp");
  expect(queue).toHaveLength(initial + 4);
  expect(queue[initial + 3]).toEqual({ event: "contact_click" });
});
