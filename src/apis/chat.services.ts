import BaseApiService from "./BaseService";
const backendUrl = "http://localhost:8800";

class MessagingApiService extends BaseApiService {
  constructor() {
    super(`${backendUrl}/codexServer`);
  }

  async fetchChatList(userId: string, chatType: string): Promise<any> {
    return this.get(`/fetchChatLists?userId=${userId}&chatType=${chatType}`);
  } //to fetch the all the chat lists for this particular user

  async fetchMessages(user_1: string, user_2: string): Promise<any> {
    return this.get(`/fetchMessages?user_1=${user_1}&user_2=${user_2}`);
  } //to fetch the all the messages for this particular conversation

  async getUserDetails(userIds: string): Promise<any> {
    return this.get(`/getUserDetails?userIds=${userIds}`);
  }

  // PUT Requests
  async manageConvo(body: any): Promise<any> {
    return this.put("/manageConvo", body);
  }
}

export const messagingApiServices = new MessagingApiService();
