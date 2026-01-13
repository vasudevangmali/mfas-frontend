import { useEffect, useState } from "react";
import { getLogs, deleteLog } from "../services/api";
import { toast } from "react-toastify";

function MFATable({ onVerify }) {
    const [logs, setLogs] = useState([]);

    const fetchLogs = async () => {
        const res = await getLogs();
        setLogs(res.data);
    }

    useEffect(() => {
        fetchLogs();
    }, []);

    const handleDelete = async (id) => {
        await deleteLog(id);
        toast.success("Record deleted");
        fetchLogs();
    };

    const getTimeRemaining = (expiresAt) => {
        const diff = new Date(expiresAt) - new Date();
        if (diff <= 0) return "Expired";
        const minutes = Math.floor(diff / 60000);
        const seconds = Math.floor((diff % 60000) / 1000);
        return `${minutes}m ${seconds}s`;
    };

    return (
        <table>
            <thead>
                <tr>
                    <th>User</th>
                    <th>Method</th>
                    <th>Status</th>
                    <th>Time Remaining</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {logs.map((log) => (
                    <tr key={log.auth_id}>
                        <td>{log.username}</td>
                        <td>{log.auth_method}</td>
                        <td>
                            <span className={`status ${log.verification_status}`}>
                                {log.verification_status}
                            </span>
                        </td>
                        <td>{getTimeRemaining(log.otp_expires_at)}</td>
                        <td>
                            <button className="secondary-btn" onClick={() => onVerify(log)}>Verify</button>&nbsp;
                            <button className="danger-btn" onClick={() => handleDelete(log.auth_id)}>Delete</button>
                        </td>
                    </tr> 
                ))}
            </tbody>
        </table>
    );
}

export default MFATable;