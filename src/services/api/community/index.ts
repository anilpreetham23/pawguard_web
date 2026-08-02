/**
 * Community feature service.
 *
 * Feature-level API calls for the community module. Request/response shapes
 * are derived from the backend OpenAPI contract:
 *   https://pawguard-backend-mqri.onrender.com/redoc
 *
 * Blog listing/detail and hero stats are public. Volunteer applications
 * (`POST /volunteers/apply`) are auth-gated — the HTTP client attaches the
 * bearer token automatically, so callers must handle `401` (sign-in required)
 * and `409` (already applied) gracefully.
 *
 * Community events, volunteer opportunities, and partner NGOs have NO backend
 * endpoints, so they remain static editorial content sourced from
 * `@/data/community` (documented in the community implementation report).
 */

import { API_ROUTES, apiGet, apiPost } from "@/lib/api";
import type {
  BlogPostResponse,
  PublicHeroStats,
  VolunteerProfileCreate,
  VolunteerProfileResponse,
} from "@/lib/api";
import type { BlogPost } from "@/types";
import { blogPostResponseToBlogPost } from "./mapper";

export const communityService = {
  /** `GET /portal/blog` — published blog posts. */
  getBlogPosts(): Promise<BlogPost[]> {
    return apiGet<BlogPostResponse[]>(API_ROUTES.community.blog).then((list) =>
      (list ?? []).map((post, index) => blogPostResponseToBlogPost(post, index))
    );
  },

  /** `GET /portal/blog/slug/{slug}` — a single published blog post. */
  getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
    return apiGet<BlogPostResponse>(API_ROUTES.community.blogPost(slug)).then(
      (post) => (post ? blogPostResponseToBlogPost(post) : null)
    );
  },

  /** Related posts derived from the published list (same category first). */
  getRelatedBlogPosts(post: BlogPost, limit = 3): Promise<BlogPost[]> {
    return this.getBlogPosts().then((posts) => {
      const sameCategory = posts.filter(
        (item) => item.slug !== post.slug && item.category === post.category
      );
      if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
      const others = posts.filter(
        (item) => item.slug !== post.slug && item.category !== post.category
      );
      return [...sameCategory, ...others].slice(0, limit);
    });
  },

  /** `GET /portal/stats` — hero impact statistics. */
  getStats(): Promise<PublicHeroStats> {
    return apiGet<PublicHeroStats>(API_ROUTES.community.stats);
  },

  /** `POST /volunteers/apply` — submit an auth-gated volunteer application. */
  applyVolunteer(
    data: VolunteerProfileCreate
  ): Promise<VolunteerProfileResponse> {
    return apiPost<VolunteerProfileResponse>(
      API_ROUTES.community.volunteerApply,
      data
    );
  },
};

export type {
  BlogPost,
  PublicHeroStats,
  VolunteerProfileCreate,
  VolunteerProfileResponse,
};
