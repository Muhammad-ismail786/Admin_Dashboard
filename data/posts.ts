import { Post } from "@/types/posts";

const posts: Post[] = [
  {
    id: "1",
    title: "The Rise of Artificial Intelligence",
    body: "AI has revolutionized many industries, from healthcare to finance, bringing automation and insights at scale.",
    author: "John Dev",
    date: "2024-10-12",
    comments: [
      { id: "1", text: "Great introduction to AI!", username: "alex" },
      { id: "2", text: "Looking forward to more posts like this.", username: "sarah" },
    ],
  },
  {
    id: "2",
    title: "Exploring Machine Learning in Everyday Life",
    body: "Machine learning powers recommendations, voice assistants, and self-driving cars. Here’s how it impacts you daily.",
    author: "Emily Carter",
    date: "2024-10-15",
    comments: [
      { id: "1", text: "Very informative!", username: "mike" },
      { id: "2", text: "Can you cover deep learning next?", username: "laura" },
    ],
  },
  {
    id: "3",
    title: "Understanding Data Science",
    body: "Data science combines statistics, computer science, and domain knowledge to extract valuable insights from data.",
    author: "David Kim",
    date: "2024-10-18",
    comments: [
      { id: "1", text: "Loved the explanation.", username: "emma" },
      { id: "2", text: "This really helped me understand data science.", username: "chris" },
    ],
  },
  {
    id: "4",
    title: "Top 5 Programming Languages for 2025",
    body: "From Python to Rust, explore the most popular and in-demand programming languages for developers in 2025.",
    author: "Sophia Lee",
    date: "2024-10-20",
    comments: [
      { id: "1", text: "Go is definitely rising fast!", username: "nathan" },
      { id: "2", text: "Great insights!", username: "isabel" },
    ],
  },
];

export default posts;
