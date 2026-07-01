import React from "react";

const GenericTable = ({ columns, data = [], renderRow }) => {
  return (
    <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-50 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-gray-500 text-[12px]  uppercase tracking-[0.2em] font-black bg-gray-50/50 border-b border-gray-50">
              {columns.map((col, index) => (
                <th key={index} className="py-5 px-6 text-center font-bold ">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 text-center">
            {data.length > 0 ? (
              data.map((item, index) => renderRow(item, index))
            ) : (
              <tr>
                <td colSpan={columns.length} className="py-20 text-center text-gray-300 font-medium italic">
                  No records found in the system...
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GenericTable;