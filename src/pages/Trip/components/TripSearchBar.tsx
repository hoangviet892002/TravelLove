import { Button, Input } from "antd";
import { useState } from "react";

import { useNavigate } from "react-router-dom";
import useQueryParams, {
  createQueryParams,
} from "../../../hooks/query/useQueryParams";

const TripSearchBar = () => {
  const queryParams = useQueryParams();
  const [keyword, setKeyword] = useState(queryParams.query || "");
  const navigate = useNavigate();

  const handleSearch = () => {
    const newQuery = createQueryParams({
      ...queryParams,
      query: keyword.trim(),
    });
    navigate({ search: newQuery });
  };

  return (
    <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
      <Input
        placeholder="Search trip..."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        style={{ flex: 1 }}
      />
      <Button type="primary" onClick={handleSearch}>
        Search
      </Button>
    </div>
  );
};

export default TripSearchBar;
