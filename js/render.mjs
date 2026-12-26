export function renderSvg(QRCode, content, size) {
    return new QRCode({
        content,
        container: "svg-viewbox",
        join: true,
        width: size,
        height: size,
    }).svg();
}

export function svgBlob(svg) {
    return new Blob([svg], { type: "image/svg+xml;charset=utf-8" });
}

export async function renderPng(svg, size) {
    const source = URL.createObjectURL(svgBlob(svg));
    try {
        const image = new Image();
        image.src = source;
        await image.decode();
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        canvas.getContext("2d").drawImage(image, 0, 0, size, size);
        return await new Promise((resolve, reject) => {
            canvas.toBlob((blob) => {
                if (blob) {
                    resolve(blob);
                } else {
                    reject(new Error("PNG export failed."));
                }
            }, "image/png");
        });
    } finally {
        URL.revokeObjectURL(source);
    }
}
