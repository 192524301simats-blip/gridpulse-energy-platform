import React from "react";

function timeAgo(dateStr) {
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export default function AlertFeed({ alerts, onAcknowledge }) {
  return (
    <div className="panel">
      <div className="panel-title">Live Alerts</div>
      {alerts.length === 0 && <div style={{ color: "#58637a", fontSize: 13 }}>No active alerts. All systems nominal.</div>}
      {alerts.map((a) => (
        <div className="alert-item" key={a._id}>
          <span className={`alert-dot ${a.severity}`} />
          <div style={{ flex: 1 }}>
            <div className="alert-message">{a.message}</div>
            <div className="alert-meta">
              {a.asset?.name} · {timeAgo(a.createdAt)}
            </div>
          </div>
          {!a.acknowledged && (
            <button className="alert-ack-btn" onClick={() => onAcknowledge(a._id)}>
              Acknowledge
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
