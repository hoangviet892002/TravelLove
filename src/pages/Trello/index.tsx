import React, { useState } from "react";
import { Card, Button, Typography, Space, Tabs } from "antd";
import { LinkOutlined, TableOutlined } from "@ant-design/icons";
import TrelloTable from "./Components/TrelloTable";
import { trelloApi } from "../../apis/trello.api";

const { Title, Paragraph } = Typography;
const { TabPane } = Tabs;

const Trello: React.FC = () => {
  const [activeTab, setActiveTab] = useState("1");

  const handleConnectTrello = async () => {
    const response = await trelloApi.connect();
    if (response.success) {
      window.open(response.data.toString());
    }
  };

  return (
    <div className="p-6">
      <Tabs
        activeKey={activeTab}
        onChange={setActiveTab}
        className="bg-white p-4 rounded-lg shadow-md"
      >
        <TabPane
          tab={
            <span>
              <LinkOutlined /> Connect
            </span>
          }
          key="1"
        >
          <Card className="shadow-md max-w-2xl mx-auto border-0">
            <div className="text-center mb-6">
              <Title level={2}>Trello Integration</Title>
              <Paragraph className="text-gray-600">
                Connect your Trello account to manage boards and cards directly
                from this application.
              </Paragraph>
            </div>

            <div className="flex justify-center">
              <Space direction="vertical" align="center">
                <img
                  src="https://d2k1ftgv7pobq7.cloudfront.net/meta/c/p/res/images/trello-header-logos/76ceb1faa939ede03abacb6efacdde16/trello-logo-blue.svg"
                  alt="Trello Logo"
                  className="h-24 mb-6"
                />
                <Button
                  type="primary"
                  size="large"
                  icon={<LinkOutlined />}
                  onClick={handleConnectTrello}
                  className="bg-[#0079BF] hover:bg-[#026AA7]"
                >
                  Connect to Trello
                </Button>
              </Space>
            </div>
          </Card>
        </TabPane>
        <TabPane
          tab={
            <span>
              <TableOutlined /> Manage Accounts
            </span>
          }
          key="2"
        >
          <TrelloTable />
        </TabPane>
      </Tabs>
    </div>
  );
};

export default Trello;
