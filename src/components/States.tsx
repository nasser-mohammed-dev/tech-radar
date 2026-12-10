
export function Loading() {
    return <p className="state">Loading...</p>
}

export function Empty() {
    return <p className="state">There is no news in this section right now.</p>
}


interface ErrorProps {
    message: string;
    onRetry: () => void;
}


export function ErrorBox({ message, onRetry } : ErrorProps) {
    return (
        <div className="state state--error">
            <p>Unable to retrieve news: {message}</p>
            <button type="button" className="retry" onClick={onRetry}>
                Try again
            </button>
        </div>
    )
}


