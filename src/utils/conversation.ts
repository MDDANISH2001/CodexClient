// A direct conversation id is the two participants' ids, sorted and joined,
// so either side computes the same id regardless of who starts the chat.
export const buildDirectConversationId = (userIdA: string, userIdB: string): string => {
  return [userIdA, userIdB].sort().join("_._");
};
