import { useEffect, useState } from "react";

export default function DetailModal({
  districtKey,
  data,
  editMode,
  onSave,
  onClose,
}) {
  const [draft, setDraft] = useState(data);

  useEffect(() => {
    setDraft(data);
  }, [data]);

  const updateField = (path, value) => {
    setDraft((prev) => {
      const next = { ...prev };
      let ref = next;
      for (let i = 0; i < path.length - 1; i++) {
        const k = path[i];
        ref[k] = ref[k] ? { ...ref[k] } : {};
        ref = ref[k];
      }
      ref[path[path.length - 1]] = value;
      return next;
    });
  };

  const updatePlace = (idx, key, value) => {
    setDraft((prev) => {
      const places = [...(prev.places || [])];
      places[idx] = { ...places[idx], [key]: value };
      return { ...prev, places };
    });
  };

  const addPlace = () => {
    setDraft((prev) => ({
      ...prev,
      places: [
        ...(prev.places || []),
        { name: "", description: "", address: "", image: "", searchUrl: "" },
      ],
    }));
  };

  const removePlace = (idx) => {
    setDraft((prev) => {
      const places = [...(prev.places || [])];
      places.splice(idx, 1);
      return { ...prev, places };
    });
  };

  const handleSave = () => {
    onSave?.(districtKey, draft);
  };

  const placesHTML = (editMode ? draft.places : data.places) || [];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{(editMode ? draft : data).name}</h2>
          <button className="close-btn" onClick={onClose}>
            ✕
          </button>
        </div>

        {!editMode && (
          <>
            <div className="modal-stations">
              <div className="station-card">
                <h3>🚌 Bus Stand</h3>
                <p>{data.busStand?.address}</p>
                {data.busStand?.gps && (
                  <p className="gps">
                    📍 GPS: {data.busStand.gps}
                    <a
                      href={`https://www.google.com/maps?q=${data.busStand.gps}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View on Map →
                    </a>
                  </p>
                )}
              </div>
              <div className="station-card">
                <h3>🚂 Railway Station</h3>
                <p>{data.railwayStation?.address}</p>
                {data.railwayStation?.gps && (
                  <p className="gps">
                    📍 GPS: {data.railwayStation.gps}
                    <a
                      href={`https://www.google.com/maps?q=${data.railwayStation.gps}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View on Map →
                    </a>
                  </p>
                )}
              </div>
            </div>

            <div className="places">
              <h3>Top Places</h3>
              <div className="places-list">
                {placesHTML.map((place, idx) => (
                  <a
                    key={idx}
                    className="place-card"
                    href={place.searchUrl || "#"}
                    target="_blank"
                    rel="noreferrer"
                    title="Open Google search"
                  >
                    <img
                      src={place.image}
                      alt={place.name}
                      className="place-image"
                    />
                    <div className="place-info">
                      <h4>{place.name}</h4>
                      <p className="place-desc">{place.description}</p>
                      <p className="place-address">📍 {place.address}</p>
                      <span className="place-link">🔍 Search on Google →</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
            {data.notes && (
              <div className="notes-view">
                <h3>📝 Notes</h3>
                <p>{data.notes}</p>
              </div>
            )}
          </>
        )}

        {editMode && (
          <div className="editor">
            <div className="grid-2">
              <div className="station-edit">
                <h3>🚌 Bus Stand</h3>
                <input
                  placeholder="Address"
                  value={draft.busStand?.address || ""}
                  onChange={(e) =>
                    updateField(["busStand", "address"], e.target.value)
                  }
                />
                <input
                  placeholder="GPS (lat, lng)"
                  value={draft.busStand?.gps || ""}
                  onChange={(e) =>
                    updateField(["busStand", "gps"], e.target.value)
                  }
                />
              </div>
              <div className="station-edit">
                <h3>🚂 Railway Station</h3>
                <input
                  placeholder="Address"
                  value={draft.railwayStation?.address || ""}
                  onChange={(e) =>
                    updateField(["railwayStation", "address"], e.target.value)
                  }
                />
                <input
                  placeholder="GPS (lat, lng)"
                  value={draft.railwayStation?.gps || ""}
                  onChange={(e) =>
                    updateField(["railwayStation", "gps"], e.target.value)
                  }
                />
              </div>
            </div>

            <div className="notes-edit">
              <h3>📝 Important Notes</h3>
              <textarea
                placeholder="Any important info..."
                value={draft.notes || ""}
                onChange={(e) => updateField(["notes"], e.target.value)}
                rows={3}
              />
            </div>

            <div className="places-edit">
              <div className="header-row">
                <h3>📍 Places</h3>
                <button onClick={addPlace}>+ Add place</button>
              </div>
              {(draft.places || []).map((p, idx) => (
                <div className="place-edit" key={idx}>
                  <div className="row">
                    <input
                      placeholder="Name"
                      value={p.name || ""}
                      onChange={(e) => updatePlace(idx, "name", e.target.value)}
                    />
                    <input
                      placeholder="Image URL"
                      value={p.image || ""}
                      onChange={(e) =>
                        updatePlace(idx, "image", e.target.value)
                      }
                    />
                  </div>
                  <div className="row">
                    <input
                      placeholder="Address"
                      value={p.address || ""}
                      onChange={(e) =>
                        updatePlace(idx, "address", e.target.value)
                      }
                    />
                    <input
                      placeholder="Google search URL (optional)"
                      value={p.searchUrl || ""}
                      onChange={(e) =>
                        updatePlace(idx, "searchUrl", e.target.value)
                      }
                    />
                  </div>
                  <textarea
                    placeholder="Description"
                    value={p.description || ""}
                    onChange={(e) =>
                      updatePlace(idx, "description", e.target.value)
                    }
                    rows={2}
                  />
                  <div className="actions">
                    <button onClick={() => removePlace(idx)}>Remove</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="footer-actions">
              <button onClick={handleSave}>Save</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
