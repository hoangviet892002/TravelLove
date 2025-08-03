const queryKey = {
  getTrip: "getTrips",
  getTripDetail: (id: string) => ["trip", id],
};
export default queryKey;
