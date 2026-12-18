import {createApi, fetchBaseQuery}   from "@reduxjs/toolkit/query/react";

import type {Post} from "../types/postTypes.ts";

export const postApi = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({baseUrl: "https://jsonplaceholder.typicode.com/"}),
    endpoints: (builder) => ({
        getPosts: builder.query<Post[], void>({ query: () => 'posts?_limit=20' }),
        getPost: builder.query<Post, number>({ query: (id) => `posts/${id}` }),

        // Mutations: fire on demand, never cached. jsonplaceholder fakes the write
        // (responds 201/200 with the payload but does not persist anything).
        createPost: builder.mutation<Post, Omit<Post, 'id'>>({
            query: (body) => ({ url: 'posts', method: 'POST', body }),
        }),
        updatePost: builder.mutation<Post, Pick<Post, 'id'> & Partial<Post>>({
            query: ({ id, ...patch }) => ({ url: `posts/${id}`, method: 'PATCH', body: patch }),
        }),
        deletePost: builder.mutation<Record<string, never>, number>({
            query: (id) => ({ url: `posts/${id}`, method: 'DELETE' }),
        }),
    })

});


export const {
    useGetPostsQuery, useGetPostQuery, useLazyGetPostQuery,
    useCreatePostMutation, useUpdatePostMutation, useDeletePostMutation,
} = postApi;