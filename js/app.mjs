import { initialContent, wifiPayload } from "./payload.mjs";
import { renderPng, renderSvg, svgBlob } from "./render.mjs";

const link = document.getElementById("linkBox");
const size = document.getElementById("imgSize");
const status = document.getElementById("status");
const preview = document.createElement("img");
preview.alt = "Generated QR code";
document.getElementById("qrcode").append(preview);

let current;

function showCode(getContent) {
    try {
        const content = getContent();
        const dimension = Number(size.value);
        const svg = renderSvg(globalThis.QRCode, content, dimension);
        preview.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
        current = { content, dimension, svg };
        status.textContent = "";
    } catch {
        status.textContent = "Could not generate this QR code. Check the input and try again.";
    }
}

function download(blob, filename) {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.download = filename;
    anchor.href = url;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function bindDownload(id, extension, makeBlob) {
    document.getElementById(id).addEventListener("click", async (event) => {
        event.preventDefault();
        if (!current) return;
        try {
            download(await makeBlob(current), `qrcode.${extension}`);
            status.textContent = "";
        } catch {
            status.textContent = "Could not download the QR code.";
        }
    });
}

document.getElementById("genBtn").addEventListener("click", () => showCode(() => link.value));
document.getElementById("genWifiBtn").addEventListener("click", () => {
    showCode(() => wifiPayload(document.getElementById("ssidBox").value, document.getElementById("pwdBox").value));
});
size.addEventListener("change", () => showCode(() => current?.content ?? link.value));

link.value = initialContent(window.location.search, link.defaultValue);
showCode(() => link.value);
bindDownload("dlsvg", "svg", ({ svg }) => svgBlob(svg));
bindDownload("dlpng", "png", ({ svg, dimension }) => renderPng(svg, dimension));
