import Link from "next/link";
import LikeButton from "./LikeButton";
import ImageCarousel from "./ImageCarousel";

type Post = {
  id: string;
  title: string;
  description: string | null;
  imageUrls: string[];
  type: string;
  createdAt: string;
  store: { id: string; name: string };
  likeCount: number;
  isLiked: boolean;
};

export default function PostCard({
  post,
  index = 0,
}: {
  post: Post;
  index?: number;
}) {
  return (
    <div
      className={`bg-white border-transparent rounded-lg overflow-hidden border hover:-translate-y-1 hover:shadow-xl transition duration-200 animate-fade-up ${post.type === "NEW_ARRIVAL" ? "hover:border-sage-light" : "hover:border-sale-light"}`}
      style={{ animationDelay: `${0.05 + index * 0.07}s` }}
    >
      <div className="relative">
        <ImageCarousel imageUrls={post.imageUrls} type={post.type} />
        {post.type === "NEW_ARRIVAL" ? (
          <span className="absolute top-2 left-2 bg-sage-pale/50 text-sage text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full shadow">
            New
          </span>
        ) : (
          <span className="absolute top-2 left-2 bg-sale-mist/50 text-sale-light text-[10px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full shadow">
            Sale
          </span>
        )}
      </div>
      <div className="p-4">
        <h2 className="font-semibold mt-1">{post.title}</h2>
        {post.description && (
          <p className="text-sm text-gray-500 mt-1 line-clamp-2">
            {post.description}
          </p>
        )}
        <hr className="border-t border-gray-100 mt-3" />
        <div className="flex items-center justify-between mt-2">
          <div>
            <Link
              href={`/stores/${post.store.id}`}
              className="text-xs text-gray-400 hover:underline block"
            >
              {post.store.name}
            </Link>
            <span className="text-xs text-gray-300">
              {new Date(post.createdAt).toLocaleDateString("en-CA")}
            </span>
          </div>
          <LikeButton
            postId={post.id}
            initialLiked={post.isLiked}
            initialCount={post.likeCount}
          />
        </div>
      </div>
    </div>
  );
}
