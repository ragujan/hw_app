import { useState } from "react";
import ImageUploader from "../components/ImageUploader";
import ScanResult from "../components/ScanResult";
import Loader from "../components/Loader";
import { scanImage } from "../api/scanApi";
import { ScanItem } from "../api/types";

export default function ScanPage() {
    const [loading, setLoading] = useState<boolean>(false);
    const [items, setItems] = useState<ScanItem[]>([]);

    const handleUpload = async (file: File) => {
        setLoading(true);
        try {
            const result = await scanImage(file);
            setItems(result.items || []);
        } catch (err) {
            alert("Scan failed");
        }
        setLoading(false);
    };

    return (
        <div>
            <h2>📸 Scan Product Prices</h2>
            <ImageUploader onUpload={handleUpload} />
            {loading && <Loader />}
            <ScanResult items={items} />
        </div>
    );
}
