const API_URL = "http://localhost:4000";

export async function scanImage(file) {
    const formData = new FormData();
    formData.append("image", file);

    const res = await fetch(`${API_URL}/scan`, {
        method: "POST",
        body: formData
    });

    if (!res.ok) {
        throw new Error("Scan failed");
    }

    return res.json();
}
