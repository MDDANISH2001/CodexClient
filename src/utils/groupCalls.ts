import { ICallLists } from "../types/calls.types";
import { GroupedCalls } from "../types/shared.types";

export const groupCallsByUserAndDate = (
  calls: ICallLists[],
): GroupedCalls => {
    const loggedInUserId = JSON.parse(localStorage.getItem("currentUser") as string) || "test_user";

  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const todayStr = today.toISOString().split("T")[0];
  const yesterdayStr = yesterday.toISOString().split("T")[0];

  const grouped = calls.reduce((acc: GroupedCalls, call: ICallLists) => {
    const otherUserId =
      call.caller.callerId === loggedInUserId
        ? call.recipient.recipientId
        : call.caller.callerId;
    const otherUserName =
      call.caller.callerId === loggedInUserId
        ? call.recipient.recipientName
        : call.caller.callerName;
    const otherUserProfile =
      call.caller.callerId === loggedInUserId
        ? call.recipient.recipientProfile
        : call.caller.callerProfile;

    const callDate = new Date(call.startTime);
    const callDateStr = callDate.toISOString().split("T")[0];

    let dateKey: string;
    if (callDateStr === todayStr) {
      dateKey = "Today";
    } else if (callDateStr === yesterdayStr) {
      dateKey = "Yesterday";
    } else {
      dateKey = callDateStr;
    }

    if (!acc[dateKey]) {
      acc[dateKey] = {};
    }

    if (!acc[dateKey][otherUserId]) {
      acc[dateKey][otherUserId] = {
        userId: otherUserId,
        username: otherUserName,
        userProfile: otherUserProfile,
        calls: [],
      };
    }

    const callType = call.caller.callerId === loggedInUserId ? "outgoing" : "incoming";

    acc[dateKey][otherUserId].calls.push({
      callId: call._id,
      callStatus: call.callStatus,
      callTime: call.callTime,
      startTime: call.startTime,
      endTime: call.endTime,
      roomId: call.roomId as string,
      callType: callType,
    });

    return acc;
  }, {});

  Object.keys(grouped).forEach((date) => {
    Object.keys(grouped[date]).forEach((userId) => {
      grouped[date][userId].calls.sort(
        (a, b) =>
          new Date(a.callTime).getTime() - new Date(b.callTime).getTime()
      );
    });
  });

  // Sort the date keys in descending order
  const sortedGrouped: GroupedCalls = {};
  Object.keys(grouped).sort((a, b) => new Date(b).getTime() - new Date(a).getTime()).forEach(key => {
    sortedGrouped[key] = grouped[key];
  });

  return sortedGrouped;
};
