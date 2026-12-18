import {
        useCreatePostMutation, useDeletePostMutation, useGetPostsQuery, useUpdatePostMutation,
} from '../../../shared/api/api'
import {Link} from 'react-router'
import type {Post} from "../../../shared/types/postTypes.ts";

export default function PostPage () {

        const {data, isLoading, error } = useGetPostsQuery();

        // TEMPORARY: mutation demos. Inspect method / payload / response in DevTools > Network.
        const [createPost, createResult] = useCreatePostMutation();
        const [updatePost, updateResult] = useUpdatePostMutation();
        const [deletePost, deleteResult] = useDeletePostMutation();
        let state
        if (isLoading) {

                state = <p>Loading posts...</p>
        }
        if(error) {
                state = <p>Something went wrong</p>
        }

        return <>
        <h2>All post will appear here</h2>
                <div>
                        <button onClick={() => createPost({title: 'New post', body: 'Created from RTK Query', userId: 1})}>
                                Create post (POST)
                        </button>
                        <button onClick={() => updatePost({id: 1, title: 'Updated title'})}>
                                Update post 1 (PATCH)
                        </button>
                        <button onClick={() => deletePost(1)}>
                                Delete post 1 (DELETE)
                        </button>
                        <pre>
create: {createResult.isLoading ? 'loading…' : JSON.stringify(createResult.data ?? createResult.error)}
{'\n'}update: {updateResult.isLoading ? 'loading…' : JSON.stringify(updateResult.data ?? updateResult.error)}
{'\n'}delete: {deleteResult.isLoading ? 'loading…' : JSON.stringify(deleteResult.data ?? deleteResult.error)}
                        </pre>
                </div>
                {state}
                <div>
                        {data?.map((post: Post) => {
                                return <p key={post.id}><Link to={`/dashboard/posts/${post.id}`}>{post.title}</Link></p>
                        })}
                </div>
        </>
}