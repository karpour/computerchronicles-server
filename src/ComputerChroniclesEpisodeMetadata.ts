export type ComputerChroniclesGuest = {
    name: string,
    role?: string | null;
    organization?: string | null,
    books?: string[] | null,
};

export type ComputerChroniclesGuestExtended = {
    name: string,
    description?: string,
    links?: { label?: string, url: string; }[],
    wikiDescription?: string | undefined,
    wikiLink?: string | undefined,
    episodes: { [key: number]: ComputerChroniclesGuest; };
};


export type ComputerChroniclesProductExtended = {
    company?: string | undefined;
    product: string,
    description?: string | undefined,
    links?: { label?: string, url: string; }[],
    wikiDescription?: string | undefined,
    wikiLink?: string | undefined,
    episodes: { [key: number]: ComputerChroniclesFeaturedProduct; };
};

export type ComputerChroniclesOrganizationExtended = {
    name: string,
    wikiDescription?: string | undefined,
    wikiLink?: string | undefined,
    description?: string | undefined,
    links?: { label?: string, url: string; }[] | undefined,
    episodes: {
        [key: number]: {
            guests?: ComputerChroniclesGuest[];
            products?: ComputerChroniclesFeaturedProduct[];
            locations?: ComputerChroniclesLocation[];
        };
    };
};

export type ComputerChroniclesMapItem = {
    epsiodeNumber: number,
    episodeTitle: string,
    lat: number,
    lon: number,
    event: string | undefined,
    locationName: string | undefined,
    address: string,
};

export type GeoCodes = {
    [key: string]: { lat: number, lon: number; };
};

export function computerChroniclesGuestToString(guest: ComputerChroniclesGuest | null): string {
    if(guest==null) return "null"
    return `${guest.name}${guest.role ? " | " + guest.role : ""}`;
}

export type ComputerChroniclesFeaturedProduct = {
    company?: string | null;
    product: string,
};

export function computerChroniclesFeaturedProductToString(product: ComputerChroniclesFeaturedProduct): string {
    return `${product.company ? product.company + " | " : ""}${product.product}`;
}

export type ComputerChroniclesLocation = {
    event?: string;
    name: string;
    location?: string;
};

export function computerChroniclesLocationToString(location: ComputerChroniclesLocation): string {
    return `${location.name}${location.location ? " | " + location.location : ""}`;
}

export type ComputerChroniclesEpisodeIssues = {
    videoIssues?: boolean,
    audioIssues?: boolean,
    noAudio?: boolean,
};

export const COMPUTERCHRONICLES_EPISODE_STATUSES = ["unknown", "videochecked", "needswork", "review", "done"] as const;

export type ComputerChroniclesEpisodeStatus = typeof COMPUTERCHRONICLES_EPISODE_STATUSES[number];

export type ComputerChroniclesOriginalEpisodeMetadata = {
    iaIdentifier: string | null,
    issues?: ComputerChroniclesEpisodeIssues;
    title: string,
    episodeNumber: number,
    isReRun: false,
    airingDate: string,
    productionDate: string,
    description: string,
    host: ComputerChroniclesGuest | null,
    coHosts: ComputerChroniclesGuest[],
    guests: ComputerChroniclesGuest[],
    locations: ComputerChroniclesLocation[],
    featuredProducts: ComputerChroniclesFeaturedProduct[],
    tags: string[],
    status: ComputerChroniclesEpisodeStatus;
    randomAccess: string[] | null;
    randomAccessHost: ComputerChroniclesGuest | null,
    editedBy?: string;
    notes?: string;
    originalUrl?: string | null;
};

export type ComputerChroniclesRerunEpisodeMetadata = {
    issues?: ComputerChroniclesEpisodeIssues;
    iaIdentifier: string | null,
    episodeNumber: number,
    isReRun: true,
    reRunOf: number | null,
    productionDate: string,
    airingDate: string,
    status: ComputerChroniclesEpisodeStatus;
    randomAccess: string[] | null;
    randomAccessHost: ComputerChroniclesGuest | null,
    editedBy?: string;
    notes?: string;
    originalUrl?: string | null;
};


export type ComputerChroniclesEpisodeInfo = {
    episodeNumber: ComputerChroniclesEpisodeNumber,
    title: string,
} & ({
    isReRun: false,
} | {
    isReRun: true,
    reRunOf: number;
});

export type ComputerChroniclesEpisodeMetadata = ComputerChroniclesOriginalEpisodeMetadata | ComputerChroniclesRerunEpisodeMetadata;

export type ComputerChroniclesEpisodeNumber = number;

export type ComputerChroniclesEpisodeIndex = { [key: number]: ComputerChroniclesEpisodeMetadata | undefined; };

export function parseComputerChroniclesEpisodeNumber(epNum: string): ComputerChroniclesEpisodeNumber {
    return parseInt(epNum);
}


export type ComputerChroniclesOrganizationData = {
    wikiLink?: string;
    wikiDescription?: string;
};

export type ComputerChroniclesOrganizations = {
    [key: string]: ComputerChroniclesOrganizationData;
};

export function validateComputerChroniclesMetadata(metadata: unknown): ComputerChroniclesEpisodeMetadata {
    if (metadata && typeof (metadata) === 'object') {
        return metadata as ComputerChroniclesEpisodeMetadata;
    }
    throw new Error("Episode metadata is not an object");
}