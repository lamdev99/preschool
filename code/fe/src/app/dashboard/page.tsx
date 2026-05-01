'use client';

import React, { useEffect, useState } from 'react';
import DashboardTable from '@/components/DashboardTable';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  return (
    <div className="w-full min-h-screen py-12 px-4">
      <div className="max-w-6xl mx-auto space-y-8">
        <Link href="/">
          <motion.button
            whileHover={{ x: -5 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 hover:bg-white/20 transition-colors font-bold"
          >
            <ArrowLeft className="w-5 h-5" /> Quay lại trang chủ
          </motion.button>
        </Link>

        <DashboardTable />
      </div>
    </div>
  );
}
