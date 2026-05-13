"use client";

import Picture from "@src/components/picture/Picture";
import React from "react";
import { speaker } from "@public/images";

/* ─────────────────────────────────────────────────────────────────────────────
   Types
───────────────────────────────────────────────────────────────────────────── */
interface SpecRow {
  parameter: string;
  specification: string;
  certifications: string[];
}

/* ─────────────────────────────────────────────────────────────────────────────
   Data — swap out with props or a fetch if needed
───────────────────────────────────────────────────────────────────────────── */
const specs: SpecRow[] = [
  {
    parameter: "Material Base",
    specification: "6061-T6 Aluminum",
    certifications: ["ISO 9001"],
  },
  {
    parameter: "Surface Finish",
    specification: "Hard Anodized Type III",
    certifications: ["MIL-A-8625"],
  },
  {
    parameter: "Tolerance",
    specification: "± 0.005mm",
    certifications: ["NIST Traceable"],
  },
  {
    parameter: "Leather Grade",
    specification: "Full Grain / Chrome-free",
    certifications: ["LWG Gold"],
  },
];

/* ─────────────────────────────────────────────────────────────────────────────
   Component
───────────────────────────────────────────────────────────────────────────── */
export default function MachineMaintenance() {
  return (
    <>
      <section
        className="w-full py-16 md:py-24 font-inter "
        style={{ background: "#F3F3F4" }}
      >
        <div className=" mx-auto px-6 md:px-10 lg:px-24">
          {/* ── Header ── */}
          <div className="mb-10 md:mb-14 max-w-7xl">
            <p
              className="text-[10px] font-bold font-inter  tracking-[0.25em] uppercase mb-3"
              style={{ color: "#006D35" }}
            >
              Manufacturing Standards
            </p>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
              style={{
                color: "#1A1C1C",
                fontFamily: "'Syne', sans-serif",
              }}
            >
              Technical Specifications
            </h2>
          </div>

          {/* ── Table ── */}
          <div className="w-full overflow-x-auto">
            <table className="w-full border-collapse">
              {/* Column headers */}
              <thead>
                <tr
                  className="text-left"
                  style={{ borderBottom: "1px solid #d0cdc8" }}
                >
                  <th
                    className="pb-3 text-[10px] font-bold tracking-[0.2em] uppercase w-1/3"
                    style={{ color: "#888882" }}
                  >
                    Parameter
                  </th>
                  <th
                    className="pb-3 text-[10px] font-bold tracking-[0.2em] uppercase w-1/3"
                    style={{ color: "#888882" }}
                  >
                    Specification
                  </th>
                  <th
                    className="pb-3 text-[10px] font-bold tracking-[0.2em] uppercase w-1/3"
                    style={{ color: "#888882" }}
                  >
                    Certification
                  </th>
                </tr>
              </thead>

              {/* Rows */}
              <tbody
                className="rounded-xl overflow-hidden"
                style={{ background: "#E2E8F0" }}
              >
                {specs.map((row, index) => (
                  <tr
                    key={row.parameter}
                    style={{
                      background: index % 2 === 0 ? "#E2E8F0" : "#E2E8F0",
                      borderBottom:
                        index < specs.length - 1
                          ? "1px solid rgba(255,255,255,0.6)"
                          : "none",
                    }}
                  >
                    {/* Parameter */}
                    <td
                      className="py-5 pr-6 text-xs font-bold tracking-[0.12em] uppercase"
                      style={{ color: "#1A1C1C" }}
                    >
                      {row.parameter}
                    </td>

                    {/* Specification */}
                    <td
                      className="py-5 pr-6 text-sm font-normal"
                      style={{
                        color: "#444440",
                        fontFamily: "'Syne', sans-serif",
                      }}
                    >
                      {row.specification}
                    </td>

                    {/* Certifications */}
                    <td className="py-5">
                      <div className="flex flex-col gap-1">
                        {row.certifications.map((cert) => (
                          <span
                            key={cert}
                            className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.1em] uppercase"
                            style={{ color: "#555550" }}
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full shrink-0"
                              style={{ background: "#3d7a4a" }}
                              aria-hidden="true"
                            />
                            {cert}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-[#F9F9F9CC] font-inter  py-16 sm:py-20 lg:py-28 overflow-hidden">
        <div className="mx-auto px-5 sm:px-8 lg:px-14">
          <div className=" max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
            {/* IMAGE SIDE */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-[14px] bg-[#d9d9d9] shadow-[0_25px_60px_rgba(0,0,0,0.08)]">
                <Picture
                  src={speaker}
                  alt="Minimal industrial design"
                  className="w-full h-[260px] sm:h-[360px] lg:h-[430px] object-cover"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/10" />

                {/* Play Button */}
                <button
                  className="
            absolute
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
            w-16
            h-16
            sm:w-20
            sm:h-20
            rounded-2xl
            bg-white/90
            backdrop-blur-md
            flex
              items-center
              justify-center
              shadow-xl
              hover:scale-105
              transition-all
              duration-300
              "
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path d="M9 7.5V16.5L17 12L9 7.5Z" fill="#35A36B" />
                  </svg>
                </button>
              </div>
            </div>

            {/* CONTENT SIDE */}
            <div className="max-w-[520px]">
              {/* Heading */}
              <h2
                className="
          font-syne
            text-[#1A1C1C]
            text-[2.2rem]
            sm:text-[3rem]
            lg:text-[3.7rem]
            font-[700]
            tracking-[-0.05em]
            leading-[1]
          "
              >
                Minimalism by Design
              </h2>

              {/* Paragraph */}
              <p
                className="
            mt-6
            text-[#3C4A3D]
            text-[15px]
            sm:text-[17px]
            leading-[1.95]
            font-[400]
            "
              >
                We believe that the tools you use should never compete for your
                attention. By stripping away every non-essential feature, we
                create a sanctuary for deep work.
              </p>

              {/* Feature List */}
              <div className="mt-10 space-y-5">
                {[
                  "Zero-distraction visual language",
                  "Tactile feedback calibrated for focus",
                  "Sustainable medical-grade materials",
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4">
                    {/* Check Icon */}
                    <div
                      className="
                  mt-0.5
                  w-6
                  h-6
                  rounded-full
                  border
                  border-[#006D35]
                  flex
                  items-center
                  justify-center
                  shrink-0
                "
                    >
                      <svg
                        className="w-3.5 h-3.5 text-[#006D35]"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>

                    {/* Text */}
                    <p
                      className="
                text-[#1A1C1C]
                  text-[15px]
                  sm:text-[17px]
                  font-[600]
                  leading-relaxed
                  tracking-[-0.02em]
                  "
                    >
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
