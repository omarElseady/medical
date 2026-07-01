import React from "react";
import { Search } from "lucide-react";

// 🔥 1. استقبلنا الـ onSearch
const SearchInput = ({ onSearch }) => {
  return (
    <div className="flex items-center bg-[#f4f7fa] px-4 py-2 rounded-xl w-96 border border-gray-100 focus-within:border-[#1e73be] transition-all">
      <Search size={18} className="text-gray-400 mr-2" />
      <input 
        type="text" 
        placeholder="Find Patient..." 
        className="bg-transparent border-none outline-none text-sm w-full font-medium text-gray-700 placeholder-gray-400"
        // 🔥 2. بنبعث القيمة المكتوبة لفوق (للـ Navbar ومنه للـ Dashboard)
        onChange={(e) => {
          if (onSearch) {
            onSearch(e.target.value);
          }
        }}
      />
    </div>
  );
};

export default SearchInput;