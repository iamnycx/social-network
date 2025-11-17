import PostCard from "./post-card";

const data = [
  {
    title: "Bruce Wayne",
    caption:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vero eaque reiciendis quos tempora quibusdam. Tempora quos facere qui earum? Corporis officia molestias eaque reiciendis vitae quos asperiores voluptatibus doloribus, voluptates nesciunt, quis saepe fuga placeat necessitatibus natus. Facere, ut quis. Ab voluptatum tempora modi quis assumenda laborum nisi cumque ad quibusdam vitae vero perspiciatis ducimus numquam, illum nemo nulla minus dignissimos iusto earum ipsa aliquam eius fugiat ea voluptatem! Iste excepturi temporibus placeat.",
    upload: "Feb 2022",
  },
  {
    title: "Bruce Wayne",
    caption:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vero eaque reiciendis quos tempora quibusdam. Tempora quos facere qui earum? Corporis officia molestias eaque reiciendis vitae quos asperiores voluptatibus doloribus, voluptates nesciunt, quis saepe fuga placeat necessitatibus natus. Facere, ut quis. Ab voluptatum tempora modi quis assumenda laborum nisi cumque ad quibusdam vitae vero perspiciatis ducimus numquam, illum nemo nulla minus dignissimos iusto earum ipsa aliquam eius fugiat ea voluptatem! Iste excepturi temporibus placeat.",
    upload: "Feb 2022",
  },
  {
    title: "Bruce Wayne",
    caption:
      "Lorem ipsum dolor sit amet consectetur, adipisicing elit. Vero eaque reiciendis quos tempora quibusdam. Tempora quos facere qui earum? Corporis officia molestias eaque reiciendis vitae quos asperiores voluptatibus doloribus, voluptates nesciunt, quis saepe fuga placeat necessitatibus natus. Facere, ut quis. Ab voluptatum tempora modi quis assumenda laborum nisi cumque ad quibusdam vitae vero perspiciatis ducimus numquam, illum nemo nulla minus dignissimos iusto earum ipsa aliquam eius fugiat ea voluptatem! Iste excepturi temporibus placeat.",
    upload: "Feb 2022",
  },
];

export default function Feed() {
  return (
    <div className="py-16">
      <div className="grid grid-cols-1 gap-8">
        {data.map((d, idx) => (
          <PostCard data={d} key={idx} />
        ))}
      </div>
    </div>
  );
}
