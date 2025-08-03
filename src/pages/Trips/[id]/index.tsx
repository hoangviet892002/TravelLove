import React from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { tripApi } from "../../../apis/trip.api";
import { Card, Col, Row, Typography, Image, Spin, Alert, Button } from "antd";
import queryKey from "../../../constant/query-key";
import { syncApi } from "../../../apis/sync.api";

const { Title } = Typography;

const TripDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const { data, isLoading, isError } = useQuery({
    queryKey: [queryKey.getTripDetail(id as string), id],
    queryFn: async () => await tripApi.getDetail(id as string),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Spin size="large" />
      </div>
    );
  }

  if (isError) {
    return (
      <Alert
        message="Error"
        description="Failed to load trip details."
        type="error"
        showIcon
      />
    );
  }

  const trip = data?.data;

  if (!trip) {
    return (
      <Alert
        message="Not Found"
        description="Trip not found."
        type="warning"
        showIcon
      />
    );
  }

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <div className="flex items-center justify-between mb-4">
        <Title level={2}>{trip.name}</Title>

        <Button
          type="primary"
          onClick={async () => {
            try {
              const response = await syncApi.list(trip.trelloBoardId);
              if (response.success) {
                // Show success message
                alert(response.message || "Sync successful!");
              } else {
                // Show error message
                alert(response.message || "Sync failed!");
              }
            } catch (error) {
              // Handle error
              alert(
                error instanceof Error
                  ? error.message
                  : "An unknown error occurred during sync."
              );
            }
          }}
          className="bg-[#0079BF] hover:bg-[#026AA7]"
        >
          Sync
        </Button>
      </div>

      {trip.places.map((place) => (
        <div key={place.trelloListId} className="mb-8">
          <Title level={3}>{place.name}</Title>

          <Row gutter={[16, 16]}>
            {place.memories.map((memory) => (
              <Col xs={24} sm={12} md={8} lg={6} key={memory.trelloCardId}>
                <Card
                  hoverable
                  cover={
                    <Image
                      alt={memory.name}
                      src={memory.image}
                      style={{ height: 200, objectFit: "cover" }}
                    />
                  }
                >
                  <Card.Meta title={memory.name} />
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      ))}
    </div>
  );
};

export default TripDetail;
