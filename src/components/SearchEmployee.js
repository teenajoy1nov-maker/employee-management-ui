import React, { useState } from "react";

const SearchEmployee = ({ onSearch }) => {

    const [searchText, setSearchText] = useState("");

    const handleSearch = () => {
        onSearch(searchText);
    };

    const handleClear = () => {
        setSearchText("");
        onSearch("");
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    return (

        <div className="card shadow mb-4">

            <div className="card-header bg-info text-white">

                <h4 className="mb-0">
                    Search Employee
                </h4>

            </div>

            <div className="card-body">

                <div className="row">

                    <div className="col-md-8">

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search by Name, Age or Profession"
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            onKeyDown={handleKeyDown}
                        />

                    </div>

                    <div className="col-md-4">

                        <button
                            className="btn btn-primary me-2"
                            onClick={handleSearch}
                        >
                            Search
                        </button>

                        <button
                            className="btn btn-secondary"
                            onClick={handleClear}
                        >
                            Clear
                        </button>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default SearchEmployee;