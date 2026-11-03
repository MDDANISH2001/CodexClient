import BaseApiService from "./BaseService";

class GroupApiService extends BaseApiService {
  constructor() {
    super(`${import.meta.env.VITE_API_URL}/codexServer`);
  }

  async fetchGroupChatList(userId: string): Promise<any> {
    return this.get(`/fetchGroupChatLists`, { userId });
  }

  async fetchGroupMessages(groupId: string): Promise<any> {
    return this.get(`/fetchGroupMessages`, { groupId });
  }

  async createGroup(groupDetails: any): Promise<any> {
    return this.put(`/manageGroupChats`, { groupDetails });
  }

  async sendGroupMessage(groupId: string, messageObj: any): Promise<any> {
    return this.put(`/manageGroupChats?groupId=${groupId}`, { messageObj });
  }
}

export const groupApiServices = new GroupApiService();
