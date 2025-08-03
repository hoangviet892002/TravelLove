import type { ITrip } from "../types/trip.type";
import type {
  ApiResponseType,
  BaseListResponseType,
} from "../types/utils.type";
import http from "../utils/http";

export const tripApi = {
  get: async (
    params: Record<string, string | number | boolean>
  ): Promise<ApiResponseType<BaseListResponseType<ITrip>>> => {
    const stringifiedParams = new URLSearchParams(
      Object.fromEntries(
        Object.entries(params).map(([key, value]) => [key, String(value)])
      )
    ).toString();
    const response = await http.get(`/trip?${stringifiedParams}`);
    return response.data;
  },
  getDetail: async (tripId: string): Promise<ApiResponseType<ITrip>> => {
    const response = await http.get(`/trip/${tripId}`);
    return response.data;
  },
};
