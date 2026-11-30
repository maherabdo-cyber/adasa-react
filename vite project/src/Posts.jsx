export default function Post({ post, onDelete, onUpdate }) {
  return (
    <div className="card bg-base-100 w-full shadow-xl border border-base-300">
      <figure className="h-52 bg-white">
        <img
          src={post.thumbnail}
          alt={post.title}
          className="h-full w-full object-contain p-4"
        />
      </figure>

      <div className="card-body">
        <h2 className="card-title">{post.title}</h2>

        <p>{post.description}</p>

        <p className="text-xl font-bold text-primary">
          ${post.price}
        </p>

        <div className="card-actions justify-end">
          <button
            className="btn btn-warning"
            onClick={() => onUpdate(post)}
          >
            Update
          </button>

          <button
            className="btn btn-error"
            onClick={() => onDelete(post.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}