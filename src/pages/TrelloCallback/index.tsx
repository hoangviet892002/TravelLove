import { CheckCircleOutlined, WarningOutlined } from "@ant-design/icons";
import { Button, message, Result, Spin } from "antd";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { trelloApi } from "../../apis/trello.api";

const TrelloCallback: React.FC = () => {
  const [status, setStatus] = useState<"loading" | "success" | "error">(
    "loading"
  );
  const [errorMessage, setErrorMessage] = useState<string>("");
  const navigate = useNavigate();

  useEffect(() => {
    const processToken = async () => {
      try {
        // Get token from URL hash
        const hash = window.location.hash;

        if (!hash || !hash.includes("token=")) {
          setStatus("error");
          setErrorMessage("No token found in the URL");
          return;
        }

        const token = hash.split("token=")[1];

        const response = await trelloApi.saveToken(token);

        if (response.success) {
          setStatus("success");
          message.success("Trello account connected successfully!");
        } else {
          setStatus("error");
          setErrorMessage(response.message || "Failed to save Trello token");
        }
      } catch (error) {
        console.error("Error processing Trello token:", error);
        setStatus("error");
        setErrorMessage(
          error instanceof Error ? error.message : "An unknown error occurred"
        );
      }
    };

    processToken();
  }, []);

  const handleGoToTrello = () => {
    navigate("/trello");
  };

  if (status === "loading") {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <Spin size="large" />
        <p className="mt-4 text-gray-600">
          Processing Trello authentication...
        </p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <Result
        status="error"
        title="Authentication Failed"
        subTitle={errorMessage || "Failed to connect Trello account"}
        icon={<WarningOutlined className="text-red-500" />}
        extra={[
          <Button type="primary" key="console" onClick={handleGoToTrello}>
            Go Back to Trello Page
          </Button>,
        ]}
      />
    );
  }

  return (
    <Result
      icon={<CheckCircleOutlined className="text-green-500" />}
      title="Successfully Connected Trello Account!"
      subTitle="Your Trello account has been successfully connected to our system."
      extra={[
        <Button type="primary" key="console" onClick={handleGoToTrello}>
          Go to Trello Management
        </Button>,
      ]}
    />
  );
};

export default TrelloCallback;
