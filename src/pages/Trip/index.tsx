import React from "react";
import TripSearchBar from "./components/TripSearchBar";
import TripTable from "./components/TripTable";
import { Button } from "antd";
import { useMessage } from "../../contexts/message.context";
import { useMutation } from "@tanstack/react-query";
import { syncApi } from "../../apis/sync.api";

const TripScreens = () => {
  const { showMessage } = useMessage();

  const syncTrips = useMutation({
    mutationFn: async () => {
      // Simulate a sync operation
      return await syncApi.board();
    },
    onSuccess: (res) => {
      if (res.success) {
        showMessage("success", res.message || "Sync successful!");
      } else {
        showMessage("error", res.message || "Sync failed!");
      }
    },
    onError: (error) => {
      showMessage(
        "error",
        error instanceof Error
          ? error.message
          : "An unknown error occurred during sync."
      );
    },
  });
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Your Trip</h2>
      <div className="mb-4 flex items-center justify-between w-full">
        {/* Search Bar */}
        <TripSearchBar />
        <Button
          type="primary"
          className="bg-[#0079BF] hover:bg-[#026AA7]"
          onClick={() => syncTrips.mutate()}
          loading={syncTrips.isPending}
          disabled={syncTrips.isPending}
        >
          Sync
        </Button>
      </div>

      <TripTable />
    </div>
  );
};

export default TripScreens;
