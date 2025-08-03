import { useQuery } from "@tanstack/react-query";
import { Table } from "antd";
import React from "react";
import { trelloApi } from "../../../apis/trello.api";

const TrelloTable: React.FC = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["trelloAccounts"],
    queryFn: async () => await trelloApi.get(),
  });

  const columns = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "User ID",
      dataIndex: "userId",
      key: "userId",
    },
    {
      title: "Trello ID",
      dataIndex: "trelloId",
      key: "trelloId",
    },
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
    },
  ];
  const trelloData = data?.data || [];

  return (
    <div className="bg-white p-4 rounded-lg shadow">
      <div className="flex justify-between mb-4">
        <div>
          <h3 className="text-lg font-medium">Trello Accounts</h3>
          <p className="text-gray-500 text-sm">
            Manage your connected Trello accounts
          </p>
        </div>
      </div>

      <Table
        columns={columns}
        dataSource={trelloData?.map((item) => ({ ...item, key: item.id }))}
        loading={isLoading}
        pagination={{ pageSize: 10 }}
        scroll={{ x: "max-content" }}
        className="mt-4"
      />
    </div>
  );
};

export default TrelloTable;
