import React, { useEffect, useState } from 'react';

const AdminPanel = () => {
    const [enquiries, setEnquiries] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchEnquiries();
    }, []);

    const fetchEnquiries = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/enquiries');
            const result = await response.json();

            if (result.success) {
                setEnquiries(result.data);
            } else {
                setError("Failed to fetch data");
            }
        } catch (err) {
            console.error(err);
            setError("Server connection failed");
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div className="container mt-5 text-center"><h2>Loading...</h2></div>;
    if (error) return <div className="container mt-5 text-center text-danger"><h2>{error}</h2></div>;

    return (
        <div className="container mt-5">
            <h2 className="mb-4 text-center">Enquiry Admin Panel</h2>
            <div className="table-responsive">
                <table className="table table-bordered table-striped table-hover">
                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Date</th>
                            <th>Academic Year</th>
                            <th>Student Name</th>
                            <th>Parent Name</th>
                            <th>Mobile</th>
                            <th>Email</th>
                            <th>Class</th>
                            <th>Previous School</th>
                            <th>Address</th>
                        </tr>
                    </thead>
                    <tbody>
                        {enquiries.map((enq) => (
                            <tr key={enq.id}>
                                <td>{enq.id}</td>
                                <td>{new Date(enq.created_at).toLocaleDateString()}</td>
                                <td>{enq.academicYear}</td>
                                <td>{enq.studentName}</td>
                                <td>{enq.parentName}</td>
                                <td>{enq.mobile}</td>
                                <td>{enq.email}</td>
                                <td>{enq.studentClass}</td>
                                <td>{enq.pschool}</td>
                                <td>{enq.address}</td>
                            </tr>
                        ))}
                        {enquiries.length === 0 && (
                            <tr>
                                <td colSpan="10" className="text-center">No enquiries found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminPanel;
