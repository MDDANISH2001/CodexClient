import { ILogin, IRegister, ILoginResponse } from "../types/userAuth.types";
import BaseApiService from "./BaseService";
const apiGatewayURL = "http://localhost:8800";

class UserApiService extends BaseApiService {
  constructor() {
    super(`${apiGatewayURL}/codexServer`);
  }

  async register(data: IRegister) {
    return this.post("/register", data);
  }

  async login(data: ILogin): Promise<ILoginResponse> {
    const response = await this.post("/login", data);
    return response.data as ILoginResponse;
  }

  async getUserData() {
    return this.get(`/userData`);
  }
}

export const userApiService = new UserApiService();
