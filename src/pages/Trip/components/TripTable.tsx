import { useQuery } from "@tanstack/react-query";
import { Button, Table, type TableProps } from "antd";
import queryKey from "../../../constant/query-key";
import useQueryParams, {
  createQueryParams,
} from "../../../hooks/query/useQueryParams";

import { useNavigate } from "react-router-dom";
import { tripApi } from "../../../apis/trip.api";
import type { ITrip } from "../../../types/trip.type";

const TripTable = () => {
  const queryParams = useQueryParams();
  const { data, isLoading, isFetching } = useQuery({
    queryKey: [queryKey.getTrip, queryParams],
    queryFn: async () => await tripApi.get(queryParams),
  });

  const navigate = useNavigate();

  const columns = [
    { title: "ID", dataIndex: "trelloBoardId", key: "trelloBoardId" },
    { title: "name", dataIndex: "name", key: "name" },
    { title: "url", dataIndex: "url", key: "url" },
    {
      title: "Actions",
      key: "actions",
      render: (record: ITrip) => (
        <div style={{ display: "flex", gap: "8px" }}>
          <Button
            type="primary"
            size="small"
            onClick={() => {
              navigate(`/trips/${record.trelloBoardId}`, {
                state: { trip: record },
              });
            }}
          >
            Go to
          </Button>
        </div>
      ),
    },
  ];

  const onChange: TableProps<ITrip>["onChange"] = (
    pagination,
    _filters,
    _sorter,
    _extra
  ) => {
    const newQuery = createQueryParams({
      ...queryParams,
      page: pagination.current ? pagination.current - 1 : 0,
      size: pagination.pageSize,
    });
    navigate({ search: newQuery });
  };

  return (
    <Table
      columns={columns}
      dataSource={data?.data.datas}
      rowKey="_id"
      loading={isLoading || isFetching}
      pagination={{
        current: queryParams.page ? Number(queryParams.page) + 1 : 1,
        pageSize: queryParams.pageSize ? Number(queryParams.pageSize) : 10,
        total: data?.data.totalRecord || 0,
      }}
      onChange={onChange}
    />
  );
};

export default TripTable;
