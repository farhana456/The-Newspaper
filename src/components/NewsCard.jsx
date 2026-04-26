import { FaBookmark, FaShareAlt, FaEye, FaStar } from "react-icons/fa";

function NewsCard({ news }) {
  const {
    title,
    thumbnail_url,
    details,
    tags,
    rating,
    total_view,
    author,
  } = news;

  const formattedDate = new Date(author.published_date).toLocaleDateString(
    "en-US",
    { year: "numeric", month: "long", day: "numeric" }
  );

  return (
    <div className="card bg-base-100 shadow-sm border border-base-200 rounded-xl overflow-hidden w-full">
      {/* Author header */}
      <div className="flex items-center justify-between px-4 pt-4 pb-2">
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="w-10 rounded-full ring ring-base-200">
              <img src={author.img} alt={author.name} />
            </div>
          </div>
          <div>
            <p className="text-sm font-medium">{author.name}</p>
            <p className="text-xs text-base-content/50">{formattedDate}</p>
          </div>
        </div>
        <div className="flex gap-3 text-base-content/40">
          <FaBookmark className="cursor-pointer hover:text-primary" />
          <FaShareAlt className="cursor-pointer hover:text-primary" />
        </div>
      </div>

      {/* Title */}
      <div className="px-4 pb-3">
        <h2 className="font-semibold text-base leading-snug">{title}</h2>
      </div>

      {/* Thumbnail */}
      <figure className="px-4 pb-3">
        <img
          src={thumbnail_url}
          alt={title}
          className="rounded-lg w-full h-44 object-cover"
        />
      </figure>

      {/* Tags + Details */}
      <div className="px-4 pb-3">
        <p className="text-xs text-base-content/50 mb-1">
          {formattedDate} | Tags: {tags.join(", ")}
        </p>
        <p className="text-sm text-base-content/70 line-clamp-3">{details}</p>
        <button className="text-sm font-semibold text-orange-500 mt-1 hover:underline">
          Read More
        </button>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-base-200">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <FaStar
              key={i}
              className={
                i < Math.round(rating.number) ? "text-amber-400" : "text-base-200"
              }
              size={13}
            />
          ))}
          <span className="text-sm font-medium ml-1">{rating.number}.0</span>
        </div>
        <div className="flex items-center gap-1 text-base-content/40 text-sm">
          <FaEye size={14} />
          <span>{total_view.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}

export default NewsCard;