// import { useState } from "react";
// import { Eye, EyeOff } from "lucide-react";

// function Input({
//   label,
//   type = "text",
//   name,
//   value,
//   onChange,
//   placeholder,
//   error,
// }) {
//   const [showPassword, setShowPassword] = useState(false);

//   const isPassword = type === "password";

//   return (
//     <div className="w-full mb-4">
//       {label && (
//         <label className="block text-sm text-white mb-1">
//           {label}
//         </label>
//       )}

//       <div className="relative">
//         <input
//           type={isPassword && showPassword ? "text" : type}
//           name={name}
//           value={value}
//           onChange={onChange}
//           placeholder={placeholder}
//           className={`w-full px-4 py-2 rounded-lg outline-none
//           bg-white/10 text-white border transition
//           ${error ? "border-red-500" : "border-white/20"}
//           focus:border-purple-500`}
//         />

//         {/* password toggle */}
//         {isPassword && (
//           <div
//             onClick={() => setShowPassword(!showPassword)}
//             className="absolute right-3 top-2.5 cursor-pointer text-white"
//           >
//             {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
//           </div>
//         )}
//       </div>

//       {/* error */}
//       {error && (
//         <p className="text-red-400 text-xs mt-1">{error}</p>
//       )}
//     </div>
//   );
// }

// export default Input;
// import React, { forwardRef } from "react";

// const Input = forwardRef(({ label, type, placeholder, icon: Icon, onIconClick, ...rest }, ref) => {
//   return (
//     <div className="mb-4 relative">
//       {label && <label className="block mb-1 font-semibold text-gray-700">{label}</label>}
//       <div className="relative flex items-center">
//         <input
//           type={type}
//           placeholder={placeholder}
//           ref={ref}
//           {...rest}
//           className="w-full p-3 pr-10 rounded-lg bg-white text-gray-800 border border-blue-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-gray-400"
//         />
//         {Icon && (
//           <button
//             type="button"
//             onClick={onIconClick}
//             className="absolute right-3 text-gray-500 hover:text-gray-700 focus:outline-none"
//           >
//             <Icon size={20} />
//           </button>
//         )}
//       </div>
//     </div>
//   );
// });

// export default Input;
import React, { forwardRef } from "react";

const Input = forwardRef(({ label, type, placeholder, icon: Icon, onIconClick, options, ...rest }, ref) => {
  return (
    <div className="mb-4 relative">
      {label && <label className="block mb-1 font-semibold text-gray-700">{label}</label>}
      <div className="relative flex items-center">
        
        {/* 🔥 لو بعتنا options، هيعرض قائمة منسدلة (Select) بدل الـ input العادي */}
        {type === "select" ? (
          <select
            ref={ref}
            {...rest}
            className="w-full p-3 rounded-lg bg-white text-gray-800 border border-blue-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
          >
            <option value="">Select Specialty</option>
            {options.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        ) : (
          <input
            type={type}
            placeholder={placeholder}
            ref={ref}
            {...rest}
            className="w-full p-3 pr-10 rounded-lg bg-white text-gray-800 border border-blue-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-gray-400"
          />
        )}

        {Icon && (
          <button
            type="button"
            onClick={onIconClick}
            className="absolute right-3 text-gray-500 hover:text-gray-700 focus:outline-none"
          >
            <Icon size={20} />
          </button>
        )}
      </div>
    </div>
  );
});

export default Input;