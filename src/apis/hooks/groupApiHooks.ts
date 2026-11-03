import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { groupApiServices } from "../group.services";
import { getCurrentUser } from "../../utils/currentUser";

const queryKeys = {
  fetchGroupList: ["fetchGroupList"],
  fetchGroupMessages: (groupId: string) => [groupId, "fetchGroupMessages"],
};

export const useFetchGroupChatList = (options: any) => {
  return useQuery<any, Error>({
    queryKey: queryKeys.fetchGroupList,
    queryFn: () => groupApiServices.fetchGroupChatList(getCurrentUser()?.userId as string),
    refetchOnWindowFocus: false,
    ...options,
  });
};

export const useFetchGroupMessages = (groupId: string, options: any) => {
  return useQuery<any, Error>({
    queryKey: queryKeys.fetchGroupMessages(groupId),
    queryFn: () => groupApiServices.fetchGroupMessages(groupId),
    refetchOnWindowFocus: false,
    ...options,
  });
};

export const useCreateGroup = () => {
  const queryClient = useQueryClient();
  return useMutation<any, unknown, any>({
    mutationFn: (groupDetails: any) => groupApiServices.createGroup(groupDetails),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.fetchGroupList });
    },
  });
};
