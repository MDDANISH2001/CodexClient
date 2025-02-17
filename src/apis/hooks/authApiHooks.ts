import { useMutation, useQueryClient } from "@tanstack/react-query";
import { userApiService } from "../auth.service";
import { ILogin, IRegister, ILoginResponse } from "../../types/userAuth.types";

export function useUserRegister() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: IRegister) => userApiService.register(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["registration"] });
    },
  });
}

export function useUserLogin() {
  const queryClient = useQueryClient();
  return useMutation<ILoginResponse, unknown, ILogin>({
    mutationFn: (data: ILogin) => userApiService.login(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["login"] });
    },
  });
}
