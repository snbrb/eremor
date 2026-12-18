export interface Post {
    id: number;
    title: string;
    body: string;
    userId: number;
}

export interface Posts {
    posts: Post[];
    date: Date;
}

