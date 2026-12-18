import {useState} from 'react'
import {Link, useParams} from 'react-router'
import {useGetPostQuery, useLazyGetPostQuery} from '../../../shared/api/api'

// Keyed by postId so the lazy "next" cursor resets when you open another post
export default function PostDetailPage() {
    const {postId} = useParams<{ postId: string }>()
    return <PostDetail key={postId} id={Number(postId)}/>
}

function PostDetail({id}: { id: number }) {
    // id of the next post the lazy query will load; advances after every click
    const [nextId, setNextId] = useState(id + 1)

    // Auto-fetching query: fires on mount, cached per `id` argument
    const {data: post, isLoading, isFetching, error} = useGetPostQuery(id, {skip: Number.isNaN(id)})

    // Lazy query experiment: fires only when the button is clicked.
    // Clicking it for an id already in the cache serves cached data (no network)
    // unless preferCacheValue is false.
    const [trigger, lazyResult] = useLazyGetPostQuery()

    if (isLoading) return <p>Loading post...</p>
    if (error || !post) return <p>Something went wrong</p>

    return (
        <>
            <Link to="/dashboard/posts">← Back to posts</Link>
            <h2>{post.title} {isFetching && <small>(refreshing…)</small>}</h2>
            <p>{post.body}</p>

            <h3>Lazy query experiment</h3>
            <button onClick={() => { void trigger(nextId, true); setNextId(n => n + 1) }}>
                Load next post (cache-first)
            </button>
            <button onClick={() => { void trigger(nextId, false); setNextId(n => n + 1) }}>
                Load next post (force refetch)
            </button>
            <p>Next to load: #{nextId}</p>
            {lazyResult.isFetching && <p>Fetching…</p>}
            {lazyResult.isError && <p>Failed to load post</p>}
            {lazyResult.data && <p><b>#{lazyResult.data.id}: {lazyResult.data.body}</b></p>}
        </>
    )
}
