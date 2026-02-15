import type { ScanItem } from "../api/types";

interface ScanResultProps {
    items: ScanItem[];
}

export default function ScanResult({ items }: ScanResultProps) {
    if (!items.length) return null;

    return (
        <div>
            <h3>Detected Items</h3>
            <ul>
                {items.map((item, i) => (
                    <li key={i}>
                        {item.name} — ${item.price}
                    </li>
                ))}
            </ul>
        </div>
    );
}
