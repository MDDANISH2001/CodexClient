import BaseApiService from "./BaseService";

class MessagingApiService extends BaseApiService {
  constructor() {
    super(`${import.meta.env.VITE_API_URL}/codexServer`);
  }

  async fetchChatList(userId: string): Promise<any> {
    return this.get(`/fetchDirectChatLists`, { userId });
  } //to fetch the all the direct chat list for this particular user

  async fetchMessages(conversationId: string): Promise<any> {
    return this.get(`/fetchDirectMessages`, { conversationId });
  } //to fetch the all the messages for this particular conversation

  async getUserDetails(email: string): Promise<any> {
    return this.get(`/usersDetails`, { emails: [email] });
  }

  // PUT Requests
  async sendDirectMessage(convoId: string, messageObj: any): Promise<any> {
    return this.put(`/manageDirectChats?convoId=${convoId}`, { messageObj });
  }
}

export const messagingApiServices = new MessagingApiService();
