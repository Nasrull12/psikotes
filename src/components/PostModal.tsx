'use client';

import { Post } from '@/services/postService';
import { Dialog } from '@headlessui/react';

interface PostModalProps {
  post: Post | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function PostModal({ post, isOpen, onClose }: PostModalProps) {
  if (!post) return null;

  return (
    <Dialog open={isOpen} onClose={onClose} className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/50" aria-hidden="true" />
      <div className="bg-[#EBF4F6] p-6 rounded-lg z-10 w-11/12 max-w-xl shadow-lg">
        <Dialog.Title className="text-xl font-bold text-[#09637E] mb-4">{post.title}</Dialog.Title>
        <Dialog.Description className="text-[#088395] whitespace-pre-wrap">
          {post.body}
        </Dialog.Description>
        <div className="mt-6 flex justify-end">
          <button
            className="px-4 py-2 bg-[#7AB2B2] text-[#222831] rounded hover:bg-[#088395] transition-colors"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </Dialog>
  );
}
