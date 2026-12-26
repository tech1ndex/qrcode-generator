export function initialContent(search, fallback) {
    return new URLSearchParams(search).get("link")?.trim() || fallback;
}

function escapeWifiField(value) {
    return value.replace(/[\\;,:"]/g, "\\$&");
}

export function wifiPayload(ssid, password) {
    if (!ssid) {
        throw new Error("Enter a Wi-Fi network name.");
    }
    const security = password ? "WPA" : "nopass";
    return `WIFI:S:${escapeWifiField(ssid)};H:true;T:${security};P:${escapeWifiField(password)};;`;
}
