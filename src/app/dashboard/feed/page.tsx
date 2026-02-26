"use client";

import React, { useState } from "react";
import {
    Send,
    Image as ImageIcon,
    Link as LinkIcon,
    Hash,
    Heart,
    MessageSquare,
    Share2,
    MoreHorizontal,
    Shield,
    Brain,
    Zap,
    Globe,
    Plus,
    ArrowRight,
    Code
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const SAMPLE_POSTS = [
    {
        id: "1",
        author: { name: "CyberMage", avatar: "CM", role: "admin" },
        content: "Just finalized the new LLM security protocols. Check out the NeuralShield repo for the latest implementation details. We've managed to mitigate 99% of prompt injection attempts.",
        images: ["https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80"],
        projectLink: "github.com/sentinel/neuralshield",
        category: "Cyber",
        likes: 124,
        comments: 18,
        time: "2h ago",
        tags: ["Security", "LLM", "Research"]
    },
    {
        id: "2",
        author: { name: "NeuralNinja", avatar: "NN", role: "member" },
        content: "Working on a new generative model for synthetic network traffic. Useful for training IDS without exposing sensitive data.",
        projectLink: "github.com/neural/traffic-gen",
        category: "AI",
        likes: 89,
        comments: 12,
        time: "5h ago",
        tags: ["AI", "Dataset", "Synthetic"]
    },
    {
        id: "3",
        author: { name: "DataGhost", avatar: "DG", role: "member" },
        content: "The Sector 4 regional meetup was incredible! Great to see so many researchers collaborating on decentralised AI safety.",
        images: ["https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=80"],
        category: "General",
        likes: 210,
        comments: 45,
        time: "1d ago",
        tags: ["Community", "Meetup"]
    }
];

export default function FeedPage() {
    const [activeCategory, setActiveCategory] = useState("All");
    const [postContent, setPostContent] = useState("");
    const [posts, setPosts] = useState(SAMPLE_POSTS);

    const handlePost = (e: React.FormEvent) => {
        e.preventDefault();
        if (!postContent.trim()) return;

        const newPost = {
            id: Date.now().toString(),
            author: { name: "Cyber Sentinel", avatar: "CS", role: "admin" },
            content: postContent,
            category: activeCategory === "All" ? "General" : activeCategory,
            likes: 0,
            comments: 0,
            time: "Just now",
            tags: []
        };

        setPosts([newPost, ...posts]);
        setPostContent("");
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-20">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-4xl font-outfit font-black mb-2 flex items-center gap-3">
                        <MessageSquare className="text-cyber-light" />
                        Network <span className="neon-text">Feed</span>
                    </h1>
                    <p className="text-white/50 text-sm italic">Transmission status: Secure. Sharing intelligence with the community.</p>
                </div>

                <div className="hidden md:flex p-1 bg-white/5 rounded-2xl border border-white/10">
                    {["All", "AI", "Cyber", "Projects"].map(cat => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all relative ${activeCategory === cat ? "text-white" : "text-white/40 hover:text-white/70"}`}
                        >
                            {activeCategory === cat && (
                                <motion.div
                                    layoutId="activeFeedCat"
                                    className="absolute inset-0 bg-white/10 rounded-xl"
                                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                />
                            )}
                            <span className="relative z-10">{cat}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Composer */}
            <div className="glass-card p-6 border-white/10">
                <form onSubmit={handlePost} className="space-y-4">
                    <div className="flex gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyber-light to-neon-purple p-0.5">
                            <div className="w-full h-full rounded-[0.9rem] bg-background-dark flex items-center justify-center font-black text-cyber-light">
                                CS
                            </div>
                        </div>
                        <textarea
                            value={postContent}
                            onChange={(e) => setPostContent(e.target.value)}
                            placeholder="Initialize new intelligence broadcast..."
                            className="flex-1 bg-transparent border-none text-white placeholder:text-white/20 focus:outline-none py-2 resize-none h-24"
                        />
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-white/5">
                        <div className="flex gap-2">
                            <ComposerAction icon={<ImageIcon size={18} />} />
                            <ComposerAction icon={<LinkIcon size={18} />} />
                            <ComposerAction icon={<Code size={18} />} />
                            <ComposerAction icon={<Hash size={18} />} />
                        </div>

                        <div className="flex items-center gap-4">
                            <select className="bg-white/5 border border-white/10 rounded-lg py-1 px-3 text-[10px] font-bold uppercase text-white/40 focus:outline-none focus:border-cyber-light transition-colors">
                                <option>General</option>
                                <option>AI</option>
                                <option>Cyber</option>
                            </select>
                            <button
                                type="submit"
                                className="cyber-button px-8 py-2 flex items-center gap-2"
                            >
                                <Send size={16} />
                                <span>Broadcast</span>
                            </button>
                        </div>
                    </div>
                </form>
            </div>

            {/* Posts List */}
            <div className="space-y-8">
                <AnimatePresence>
                    {posts.map((post) => (
                        <PostCard key={post.id} post={post} />
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
}

function PostCard({ post }: { post: any }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-8 space-y-6 group border-white/5 hover:border-white/10 transition-all"
        >
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center font-black text-cyber-light relative">
                        {post.author.avatar}
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-background-dark" />
                    </div>
                    <div>
                        <div className="font-bold flex items-center gap-2">
                            {post.author.name}
                            {post.author.role === 'admin' && <Shield size={14} className="text-cyber-light" />}
                        </div>
                        <div className="text-[10px] text-white/30 font-bold uppercase tracking-widest flex items-center gap-2">
                            {post.time} •
                            <span className={`
                    ${post.category === 'AI' ? 'text-blue-500' : post.category === 'Cyber' ? 'text-neon-purple' : 'text-white/30'}
                  `}>
                                #{post.category}
                            </span>
                        </div>
                    </div>
                </div>
                <button className="p-2 text-white/20 hover:text-white transition-colors">
                    <MoreHorizontal size={20} />
                </button>
            </div>

            {/* Content */}
            <div className="space-y-4">
                <p className="text-white/80 leading-relaxed group-hover:text-white transition-colors">
                    {post.content}
                </p>

                {post.images && (
                    <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                        <img src={post.images[0]} className="w-full h-auto opacity-80 hover:opacity-100 transition-opacity" alt="Post attachment" />
                    </div>
                )}

                {post.projectLink && (
                    <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-between group/link hover:bg-white/10 transition-all cursor-pointer">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-cyber-light/10 rounded-xl text-cyber-light">
                                <Code size={20} />
                            </div>
                            <div>
                                <div className="text-xs font-bold uppercase tracking-widest text-white/30">Repository Link</div>
                                <div className="text-sm font-bold text-white group-hover/link:text-cyber-light transition-colors">{post.projectLink}</div>
                            </div>
                        </div>
                        <ArrowRight size={18} className="text-white/20 group-hover/link:text-cyber-light transition-colors" />
                    </div>
                )}
            </div>

            {/* Footer / Actions */}
            <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-8">
                    <PostAction icon={<Heart size={20} />} label={post.likes} active={post.likes > 100} activeColor="text-red-500" />
                    <PostAction icon={<MessageSquare size={20} />} label={post.comments} />
                    <PostAction icon={<Share2 size={20} />} />
                </div>

                <div className="flex gap-1">
                    {post.tags?.map((t: string) => (
                        <span key={t} className="text-[9px] px-2 py-0.5 bg-white/5 rounded border border-white/5 text-white/30 uppercase font-bold tracking-tighter">
                            #{t}
                        </span>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}

function ComposerAction({ icon }: { icon: React.ReactNode }) {
    return (
        <button className="p-2 text-white/20 hover:text-cyber-light hover:bg-white/5 rounded-xl transition-all">
            {icon}
        </button>
    );
}

function PostAction({ icon, label, active, activeColor }: { icon: React.ReactNode; label?: number | string; active?: boolean; activeColor?: string }) {
    return (
        <button className={`flex items-center gap-2 transition-all ${active ? activeColor : 'text-white/30 hover:text-white'}`}>
            {icon}
            {label !== undefined && <span className="text-sm font-bold">{label}</span>}
        </button>
    );
}
