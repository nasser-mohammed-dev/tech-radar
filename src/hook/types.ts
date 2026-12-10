
export type Tab = 'top' | 'ai' | 'show';

export interface Story {
    id: number;
    title: string;
    url: string | null;
    domain: string;
    points: number;
    author: string;
    comments: number;
    time: number;
    hnUrl: string;
}

