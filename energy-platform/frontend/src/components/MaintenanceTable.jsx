import React from "react";

export default function MaintenanceTable({ tasks, onUpdateStatus }) {
  return (
    <div className="panel">
      <div className="panel-title">Maintenance Schedule</div>
      <table>
        <thead>
          <tr>
            <th>Task</th>
            <th>Asset</th>
            <th>Priority</th>
            <th>Scheduled</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((t) => (
            <tr key={t._id}>
              <td>{t.title}</td>
              <td>{t.asset?.name}</td>
              <td style={{ textTransform: "capitalize" }}>{t.priority}</td>
              <td>{new Date(t.scheduledDate).toLocaleDateString()}</td>
              <td>
                <span className={`badge ${t.status}`}>{t.status.replace("_", " ")}</span>
              </td>
              <td>
                {t.status !== "completed" && (
                  <button
                    className="alert-ack-btn"
                    onClick={() => onUpdateStatus(t._id, t.status === "scheduled" ? "in_progress" : "completed")}
                  >
                    {t.status === "scheduled" ? "Start" : "Complete"}
                  </button>
                )}
              </td>
            </tr>
          ))}
          {tasks.length === 0 && (
            <tr>
              <td colSpan={6} style={{ color: "#58637a" }}>No maintenance tasks scheduled.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
