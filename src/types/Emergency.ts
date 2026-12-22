export interface Emergency {
    id: string;
    description: string;
    author: string;
    coordinates: {
        lon: number,
        lat: number
    },
    created: string;
    updated: string;
}