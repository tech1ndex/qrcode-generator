import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { runInNewContext } from "node:vm";

import { initialContent, wifiPayload } from "../js/payload.mjs";
import { renderSvg, svgBlob } from "../js/render.mjs";

const vendor = readFileSync(new URL("../lib/qrcode.min.js", import.meta.url), "utf8");
const QRCode = runInNewContext(vendor + "\nQRCode;");

test("prefills shared content and uses the default for blank links", () => {
    assert.equal(initialContent("?link=https%3A%2F%2Fexample.test%2Fa%3Fb%3D1", "default"), "https://example.test/a?b=1");
    assert.equal(initialContent("?link=%20", "default"), "default");
});

test("escapes special characters in Wi-Fi fields", () => {
    assert.equal(
        wifiPayload("Office;WiFi", "p:a,s\\word"),
        "WIFI:S:Office\\;WiFi;H:true;T:WPA;P:p\\:a\\,s\\\\word;;",
    );
    assert.equal(wifiPayload("Guest", ""), "WIFI:S:Guest;H:true;T:nopass;P:;;");
    assert.throws(() => wifiPayload("", "secret"), /network name/);
});

test("renders downloadable QR SVG at the selected size", async () => {
    const svg = renderSvg(QRCode, "https://example.test", 512);
    assert.match(svg, /viewBox="0 0 512 512"/);
    assert.match(svg, /<path/);
    const blob = svgBlob(svg);
    assert.equal(blob.type, "image/svg+xml;charset=utf-8");
    assert.equal(await blob.text(), svg);
});
