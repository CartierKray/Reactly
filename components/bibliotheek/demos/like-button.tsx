import { LikeButton } from "@/components/bibliotheek/like-button";

export default function LikeButtonDemo() {
  return (
    <div className="flex size-full flex-wrap items-center justify-center gap-6 p-8">
      <LikeButton count={128} />
      <LikeButton count={2047} defaultLiked />
    </div>
  );
}
