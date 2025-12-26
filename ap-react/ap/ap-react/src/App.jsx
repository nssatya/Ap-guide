import { useRef, useState } from "react";
import districtsSeed from "./data/districts.js";
import { overlayPositions as overlaySeed } from "./data/overlayPositions.js";
import DetailModal from "./components/DetailModal.jsx";

export default function App() {
  const [selected, setSelected] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [districts, setDistricts] = useState(districtsSeed);
  const mapRef = useRef(null);
  const overlayFileInputRef = useRef(null);
  const districtsFileInputRef = useRef(null);

  const [overlayPositions, setOverlayPositions] = useState(overlaySeed);

  const handleMapClick = (e) => {
    if (!editMode || !selected) return;
    const container = mapRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setOverlayPositions((prev) => ({
      ...prev,
      [selected.key]: { left: `${x}%`, top: `${y}%` },
    }));
  };

  const handleSaveDistrict = (districtKey, updatedData) => {
    setDistricts((prev) => ({ ...prev, [districtKey]: updatedData }));
    // keep modal open with updated data
    if (selected && selected.key === districtKey) {
      setSelected({ key: districtKey, data: updatedData });
    }
  };

  const exportDistricts = () => {
    const blob = new Blob(
      [
        "const districts = ",
        JSON.stringify(districts, null, 2),
        ";\n\nexport default districts;\n",
      ],
      { type: "application/javascript;charset=utf-8" }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "districts.js";
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportOverlayPositions = () => {
    const objStr = JSON.stringify(overlayPositions, null, 2)
      .replace(/"(left|top)":/g, "$1:")
      .replace(/"([\w-]+)":/g, '"$1":');
    const fileText = `export const overlayPositions = ${objStr};\n`;
    const blob = new Blob([fileText], {
      type: "application/javascript;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "overlayPositions.js";
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportDistrictsJSON = () => {
    const blob = new Blob([JSON.stringify(districts, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "districts.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportOverlaysJSON = () => {
    const blob = new Blob([JSON.stringify(overlayPositions, null, 2)], {
      type: "application/json;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "overlayPositions.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJSON = async (file, apply) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      apply(parsed);
    } catch (e) {
      alert("Invalid JSON file");
    }
  };

  const triggerImportOverlays = () => overlayFileInputRef.current?.click();
  const triggerImportDistricts = () => districtsFileInputRef.current?.click();

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>AP Districts</h2>
        <div className="editor-toolbar">
          <label className="toggle">
            <input
              type="checkbox"
              checked={editMode}
              onChange={(e) => setEditMode(e.target.checked)}
            />
            <span> Edit mode</span>
          </label>
          {editMode && (
            <div className="exports">
              <div className="row">
                <button onClick={exportDistricts}>Export Districts (JS)</button>
                <button onClick={exportOverlayPositions}>
                  Export Overlays (JS)
                </button>
              </div>
              <div className="row">
                <button onClick={exportDistrictsJSON}>
                  Export Districts (JSON)
                </button>
                <button onClick={exportOverlaysJSON}>
                  Export Overlays (JSON)
                </button>
              </div>
              <div className="row">
                <button onClick={triggerImportDistricts}>
                  Import Districts (JSON)
                </button>
                <button onClick={triggerImportOverlays}>
                  Import Overlays (JSON)
                </button>
              </div>
              <input
                ref={districtsFileInputRef}
                type="file"
                accept="application/json"
                style={{ display: "none" }}
                onChange={(e) =>
                  handleImportJSON(e.target.files?.[0], (obj) =>
                    setDistricts(obj)
                  )
                }
              />
              <input
                ref={overlayFileInputRef}
                type="file"
                accept="application/json"
                style={{ display: "none" }}
                onChange={(e) =>
                  handleImportJSON(e.target.files?.[0], (obj) =>
                    setOverlayPositions(obj)
                  )
                }
              />
            </div>
          )}
        </div>
        <ul className="district-list">
          {Object.entries(districts).map(([key, data]) => (
            <li key={key}>
              <button onClick={() => setSelected({ key, data })}>
                {data.name}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      <main
        className="map-container"
        ref={mapRef}
        onClick={handleMapClick}
        title={
          editMode ? "Click to set overlay position for selected" : undefined
        }
      >
        <img src="/ap-map.png" alt="Andhra Pradesh Map" className="map-image" />
        {Object.entries(districts).map(([key, data]) => (
          <div
            key={key}
            className="district-overlay"
            style={overlayPositions[key]}
            onClick={() => setSelected({ key, data })}
            title={data.name}
          >
            <span className="district-label">{data.name}</span>
          </div>
        ))}
      </main>

      {selected && (
        <DetailModal
          districtKey={selected.key}
          data={selected.data}
          editMode={editMode}
          onSave={handleSaveDistrict}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
