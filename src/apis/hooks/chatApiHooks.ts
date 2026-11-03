import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { messagingApiServices } from "../chat.services";
import { getCurrentUser } from "../../utils/currentUser";

const queryKeys = {
  fetchChatList: ["fetchChatList"],
  fetchMessages: (key: string) => [key, "fetchMessages"],
  fetchUserDetails: ["userIds"],
};

export const useFetchChatList = (options: any) => {
  return useQuery<any, Error>({
    queryKey: queryKeys.fetchChatList,
    queryFn: () => messagingApiServices.fetchChatList(getCurrentUser()?.userId as string),
    refetchOnWindowFocus: false,
    ...options,
  });
};

export const useFetchMessages = (conversationId: string, options: any) => {
  return useQuery<any, Error>({
    queryKey: queryKeys.fetchMessages(conversationId),
    queryFn: () => messagingApiServices.fetchMessages(conversationId),
    refetchOnWindowFocus: false,
    ...options,
  });
};

export const useGetUserDetails = (email: string, queryKey: boolean, options: any) => {
  return useQuery<any, Error>({
    queryKey: queryKeys.fetchUserDetails,
    queryFn: () => messagingApiServices.getUserDetails(email),
    refetchOnWindowFocus: false,
    enabled: queryKey,
    ...options,
  });
};

export const useSendDirectMessage = () => {
  const queryClient = useQueryClient();
  return useMutation<any, unknown, { convoId: string; messageObj: any }>({
    mutationFn: ({ convoId, messageObj }) =>
      messagingApiServices.sendDirectMessage(convoId, messageObj),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.fetchChatList });
    },
  });
};
