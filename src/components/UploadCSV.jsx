import { useState } from "react";
import {
  uploadCSVAPI,
  getTableAPI,
  getColumnStatsAPI,
  getColumnHistAPI
} from "../services/allAPI";

import DataTable from "../components/DataTable";
import StatsPanel from "../components/SidePanel";
import Histogram from "../components/Histogram";

const UploadCSV = () => {
  const [file, setFile] = useState(null);
  const [datasetId, setDatasetId] = useState("");
  const [columns, setColumns] = useState([]);
  const [rows, setRows] = useState([]);
  const [selectedCol, setSelectedCol] = useState("");
  const [stats, setStats] = useState(null);
  const [hist, setHist] = useState(null);

  const uploadCSV = async () => {
    const res = await uploadCSVAPI(file);
    setDatasetId(res.data.dataset_id);
    setColumns(res.data.columns);

    const tableRes = await getTableAPI(res.data.dataset_id);
    setRows(tableRes.data);
  };

  const loadStats = async () => {
    const res = await getColumnStatsAPI(datasetId, selectedCol);
    setStats(res.data);
  };

  const loadHistogram = async () => {
    const res = await getColumnHistAPI(datasetId, selectedCol);
    setHist(res.data);
  };

  return (
    <div className="container mt-4">
      <div className="row">
        {/* LEFT: TABLE */}
        <div className="col-md-8">
          <input
            type="file"
            className="form-control"
            accept=".csv"
            onChange={(e) => setFile(e.target.files[0])}
          />
          <button className="btn btn-primary mt-2" onClick={uploadCSV}>
            Upload CSV
          </button>

          <DataTable rows={rows} />
        </div>

        {/* RIGHT: PANEL */}
        <div className="col-md-4">
          <div className="card p-3">
            <h5>Select Column</h5>
            <select
              className="form-select"
              onChange={(e) => setSelectedCol(e.target.value)}
            >
              <option value="">-- Select --</option>
              {columns.map((c, i) => (
                <option key={i} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>

            <button className="btn btn-secondary mt-2" onClick={loadStats}>
              Compute Stats
            </button>

            <button className="btn btn-info mt-2" onClick={loadHistogram}>
              Show Histogram
            </button>
          </div>

          <StatsPanel stats={stats} />
          <Histogram data={hist} />
        </div>
      </div>
    </div>
  );
};

export default UploadCSV;
