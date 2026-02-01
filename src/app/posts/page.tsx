'use client';

import { useState } from 'react';
import useSWR from 'swr';
import { Post, fetchPosts } from '@/services/postService';
import DataTable from '@/components/DataTable';
import PostModal from '@/components/PostModal';
import { EyeIcon } from '@heroicons/react/24/outline';

const fetcher = () => fetchPosts();

export default function PostsPage() {
  const { data: posts, error, isLoading, mutate } = useSWR<Post[]>('/posts', fetcher, {
    refreshInterval: 10000,
    revalidateOnFocus: true,
  });

  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [isModalOpen, setModalOpen] = useState(false);

  const openModal = (post: Post) => {
    setSelectedPost(post);
    setModalOpen(true);
  };

  const closeModal = () => {
    setSelectedPost(null);
    setModalOpen(false);
  };

  const columns = [
    { name: 'Title', selector: row => row.title, sortable: true, wrap: true },
    {
      name: 'Actions',
      cell: (row: Post) => (
        <button
          onClick={() => openModal(row)}
          className="flex items-center gap-1 px-3 py-1 bg-[#09637E] text-[#EBF4F6] rounded hover:bg-[#088395] transition-colors"
        >
          <EyeIcon className="h-5 w-5" /> View
        </button>
      ),
      ignoreRowClick: true,
    },
  ];

  return (
    <div className="w-full min-h-screen px-4 sm:px-6 lg:px-12 py-8 bg-[#222831]">
      <h1 className="text-3xl font-bold mb-6 text-center text-[#EEEEEE]">Posts</h1>

      {error && (
        <div className="bg-red-100 text-red-700 p-3 mb-4 rounded text-center">
          {error.message}{' '}
          <button onClick={() => mutate()} className="underline ml-2">
            Retry
          </button>
        </div>
      )}

      <DataTable title="Posts List" columns={columns} data={posts || []} progressPending={isLoading} />

      <PostModal post={selectedPost} isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
}
