export interface ScanItem {
    name: string;
    price: number;
}

export interface ScanResponse {
    items: ScanItem[];
}
