import React, {  useEffect, useState } from "react";
import { profileApi } from "../api/auth.api";

type User = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  role: string;
  department: string;
  status: string;
  employeeId: string;
  dateOfJoining: string;
};

const tabs = ["Personal", "Leave History", "Attendance", "Salary Details"];

const leaveHistory = [
  { type: "Annual Leave", from: "Mar 1, 2024", to: "Mar 3, 2024", days: 3, status: "Approved" },
  { type: "Sick Leave", from: "Jan 15, 2024", to: "Jan 16, 2024", days: 2, status: "Approved" },
  { type: "Casual Leave", from: "Dec 24, 2023", to: "Dec 24, 2023", days: 1, status: "Approved" },
  { type: "Annual Leave", from: "Nov 10, 2023", to: "Nov 14, 2023", days: 5, status: "Rejected" },
];

const attendance = [
  { date: "Mar 18, 2024", checkIn: "09:02 AM", checkOut: "06:15 PM", hours: "9h 13m", status: "Present" },
  { date: "Mar 17, 2024", checkIn: "08:55 AM", checkOut: "06:00 PM", hours: "9h 05m", status: "Present" },
  { date: "Mar 16, 2024", checkIn: "--", checkOut: "--", hours: "--", status: "Weekend" },
  { date: "Mar 15, 2024", checkIn: "--", checkOut: "--", hours: "--", status: "Weekend" },
  { date: "Mar 14, 2024", checkIn: "09:30 AM", checkOut: "05:45 PM", hours: "8h 15m", status: "Present" },
  { date: "Mar 13, 2024", checkIn: "--", checkOut: "--", hours: "--", status: "Leave" },
];

const salaryEarnings = [
  { label: "Basic Salary", amount: "$5,000" },
  { label: "House Rent Allowance", amount: "$1,200" },
  { label: "Transport Allowance", amount: "$400" },
  { label: "Medical Allowance", amount: "$300" },
  { label: "Performance Bonus", amount: "$600" },
];

const salaryDeductions = [
  { label: "Income Tax", amount: "$780" },
  { label: "Provident Fund", amount: "$600" },
  { label: "Health Insurance", amount: "$120" },
];

const leaveStats = [
  { num: "18", label: "Total Leaves" },
  { num: "11", label: "Used" },
  { num: "7", label: "Remaining" },
  { num: "1", label: "Pending" },
];

const attendanceStats = [
  { num: "21", label: "Working Days" },
  { num: "19", label: "Present" },
  { num: "1", label: "Absent" },
  { num: "97%", label: "Rate" },
];

function StatusChip({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Approved: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-600",
    Present: "bg-green-100 text-green-700",
    Leave: "bg-amber-100 text-amber-700",
    Weekend: "bg-gray-100 text-gray-500",
  };
  return (
    <span className={`inline-block px-3 py-0.5 rounded-full text-xs font-medium ${styles[status] ?? "bg-gray-100 text-gray-500"}`}>
      {status}
    </span>
  );
}

function StatCard({ num, label }: { num: string; label: string }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-4 text-center shadow-sm">
      <div className="text-3xl font-semibold text-gray-800">{num}</div>
      <div className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-medium">{label}</div>
    </div>
  );
}

function InfoCard({ label, value, full }: { label: string; value: string; full?: boolean }) {
  return (
    <div className={`bg-white rounded-xl border border-gray-100 p-5 shadow-sm ${full ? "col-span-2" : ""}`}>
      <div className="text-xs text-gray-400 uppercase tracking-widest font-medium mb-1.5">{label}</div>
      <div className="text-sm text-gray-800">{value}</div>
    </div>
  );
}

export default function UserProfile() {
  const [activeTab, setActiveTab] = useState("Personal");
  const [userData, setUserData] = useState<User | null>(null);

  const fetchUserData = async () => {
    try{
        const res = await profileApi();
        console.log("User data fetched successfully:", res);
        setUserData(res.data);
    } catch(err){
      console.error("Failed to fetch user data:", err);
    }
  }
  useEffect(() => {
    console.log("Fetching user data...");
    fetchUserData();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Banner */}
     

      <div className="max-w-5xl mx-auto  px-6 py-16">
        {/* Avatar + Identity */}
        <div className="flex items-end gap-5 -mt-12 mb-2">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 border-4 border-gray-50 flex items-center justify-center text-white text-3xl font-semibold shadow-md flex-shrink-0">
            {userData ? `${userData.firstName[0]}${userData.lastName[0]}` : "JD"}
          </div>
          <div className="pb-2">
            <h1 className="text-2xl font-semibold text-gray-900">{userData?.firstName} {userData?.lastName}</h1>
            <p className="text-sm text-gray-500 mt-0.5">{userData?.role} · {userData?.department || "Unknown"}</p>
          </div>
          <div className="ml-auto pb-2">
            <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 text-xs font-medium px-3 py-1.5 rounded-full border border-green-100">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                {userData?.status || "unknown status"}
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200 mb-8 mt-4 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-3 text-sm font-medium whitespace-nowrap border-b-2 -mb-px transition-colors duration-150 ${
                activeTab === tab
                  ? "border-yellow-500 text-gray-900"
                  : "border-transparent text-gray-400 hover:text-gray-600"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* ── Personal ── */}
        {activeTab === "Personal" && (
          <div className="space-y-6">
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-widest font-medium mb-3">Contact Information</p>
              <div className="grid grid-cols-2 gap-3">
                <InfoCard label="Email" value={userData?.email || " "} />
                <InfoCard label="Phone" value={userData?.phone || " "} />
                <InfoCard label="Address" value={userData?.address || " "} full />
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-400 uppercase tracking-widest font-medium mb-3">Employment Details</p>
              <div className="grid grid-cols-2 gap-3">
                <InfoCard label="Department" value={userData?.department || ""} />
                <InfoCard label="Role" value={userData?.role || ""} />
                <InfoCard label="Employee ID" value={userData?.employeeId || "NA"} />
<InfoCard 
  label="Joining Date" 
  value={
    userData?.dateOfJoining 
      ? new Date(userData.dateOfJoining).toLocaleDateString()
      : ""
  } 
/>              </div>
            </div>
          </div>
        )}

        {/* ── Leave History ── */}
        {activeTab === "Leave History" && (
          <div className="space-y-6">
            <div className="grid grid-cols-4 gap-3">
              {leaveStats.map((s) => <StatCard key={s.label} {...s} />)}
            </div>
            <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    {["Type", "From", "To", "Days", "Status"].map((h) => (
                      <th key={h} className="text-left px-5 py-3 text-xs font-medium text-gray-400 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {leaveHistory.map((row, i) => (
                    <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3.5 text-gray-700">{row.type}</td>
                      <td className="px-5 py-3.5 text-gray-500">{row.from}</td>
                      <td className="px-5 py-3.5 text-gray-500">{row.to}</td>
                      <td className="px-5 py-3.5 text-gray-700">{row.days}</td>
                      <td className="px-5 py-3.5"><StatusChip status={row.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── Attendance ── */}
        {activeTab === "Attendance" && (
          <div className="space-y-6">
            <div className="grid grid-cols-4 gap-3">
              {attendanceStats.map((s) => <StatCard key={s.label} {...s} />)}
            </div>
            <div className="bg-white rounded-xl border border-gray-100 overflow-hidden shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    {["Date", "Check In", "Check Out", "Hours", "Status"].map((h) => (
                      <th key={h} className="text-left px-5 py-3 text-xs font-medium text-gray-400 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {attendance.map((row, i) => (
                    <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                      <td className="px-5 py-3.5 text-gray-700 font-medium">{row.date}</td>
                      <td className="px-5 py-3.5 text-gray-500">{row.checkIn}</td>
                      <td className="px-5 py-3.5 text-gray-500">{row.checkOut}</td>
                      <td className="px-5 py-3.5 text-gray-700">{row.hours}</td>
                      <td className="px-5 py-3.5"><StatusChip status={row.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── Salary Details ── */}
        {activeTab === "Salary Details" && (
          <div className="space-y-4">
            {/* Net Pay Card */}
            <div className="bg-gray-900 rounded-2xl p-7 relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-44 h-44 rounded-full bg-yellow-400 opacity-10" />
              <p className="text-xs text-gray-400 uppercase tracking-widest mb-2">March 2024 · Net Pay</p>
              <p className="text-5xl font-semibold text-yellow-400">$6,000</p>
              <p className="text-sm text-gray-500 mt-2">Gross $7,500 &nbsp;·&nbsp; Deductions $1,500</p>
            </div>

            {/* Earnings + Deductions */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                <p className="text-xs text-gray-400 uppercase tracking-widest font-medium mb-4">Earnings</p>
                {salaryEarnings.map((item, i) => (
                  <div key={i} className="flex justify-between items-center py-2.5 border-b border-gray-50 last:border-0">
                    <span className="text-sm text-gray-500">{item.label}</span>
                    <span className="text-sm font-medium text-gray-800">{item.amount}</span>
                  </div>
                ))}
              </div>
              <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
                <p className="text-xs text-gray-400 uppercase tracking-widest font-medium mb-4">Deductions</p>
                {salaryDeductions.map((item, i) => (
                  <div key={i} className="flex justify-between items-center py-2.5 border-b border-gray-50 last:border-0">
                    <span className="text-sm text-gray-500">{item.label}</span>
                    <span className="text-sm font-medium text-red-500">-{item.amount}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}