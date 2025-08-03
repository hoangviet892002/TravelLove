import type { TrelloToken } from "../types/trello.type";
import type { ApiResponseType } from "../types/utils.type";
import http from "../utils/http";

export const trelloApi = {
  get: async (): Promise<ApiResponseType<TrelloToken[]>> => {
    const response = await http.get(`/trello`);
    return response.data;
  },
  connect: async (): Promise<ApiResponseType<String>> => {
    const response = await http.get(`/oauth/trello/connect`);
    return response.data;
  },
  saveToken: async (token: string): Promise<ApiResponseType<TrelloToken>> => {
    const response = await http.get(`/oauth/trello/callback`, {
      params: { token },
    });
    return response.data;
  },
};
