import type { Story, Tab } from './types';

const HN = 'https://hacker-news.firebaseio.com/v0';
const ALGOLIA = 'https://hn.algolia.com/api/v1';

interface HNItem {
    id: number;
    title?: string;
    url?: string;
    score?: number;
    by?: string;
    descendants?: number;
    time?: number;
}

interface AlgoliaHit {
    objectID: string;
    title: string | null;
    url: string | null;
    points: number | null;
    author: string | null;
    num_comments: number | null;
    created_at_i: number;
}

interface AlgoliaResponse {
    hits: AlgoliaHit[];
}

function domainOf(url: string | null | undefined): string {
    if (!url) return 'news.ycombinator.com';
    try {
        return new URL(url).hostname.replace(/^www\./, '');
    } catch {
        return 'news.ycombinator.com';
    }
}

async function getJson<T>(url: string, signal: AbortSignal): Promise<T> {
    const res = await fetch(url, { signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as T;
}

async function fetchTop(signal: AbortSignal): Promise<Story[]> {
    const ids = await getJson<number[]>(`${HN}/topstories.json`, signal);
    const items = await Promise.all(
        ids.slice(0, 20).map((id) => getJson<HNItem | null>(`${HN}/item/${id}.json`, signal)),
    );

    return items
        .filter((item): item is HNItem & { title: string } => item !== null && !!item.title)
        .map((item) => ({
            id: item.id,
            title: item.title,
            url: item.url ?? null,
            domain: domainOf(item.url),
            points: item.score ?? 0,
            author: item.by ?? 'unknown',
            comments: item.descendants ?? 0,
            time: item.time ?? 0,
            hnUrl: `https://news.ycombinator.com/item?id=${item.id}`,
        }));
}

async function fetchSearch(query: string, tag: string, signal: AbortSignal): Promise<Story[]> {
    const params = new URLSearchParams({ tags: tag, hitsPerPage: '20' });
    if (query) params.set('query', query);

    const data = await getJson<AlgoliaResponse>(
        `${ALGOLIA}/search_by_date?${params.toString()}`,
        signal,
    );

    return data.hits
        .filter((hit): hit is AlgoliaHit & { title: string } => !!hit.title)
        .map((hit) => ({
            id: Number(hit.objectID),
            title: hit.title,
            url: hit.url,
            domain: domainOf(hit.url),
            points: hit.points ?? 0,
            author: hit.author ?? 'unknown',
            comments: hit.num_comments ?? 0,
            time: hit.created_at_i ?? 0,
            hnUrl: `https://news.ycombinator.com/item?id=${hit.objectID}`,
        }));
}

export function fetchStories(tab: Tab, signal: AbortSignal): Promise<Story[]> {
    if (tab === 'top') return fetchTop(signal);
    if (tab === 'ai') return fetchSearch('AI', 'story', signal);
    return fetchSearch('', 'show_hn', signal);
}
