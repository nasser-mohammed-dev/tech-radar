
import type { Story } from '../hook/types';

function timeAgo(seconds: number): string {
    const minutes = Math.floor((Date.now() / 1000 - seconds) / 60);
    if (minutes < 1) return 'now';
    if (minutes < 60) return `after ${minutes} minute`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `after ${hours} hour`;
    return `after ${Math.floor(hours / 24)} day`;
}

export function StoryCard({ story }: { story: Story }) {
    return (
        <article className="card">
            <a 
                className="card__title"
                href={story.url ?? story.hnUrl}
                target="_blank"
                rel="noreferrer"
            >
                {story.title}
            </a>
            
            <p className="card__meta">
                <span>{story.domain}</span>
                <span>Points {story.points}</span>
                <span>Comments {story.comments}</span>
                <span>{timeAgo(story.time)}</span>
            </p>
        </article>
    )
}
