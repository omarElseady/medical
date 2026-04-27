import React from "react";
import { Search } from "lucide-react";

const SearchInput = () => {
  return (
    <div className="relative">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
      <input 
        type="text" 
        placeholder="Find Patient" 
        className="pl-10 pr-4 py-2 border border-gray-100 rounded-xl bg-gray-50 w-72 focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all text-sm"
      />
    </div>
  );
};

export default SearchInput;