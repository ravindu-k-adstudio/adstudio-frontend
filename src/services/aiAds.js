const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function readJson(response) {
    try {
        return await response.json();
    } catch {
        return {};
    }
}

function normalizeImageResponse(data) {
    const candidate =
        data?.artworkUrl || data?.imageUrl || data?.image_url ||
        data?.image || data?.generatedImage || data?.artwork?.url ||
        data?.data?.[0]?.url || data?.result?.artworkUrl || data?.result?.imageUrl || data?.image?.url;
    if (typeof candidate === "string") {
        if (/^https?:\/\//i.test(candidate) || candidate.startsWith("data:")) return candidate;
        try { return new URL(candidate.startsWith("/") ? candidate : `/${candidate}`, new URL(API_URL).origin).toString(); }
        catch { return candidate; }
    }

    const base64 = data?.imageBase64 || data?.b64_json || data?.data?.[0]?.b64_json;
    if (typeof base64 === "string" && base64.length) {
        return base64.startsWith("data:") ? base64 : `data:image/png;base64,${base64}`;
    }
    return "";
}

const wait = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

export async function generateAIAd({ form, logoFile, productFiles = [], token }) {
    if (!token) throw new Error("Your session has expired. Please sign in again.");

    const body = new FormData();
    Object.entries(form).forEach(([key, value]) => body.append(key, value ?? ""));
    if (logoFile) body.append("logo", logoFile);
    productFiles.forEach((file) => body.append("productImages", file));
    body.append("layoutStrategy", "one-visual-six-editable-ad-layouts");
    body.append("requestedImageCount", "1");

    // The same key protects against duplicate POSTs if the browser retries a request.
    const idempotencyKey = globalThis.crypto?.randomUUID
        ? globalThis.crypto.randomUUID()
        : `aiad-${Date.now()}-${Math.random().toString(36).slice(2)}`;

    const headers = {
        Authorization: `Bearer ${token}`,
        "Idempotency-Key": idempotencyKey
    };

    const response = await fetch(`${API_URL}/ai-ads/generate`, {
        method: "POST",
        headers,
        body
    });

    let data = await readJson(response);
    if (!response.ok) {
        const error = new Error(data.message || data.error || `AI generation failed (${response.status}).`);
        error.code = data.code || "";
        error.status = response.status;
        throw error;
    }

    let jobId = data.jobId || data.generationId;
    const freeTrial = Boolean(data.freeTrial);
    if (!data.artworkUrl && jobId) {
        const deadline = Date.now() + 4 * 60 * 1000;
        while (Date.now() < deadline) {
            await wait(2500);
            const statusResponse = await fetch(`${API_URL}/ai-ads/${encodeURIComponent(jobId)}`, {
                method: "GET",
                headers: { Authorization: `Bearer ${token}` }
            });
            data = await readJson(statusResponse);
            if (!statusResponse.ok) {
                throw new Error(data.message || `Unable to check generation status (${statusResponse.status}).`);
            }
            if (data.status === "failed") {
                throw new Error(data.message || "The AI couldn't generate this advertisement. Your ad allowance has been returned.");
            }
            if (data.status === "completed" || data.artworkUrl) break;
        }
    }

    const artworkUrl = normalizeImageResponse(data);
    if (!artworkUrl) {
        throw new Error("Generation is taking longer than expected. Please try again from your AI generation history.");
    }

    return {
        artworkUrl,
        generationId: data.generationId || data.jobId || jobId || null,
        generatedCopy: data.generatedCopy || data.adCopy || data.copy || {},
        remainingGenerations: data.remainingGenerations,
        freeTrial,
        model: data.model || data.result?.model || ""
    };
}

export async function consumeDownloadShareCredit({ generationId = null, token }) {
    if (!token) throw new Error("Your session has expired. Please sign in again.");

    const response = await fetch(`${API_URL}/user/consume`, {
        method: "POST",
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(generationId ? { generationId } : {})
    });

    const data = await readJson(response);
    if (!response.ok || data.allowed === false) {
        const error = new Error(data.message || "Unable to authorize this export.");
        error.code = data.code || "";
        error.status = response.status;
        throw error;
    }
    return true;
}
