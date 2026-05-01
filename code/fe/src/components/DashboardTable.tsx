'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Trophy, User, Gamepad2 } from 'lucide-react';

interface Session {
  id: string;
  user_name: string;
  game_type: string;
  theme_id: string;
  score: number;
  duration: number;
  created_at: string;
}

// Mock data for demonstration
const MOCK_SESSIONS: Session[] = [
  { id: '1', user_name: 'Bé Na', game_type: 'memory_match', theme_id: 'con-vat', score: 12, duration: 45, created_at: '2024-03-20T10:00:00Z' },
  { id: '2', user_name: 'Bé Bi', game_type: 'matching_game', theme_id: 'trai-cay', score: 8, duration: 30, created_at: '2024-03-19T15:30:00Z' },
  { id: '3', user_name: 'Bé Na', game_type: 'memory_match', theme_id: 'gia-dinh', score: 10, duration: 55, created_at: '2024-03-18T09:15:00Z' },
];

export default function DashboardTable() {
  return (
    <div className="w-full space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-4xl font-black">Nhật ký học tập</h2>
          <p className="text-xl opacity-70">Theo dõi tiến trình vui học của các bé</p>
        </div>
        
        <div className="flex gap-4">
          <div className="px-6 py-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20">
            <span className="text-sm font-bold uppercase opacity-60 block">Tổng số lượt chơi</span>
            <span className="text-2xl font-black">24</span>
          </div>
        </div>
      </div>

      <div className="overflow-hidden bg-white/10 backdrop-blur-xl rounded-[2.5rem] border border-white/20 shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 border-b border-white/10">
                <th className="px-8 py-6 font-black text-lg flex items-center gap-2"><User className="w-5 h-5 text-yellow-300" /> Tên bé</th>
                <th className="px-8 py-6 font-black text-lg"><Gamepad2 className="w-5 h-5 inline mr-2 text-blue-300" /> Trò chơi</th>
                <th className="px-8 py-6 font-black text-lg"><Trophy className="w-5 h-5 inline mr-2 text-orange-300" /> Điểm số</th>
                <th className="px-8 py-6 font-black text-lg"><Clock className="w-5 h-5 inline mr-2 text-pink-300" /> Thời gian</th>
                <th className="px-8 py-6 font-black text-lg"><Calendar className="w-5 h-5 inline mr-2 text-green-300" /> Ngày chơi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {MOCK_SESSIONS.map((session, index) => (
                <motion.tr
                  key={session.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="hover:bg-white/5 transition-colors group"
                >
                  <td className="px-8 py-6 font-bold text-xl">{session.user_name}</td>
                  <td className="px-8 py-6">
                    <span className="px-4 py-2 bg-white/10 rounded-xl font-bold text-sm uppercase tracking-wider">
                      {session.game_type.replace('_', ' ')}
                    </span>
                    <span className="ml-2 opacity-60">• {session.theme_id}</span>
                  </td>
                  <td className="px-8 py-6 font-black text-2xl text-yellow-300">{session.score}</td>
                  <td className="px-8 py-6 font-bold text-xl">{session.duration}s</td>
                  <td className="px-8 py-6 opacity-70">
                    {new Date(session.created_at).toLocaleDateString('vi-VN')}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
