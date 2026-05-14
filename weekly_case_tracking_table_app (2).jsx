import React, { useState } from "react";

export default function WeeklyCaseTrackingTable() {
  const initialRow = {
    week: "",
    caseType: "Persons Crime",
    caseNumber: "",
    deviceType: "",
    agency: "",
    hmicac: "Yes",
  };

  const [rows, setRows] = useState([{ ...initialRow }]);

  const updateRow = (index, field, value) => {
    setRows((currentRows) => {
      const updated = [...currentRows];
      updated[index] = {
        ...updated[index],
        [field]: value,
      };
      return updated;
    });
  };

  const addRow = () => {
    setRows((currentRows) => [...currentRows, { ...initialRow }]);
  };

  const removeRow = (index) => {
    setRows((currentRows) => {
      const updated = currentRows.filter((_, i) => i !== index);
      return updated.length > 0 ? updated : [{ ...initialRow }];
    });
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-lg p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Weekly Case Tracking Table
            </h1>
            <p className="text-slate-600 mt-1">
              Add or remove rows as needed for weekly tracking.
            </p>
          </div>

          <button
            type="button"
            onClick={addRow}
            className="bg-black text-white px-5 py-3 rounded-2xl text-sm font-medium hover:opacity-90 transition"
          >
            + Add Row
          </button>
        </div>

        <div className="overflow-x-auto rounded-2xl border border-slate-200">
          <table className="w-full border-collapse min-w-[1000px]">
            <thead>
              <tr className="bg-slate-200 text-left">
                <th className="p-4 font-semibold">Week</th>
                <th className="p-4 font-semibold">Case Type</th>
                <th className="p-4 font-semibold">Case Number</th>
                <th className="p-4 font-semibold">Device Type</th>
                <th className="p-4 font-semibold">Agency</th>
                <th className="p-4 font-semibold">HMICAC</th>
                <th className="p-4 font-semibold text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {rows.map((row, index) => (
                <tr key={index} className="border-t border-slate-200 bg-white">
                  <td className="p-3">
                    <input
                      type="text"
                      value={row.week}
                      onChange={(e) =>
                        updateRow(index, "week", e.target.value)
                      }
                      placeholder="Example: Week 1"
                      className="w-full border rounded-xl p-3"
                    />
                  </td>

                  <td className="p-3">
                    <select
                      value={row.caseType}
                      onChange={(e) =>
                        updateRow(index, "caseType", e.target.value)
                      }
                      className="w-full border rounded-xl p-3 bg-white"
                    >
                      <option value="Persons Crime">Persons Crime</option>
                      <option value="Property Crime">Property Crime</option>
                    </select>
                  </td>

                  <td className="p-3">
                    <input
                      type="text"
                      value={row.caseNumber}
                      onChange={(e) =>
                        updateRow(index, "caseNumber", e.target.value)
                      }
                      placeholder="Enter case number"
                      className="w-full border rounded-xl p-3"
                    />
                  </td>

                  <td className="p-3">
                    <input
                      type="text"
                      value={row.deviceType}
                      onChange={(e) =>
                        updateRow(index, "deviceType", e.target.value)
                      }
                      placeholder="Enter device type"
                      className="w-full border rounded-xl p-3"
                    />
                  </td>

                  <td className="p-3">
                    <input
                      type="text"
                      value={row.agency}
                      onChange={(e) =>
                        updateRow(index, "agency", e.target.value)
                      }
                      placeholder="Enter agency"
                      className="w-full border rounded-xl p-3"
                    />
                  </td>

                  <td className="p-3">
                    <select
                      value={row.hmicac}
                      onChange={(e) =>
                        updateRow(index, "hmicac", e.target.value)
                      }
                      className="w-full border rounded-xl p-3 bg-white"
                    >
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </td>

                  <td className="p-3 text-center">
                    <button
                      type="button"
                      onClick={() => removeRow(index)}
                      className="border border-red-300 text-red-600 px-4 py-2 rounded-xl hover:bg-red-50 transition"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 text-sm text-slate-500">
          This table supports unlimited weekly entries and customizable case details.
        </div>
      </div>
    </div>
  );
}
