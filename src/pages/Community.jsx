import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import Card from "../components/Card";
import { ThumbsUp, MessageSquare, Bookmark, ChevronRight, Image, Tag, Plus, MoreHorizontal, Send } from "lucide-react";
import { posts as initialPosts, trendingTopics } from "../data/posts";

function Avatar({ initials, color, size = "md" }) {
  const sizes = { sm: "w-8 h-8 text-xs", md: "w-10 h-10 text-sm", lg: "w-12 h-12 text-base" };
  return (
    <div
      className={`rounded-full flex items-center justify-center text-white font-bold flex-shrink-0 ${sizes[size]}`}
      style={{ backgroundColor: color }}
    >
      {initials}
    </div>
  );
}

export default function Community() {
  const [posts, setPosts] = useState(initialPosts);
  const [postContent, setPostContent] = useState("");
  const [expandedPost, setExpandedPost] = useState(1);
  const [replyText, setReplyText] = useState("");
  const [savedPosts, setSavedPosts] = useState([]);
  const [likedPosts, setLikedPosts] = useState([]);

  const handleLike = (id) => {
    setLikedPosts((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
    setPosts((prev) =>
      prev.map((p) => p.id === id ? { ...p, likes: likedPosts.includes(id) ? p.likes - 1 : p.likes + 1 } : p)
    );
  };

  const handleSave = (id) => {
    setSavedPosts((prev) => prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]);
  };

  const handlePost = () => {
    if (!postContent.trim()) return;
    setPosts([
      {
        id: Date.now(),
        author: "Alex Chen",
        avatar: "AC",
        avatarColor: "#2563EB",
        timeAgo: "Just now",
        subject: "General",
        title: postContent.slice(0, 60) + (postContent.length > 60 ? "..." : ""),
        content: postContent,
        tags: [],
        likes: 0,
        comments: [],
        commentCount: 0,
        saved: false,
      },
      ...posts,
    ]);
    setPostContent("");
  };

  return (
    <MainLayout searchPlaceholder="Search community...">
      <div className="flex gap-6 max-w-5xl">
        {/* Feed */}
        <div className="flex-1 space-y-5">
          {/* Header */}
          <div className="mb-2">
            <h1 className="text-4xl font-extrabold text-gray-900">Community</h1>
            <p className="text-gray-500 mt-1">Connect, share, and grow with fellow scholars.</p>
          </div>

          {/* Post Composer */}
          <Card className="p-4">
            <div className="flex gap-3 items-start">
              <Avatar initials="AC" color="#2563EB" />
              <div className="flex-1">
                <textarea
                  value={postContent}
                  onChange={(e) => setPostContent(e.target.value)}
                  placeholder="Ask a doubt or share something..."
                  rows={2}
                  className="w-full resize-none bg-gray-50 rounded-xl p-3 text-sm text-gray-700 outline-none focus:ring-2 focus:ring-primary/20 transition"
                />
                <div className="flex items-center justify-between mt-2">
                  <div className="flex gap-2">
                    <button className="flex items-center gap-1.5 text-xs text-gray-500 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition font-medium">
                      <Tag size={13} /> Add Topic
                    </button>
                    <button className="flex items-center gap-1.5 text-xs text-gray-500 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition font-medium">
                      <Image size={13} /> Media
                    </button>
                  </div>
                  <button
                    onClick={handlePost}
                    className="px-5 py-1.5 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition"
                  >
                    Post
                  </button>
                </div>
              </div>
            </div>
          </Card>

          {/* Posts */}
          {posts.map((post) => (
            <Card key={post.id} className="p-5">
              {/* Post Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Avatar initials={post.avatar} color={post.avatarColor} />
                  <div>
                    <p className="font-bold text-gray-800 text-sm">{post.author}</p>
                    <p className="text-xs text-gray-400">{post.timeAgo} • {post.subject}</p>
                  </div>
                </div>
                <button className="text-gray-300 hover:text-gray-500">
                  <MoreHorizontal size={18} />
                </button>
              </div>

              {/* Content */}
              <h3 className="font-bold text-gray-900 text-base mb-2">{post.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-3">{post.content}</p>

              {/* Tags */}
              {post.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {post.tags.map((tag) => (
                    <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2.5 py-0.5 rounded-full font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center justify-between border-t border-gray-50 pt-3">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => handleLike(post.id)}
                    className={`flex items-center gap-1.5 text-sm font-medium transition ${
                      likedPosts.includes(post.id) ? "text-primary" : "text-gray-500 hover:text-primary"
                    }`}
                  >
                    <ThumbsUp size={15} />
                    {post.likes}
                  </button>
                  <button
                    onClick={() => setExpandedPost(expandedPost === post.id ? null : post.id)}
                    className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-primary transition"
                  >
                    <MessageSquare size={15} />
                    {post.commentCount} Comments
                  </button>
                </div>
                <button
                  onClick={() => handleSave(post.id)}
                  className={`flex items-center gap-1 text-sm font-medium transition ${
                    savedPosts.includes(post.id) ? "text-primary" : "text-gray-500 hover:text-primary"
                  }`}
                >
                  <Bookmark size={15} className={savedPosts.includes(post.id) ? "fill-primary" : ""} />
                  Save
                </button>
              </div>

              {/* Comments */}
              {expandedPost === post.id && (
                <div className="mt-4 space-y-3">
                  {post.comments.map((c) => (
                    <div key={c.id} className="flex gap-3">
                      <Avatar initials={c.avatar} color={c.avatarColor} size="sm" />
                      <div className="flex-1 bg-gray-50 rounded-xl p-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-gray-800">{c.author}</span>
                          <span className="text-xs text-gray-400">{c.timeAgo}</span>
                        </div>
                        <p className="text-sm text-gray-600">{c.content}</p>
                      </div>
                    </div>
                  ))}
                  {/* Reply input */}
                  <div className="flex gap-3 items-center">
                    <Avatar initials="AC" color="#2563EB" size="sm" />
                    <div className="flex-1 flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2">
                      <input
                        type="text"
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Write a reply..."
                        className="flex-1 bg-transparent text-sm text-gray-700 outline-none"
                      />
                      <button className="text-primary hover:text-blue-700 transition">
                        <Send size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Sidebar */}
        <div className="w-56 flex-shrink-0">
          <Card className="p-4">
            <h3 className="font-bold text-gray-800 text-sm flex items-center gap-2 mb-4">
              ↗ Trending Topics
            </h3>
            <div className="space-y-3">
              {trendingTopics.map((t) => (
                <button key={t.tag} className="w-full flex items-center justify-between hover:bg-gray-50 p-1.5 rounded-lg transition text-left">
                  <div>
                    <p className="text-sm font-semibold text-gray-800">{t.tag}</p>
                    <p className="text-xs text-gray-400">{t.posts}</p>
                  </div>
                  <ChevronRight size={14} className="text-gray-300" />
                </button>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* New Post FAB */}
      <button className="fixed bottom-8 left-72 flex items-center gap-2 px-5 py-3 bg-primary text-white font-bold text-sm rounded-xl shadow-lg hover:bg-blue-700 transition">
        <Plus size={16} /> New Post
      </button>
    </MainLayout>
  );
}
