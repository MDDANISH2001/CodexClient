import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { messagingApiServices } from "../chat.services";

const queryKeys = {
  fetchChatList: ["fetchChatList"],
  fetchMessages: (key: string) => [key, "fetchMessages"],
  fetchUserDetails: ["userIds"],
};

const userData = JSON.parse(localStorage.getItem("codexUserData") as string);

export const useFetchChatList = (chatType: string, options: any) => {
  return useQuery<any, Error>({
    queryKey: queryKeys.fetchChatList,
    queryFn: () => messagingApiServices.fetchChatList(userData.userId, chatType),
    refetchOnWindowFocus: false,
    ...options,
  });
};

export const useFetchMessages = (key: string, user_2: string, options: any) => {
  return useQuery<any, Error>({
    queryKey: queryKeys.fetchMessages(key),
    queryFn: () => messagingApiServices.fetchMessages(userData.userId, user_2),
    refetchOnWindowFocus: false,
    ...options,
  });
};

export const useGetUserDetails = (userIds: string, queryKey: boolean, options: any) => {
  return useQuery<any, Error>({
    queryKey: queryKeys.fetchUserDetails,
    queryFn: () => messagingApiServices.getUserDetails(userIds),
    refetchOnWindowFocus: false,
    enabled: queryKey,
    ...options,
  });
};

export const useCreateConversation = () => {
  const queryClient = useQueryClient();
  return useMutation<any, unknown, any>({
    mutationFn: (data: any) => messagingApiServices.manageConvo(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["login"] });
    },
  });
};
