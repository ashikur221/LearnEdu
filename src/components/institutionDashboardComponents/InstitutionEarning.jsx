import Title from "@/common/Title";
import React, { useState } from "react";
import AreaChartWithStats from "../InstructorDasboardComponent/AreaChartWithStats ";
import DonutChartWithLegend from "../InstructorDasboardComponent/DonutChartWithLegend";

const dummyData = [
  {
    payout: "Successful Payout #10246",
    amount: "$1546",
    status: "Paid",
    date: "12/12/2024",
    for: "UI/UX",
  },
  {
    payout: "Successful Payout #10246",
    amount: "$1546",
    status: "Cancel",
    date: "12/12/2024",
    for: "UI/UX",
  },
  {
    payout: "Successful Payout #10246",
    amount: "$1546",
    status: "Paid",
    date: "12/12/2024",
    for: "UI/UX",
  },
  {
    payout: "Successful Payout #10246",
    amount: "$1546",
    status: "Cancel",
    date: "12/12/2024",
    for: "UI/UX",
  },
  {
    payout: "Successful Payout #10246",
    amount: "$1546",
    status: "Paid",
    date: "12/12/2024",
    for: "UI/UX",
  },
  {
    payout: "Successful Payout #10246",
    amount: "$1546",
    status: "Cancel",
    date: "12/12/2024",
    for: "UI/UX",
  },
];

const rowsPerPage = 5;

const InstitutionEarning = () => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(dummyData.length / rowsPerPage);
  const paginatedData = dummyData.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );
  return (
    <div className="p-5">
      <Title
        level="title32"
        className="!font-bold text-theme-primary border-b pb-2"
      >
        All Earning
      </Title>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
        <div className="bg-[#E9FFD766] p-4 rounded-lg">
          <div className="flex justify-between">
            <h2 className="md:text-[18px] text-theme-primary">
              Last Month Payout
            </h2>
            <button className="bg-theme-secondary text-white py-1 px-2 text-sm rounded-full">
              Paid
            </button>
          </div>

          <h3 className="text-[28px] lg:text-[38px] xl:text-[44px] font-semibold">
            $12458
          </h3>
        </div>
        <div className="bg-[#D2A1230F] p-4 rounded-lg">
          <h2 className="md:text-[18px] text-theme-primary">
            This month earning
          </h2>
          <h3 className="text-[28px] lg:text-[38px] xl:text-[44px] font-semibold">
            $12458
          </h3>
        </div>
        <div className="bg-[#1F2A610F] p-4 rounded-lg">
          <div className="flex justify-between">
            <h2 className="md:text-[18px] text-theme-primary">Balance</h2>
            <button className="bg-theme-secondary text-white py-1 px-2 text-sm rounded-full">
              Withdraw
            </button>
          </div>

          <h3 className="text-[28px] lg:text-[38px] xl:text-[44px] font-semibold">
            $12458
          </h3>
        </div>
      </div>
      {/* table */}
      <div className="w-full overflow-x-auto rounded-lg bg-white my-6">
        <Title level="title32" className="!font-bold text-theme-primary mb-4">
          Playouts
        </Title>
        <div className="overflow-x-auto rounded-xl border border-gray-200">
          <table className="min-w-full text-sm text-left border-collapse">
            <thead className="bg-gray-100 text-gray-700 font-medium lg:text-lg">
              <tr>
                <th className="p-4">Payouts</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Status</th>
                <th className="p-4">Date</th>
                <th className="p-4">For</th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((item, i) => (
                <tr
                  key={i}
                  className="border-t border-gray-200 hover:bg-gray-50 transition-all text-sm"
                >
                  <td className="py-4 px-4 text-[#252525]">{item.payout}</td>
                  <td className="py-4 px-4">{item.amount}</td>
                  <td className="py-4 px-4">
                    <span
                      className={`font-medium ${
                        item.status === "Paid"
                          ? "text-[#1C54C5]"
                          : "text-[#F9A826]"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="py-4 px-4">{item.date}</td>
                  <td className="py-4 px-4">{item.for}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex justify-end items-center gap-2 px-4 py-4">
          <button
            onClick={() =>
              setCurrentPage((prev) => (prev > 1 ? prev - 1 : prev))
            }
            disabled={currentPage === 1}
            className="px-2 py-1 rounded-full border border-gray-300 bg-[#F9F3E8] text-[#C78E19] disabled:opacity-40"
          >
            &lt;
          </button>

          {[...Array(totalPages)].map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentPage(idx + 1)}
              className={`w-8 h-8 rounded-full ${
                currentPage === idx + 1
                  ? "bg-[#C78E19] text-white"
                  : "bg-[#F9F3E8] text-[#C78E19]"
              }`}
            >
              {idx + 1}
            </button>
          ))}

          <button
            onClick={() =>
              setCurrentPage((prev) => (prev < totalPages ? prev + 1 : prev))
            }
            disabled={currentPage === totalPages}
            className="px-2 py-1 rounded-full border border-gray-300 bg-[#F9F3E8] text-[#C78E19] disabled:opacity-40"
          >
            &gt;
          </button>
        </div>
      </div>
      {/* area chats */}
      <AreaChartWithStats />

      {/* pie chats */}
      <DonutChartWithLegend />
    </div>
  );
};

export default InstitutionEarning;
