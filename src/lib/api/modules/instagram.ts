import { apiRequest } from "@/lib/api/client";

export interface InstagramAuthResponse {
  authorizeUrl: string;
}

export interface InstagramPost {
  id: string;
  instagramPostId: string;
  caption: string | null;
  mediaType: string;
  timestamp: string;
  likeCount: number | null;
  commentsCount: number | null;
  permalink: string | null;
}

export interface InstagramPostsResponse {
  connection: {
    instagramUserId: string;
    instagramUsername: string;
    pageId: string | null;
    pageName: string | null;
    tokenExpiresAt: string | null;
  };
  posts: InstagramPost[];
}

export async function getInstagramAuthUrl(token: string) {
  return apiRequest<InstagramAuthResponse>("/instagram/auth", {
    method: "GET",
    token
  });
}

export async function fetchInstagramPosts(token: string, sync = false) {
  const query = sync ? "?sync=true" : "";
  return apiRequest<InstagramPostsResponse>(`/instagram/posts${query}`, {
    method: "GET",
    token
  });
}
