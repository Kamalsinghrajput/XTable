import  { useState } from "react";

const initialData = [
    { date: "2022-09-01", views: 100, article: "Article 1" },
    { date: "2023-09-01", views: 100, article: "Article 1" },
    { date: "2023-09-02", views: 150, article: "Article 2" },
    { date: "2023-09-02", views: 120, article: "Article 3" },
    { date: "2020-09-03", views: 200, article: "Article 4" }
];

function sortByDate(data) {
    return [...data].sort((a, b) => {
        if (a.date === b.date) {
            return b.views - a.views;
        }
        return b.date.localeCompare(a.date);
    });
}

function sortByViews(data) {
    return [...data].sort((a, b) => {
        if (a.views === b.views) {
            return b.date.localeCompare(a.date);
        }
        return b.views - a.views;
    });
}

const XTable = () => {
    const [tableData, setTableData] = useState(initialData);

    const handleSortByDate = () => {
        setTableData(sortByDate(tableData));
    };

    const handleSortByViews = () => {
        setTableData(sortByViews(tableData));
    };

    return (
        <div style={{ textAlign: "center", marginTop: "20px" }}>
            <h1>Date and Views Table</h1>
            <div style={{ marginBottom: "10px" }}>
                <button onClick={handleSortByDate}>Sort by Date</button>
                <button onClick={handleSortByViews} style={{ marginLeft: "5px" }}>Sort by Views</button>
            </div>
            <table style={{ margin: "0 auto", borderCollapse: "collapse" }}>
                <thead>
                    <tr>
                        <th style={{ padding: "5px 15px" }}>Date</th>
                        <th style={{ padding: "5px 15px" }}>Views</th>
                        <th style={{ padding: "5px 15px" }}>Article</th>
                    </tr>
                </thead>
                <tbody>
                    {tableData.map((row, idx) => (
                        <tr key={idx}>
                            <td style={{ padding: "5px 15px" }}>{row.date}</td>
                            <td style={{ padding: "5px 15px" }}>{row.views}</td>
                            <td style={{ padding: "5px 15px" }}>{row.article}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default XTable;
