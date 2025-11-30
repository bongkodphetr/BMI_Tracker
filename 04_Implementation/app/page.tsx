"use client";

import React, { useState, useEffect } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Trash2, Activity, Calendar, Ruler, Weight, Info } from "lucide-react";
import { SparklesText } from "@/components/ui/sparkles-text";

// --- Types ---
interface BmiRecord {
  id: string;
  date: string;
  weight: number;
  height: number;
  bmi: number;
  category: string;
}

// --- Constants & Helpers ---
const BMI_CATEGORIES = {
  UNDERWEIGHT: "ผอม (Underweight)",
  NORMAL: "ปกติ (Normal)",
  OVERWEIGHT: "น้ำหนักเกิน (Overweight)",
  OBESE: "อ้วน (Obese)",
};

const getBmiCategory = (bmi: number): string => {
  if (bmi < 18.5) return BMI_CATEGORIES.UNDERWEIGHT;
  if (bmi < 23) return BMI_CATEGORIES.NORMAL; // 18.5 - 22.9
  if (bmi < 25) return BMI_CATEGORIES.OVERWEIGHT; // 23 - 24.9
  return BMI_CATEGORIES.OBESE; // >= 25
};

const getCategoryColor = (category: string): string => {
  switch (category) {
    case BMI_CATEGORIES.UNDERWEIGHT:
      return "text-blue-500 border-blue-500 bg-blue-50";
    case BMI_CATEGORIES.NORMAL:
      return "text-green-500 border-green-500 bg-green-50";
    case BMI_CATEGORIES.OVERWEIGHT:
      return "text-orange-500 border-orange-500 bg-orange-50";
    case BMI_CATEGORIES.OBESE:
      return "text-red-500 border-red-500 bg-red-50";
    default:
      return "text-gray-500 border-gray-500 bg-gray-50";
  }
};

export default function BmiTracker() {
  // --- State ---
  const [weight, setWeight] = useState<string>("");
  const [height, setHeight] = useState<string>("");
  const [bmiResult, setBmiResult] = useState<number | null>(null);
  const [category, setCategory] = useState<string>("");
  const [records, setRecords] = useState<BmiRecord[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // --- Effects ---
  useEffect(() => {
    // Load from localStorage on mount
    const savedRecords = localStorage.getItem("bmi_records");
    if (savedRecords) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRecords(JSON.parse(savedRecords));
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    // Save to localStorage whenever records change
    if (isLoaded) {
      localStorage.setItem("bmi_records", JSON.stringify(records));
    }
  }, [records, isLoaded]);

  // --- Handlers ---
  const calculateBmi = (e: React.FormEvent) => {
    e.preventDefault();

    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (!w || !h || w <= 0 || h <= 0) {
      alert("กรุณากรอกข้อมูลให้ถูกต้อง (น้ำหนักและส่วนสูงต้องเป็นตัวเลขและมากกว่า 0)");
      return;
    }

    // BMI Formula: weight (kg) / (height (m))^2
    const heightInMeters = h / 100;
    const bmiValue = parseFloat((w / (heightInMeters * heightInMeters)).toFixed(1));
    const bmiCategory = getBmiCategory(bmiValue);

    setBmiResult(bmiValue);
    setCategory(bmiCategory);

    const newRecord: BmiRecord = {
      id: crypto.randomUUID(),
      date: new Date().toLocaleDateString("en-GB"), // DD/MM/YYYY format preference
      weight: w,
      height: h,
      bmi: bmiValue,
      category: bmiCategory,
    };

    // Add new record to the beginning of the list
    setRecords((prev) => [newRecord, ...prev]);
  };

  const deleteRecord = (id: string) => {
    setRecords((prev) => prev.filter((record) => record.id !== id));
  };

  // Prepare data for chart (reversed so oldest is on left)
  const chartData = [...records].reverse().map((r) => ({
    date: r.date,
    bmi: r.bmi,
  }));

  // --- Render ---
  if (!isLoaded) return null; // Prevent hydration mismatch

  return (
    <div className="p-6 md:p-12 font-sans text-slate-800">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Header */}
        <header className="text-center space-y-2 mb-10">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-600 rounded-full shadow-lg mb-4">
            <Activity className="w-8 h-8 text-white" />
          </div>
          <div className="flex justify-center">
            <SparklesText
              text="BMI Tracker"
              className="text-4xl font-extrabold tracking-tight text-slate-900"
              colors={{ first: "#4f46e5", second: "#ec4899" }}
            />
          </div>

        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Left Column: Input & Result (4 cols) */}
          <div className="lg:col-span-4 space-y-6">

            {/* Input Card */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
              <h2 className="text-xl font-bold mb-6 flex items-center text-slate-800">
                <Info className="w-5 h-5 mr-2 text-indigo-500" />
                Enter Details
              </h2>
              <form onSubmit={calculateBmi} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">
                    Weight (kg)
                  </label>
                  <div className="relative">
                    <Weight className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="number"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value)}
                      placeholder="e.g. 70"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-600 mb-2">
                    Height (cm)
                  </label>
                  <div className="relative">
                    <Ruler className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="number"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      placeholder="e.g. 175"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                      required
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5"
                >
                  Calculate BMI
                </button>
              </form>
            </div>

            {/* Result Card */}
            {bmiResult !== null && (
              <div
                className={`rounded-2xl shadow-xl p-8 border-2 transition-all duration-500 ease-in-out transform scale-100 ${getCategoryColor(
                  category
                )}`}
              >
                <h3 className="text-lg font-semibold opacity-80 uppercase tracking-wider mb-2">
                  Your Result
                </h3>
                <div className="flex items-baseline space-x-2">
                  <span className="text-5xl font-extrabold">{bmiResult}</span>
                  <span className="text-xl font-medium">BMI</span>
                </div>
                <div className="mt-4 inline-block px-4 py-1 rounded-full bg-white/50 backdrop-blur-sm font-bold text-sm border border-current">
                  {category}
                </div>
                <p className="mt-4 text-sm opacity-90">
                  {category === BMI_CATEGORIES.NORMAL
                    ? "เยี่ยมมาก! คุณอยู่ในเกณฑ์ปกติ"
                    : "หมั่นดูแลสุขภาพและออกกำลังกายอย่างสม่ำเสมอ"}
                </p>
              </div>
            )}
          </div>

          {/* Right Column: Chart & History (8 cols) */}
          <div className="lg:col-span-8 space-y-6">

            {/* Chart Card */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
              <h2 className="text-xl font-bold mb-6 flex items-center text-slate-800">
                <Activity className="w-5 h-5 mr-2 text-indigo-500" />
                BMI Trend
              </h2>
              <div className="h-[300px] w-full">
                {records.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorBmi" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.8} />
                          <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis
                        dataKey="date"
                        stroke="#64748b"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickMargin={10}
                      />
                      <YAxis
                        stroke="#64748b"
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(value) => `${value}`}
                        domain={['auto', 'auto']}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#fff",
                          borderRadius: "12px",
                          boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                          border: "1px solid #e2e8f0",
                        }}
                        itemStyle={{ color: "#4f46e5" }}
                      />
                      <Area
                        type="natural"
                        dataKey="bmi"
                        stroke="#4f46e5"
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorBmi)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-slate-400">
                    No data available yet. Start by calculating your BMI.
                  </div>
                )}
              </div>
            </div>

            {/* History Table Card */}
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
              <h2 className="text-xl font-bold mb-6 flex items-center text-slate-800">
                <Calendar className="w-5 h-5 mr-2 text-indigo-500" />
                History
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-slate-500 border-b border-slate-100">
                      <th className="pb-4 font-medium pl-2">Date</th>
                      <th className="pb-4 font-medium">Weight (kg)</th>
                      <th className="pb-4 font-medium">Height (cm)</th>
                      <th className="pb-4 font-medium">BMI</th>
                      <th className="pb-4 font-medium">Result</th>
                      <th className="pb-4 font-medium text-right pr-2">Action</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700">
                    {records.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-slate-400">
                          No records found.
                        </td>
                      </tr>
                    ) : (
                      records.map((record) => (
                        <tr
                          key={record.id}
                          className="border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors"
                        >
                          <td className="py-4 pl-2">{record.date}</td>
                          <td className="py-4">{record.weight}</td>
                          <td className="py-4">{record.height}</td>
                          <td className="py-4 font-semibold">{record.bmi}</td>
                          <td className="py-4">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-medium ${record.category === BMI_CATEGORIES.NORMAL
                                ? "bg-green-100 text-green-700"
                                : record.category === BMI_CATEGORIES.UNDERWEIGHT
                                  ? "bg-blue-100 text-blue-700"
                                  : record.category === BMI_CATEGORIES.OVERWEIGHT
                                    ? "bg-orange-100 text-orange-700"
                                    : "bg-red-100 text-red-700"
                                }`}
                            >
                              {record.category}
                            </span>
                          </td>
                          <td className="py-4 text-right pr-2">
                            <button
                              onClick={() => deleteRecord(record.id)}
                              className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                              title="Delete Record"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
