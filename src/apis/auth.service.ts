import { ILogin, IRegister, ILoginResponse } from "../types/userAuth.types";
import BaseApiService from "./BaseService";

class UserApiService extends BaseApiService {
  constructor() {
    super(`${import.meta.env.VITE_API_URL}/codexServer`);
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
