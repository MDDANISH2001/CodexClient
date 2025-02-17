import { ISharedInfo } from "../types/directChats.types";
import { GroupedMessages } from "../types/shared.types";

export const groupMessagesByDate = (messages: ISharedInfo[]): GroupedMessages => {
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    // Format today and yesterday dates for comparison
    const todayStr = today.toISOString().split('T')[0];
    const yesterdayStr = yesterday.toISOString().split('T')[0];
  
    const grouped = messages.reduce((acc: GroupedMessages, message) => {
      // Convert the timestamp to a Date object
      const messageDate = new Date(message.createdAt as Date);
      const messageDateStr = messageDate.toISOString().split('T')[0];
      
      // Determine the key based on the date
      let dateKey: string;
      if (messageDateStr === todayStr) {
        dateKey = 'Today';
      } else if (messageDateStr === yesterdayStr) {
        dateKey = 'Yesterday';
      } else {
        dateKey = messageDateStr;
      }
      
      // If this date doesn't exist in our accumulator, create a new array
      if (!acc[dateKey]) {
        acc[dateKey] = [];
      }
      
      // Add the message to the appropriate date array
      acc[dateKey].push(message);
      
      return acc;
    }, {});
  
    // Sort the messages within each date group by timestamp
    Object.keys(grouped).forEach(date => {
      grouped[date].sort((a, b) => 
        new Date(a.createdAt as Date).getTime() - new Date(b.createdAt as Date).getTime()
      );
    });
    return grouped;
}
// Helper function to format date for display
export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  
  // Format for today and yesterday
  if (dateString === "Today") {
    return 'Today';
  } else if (dateString === "Yesterday") {
    return 'Yesterday';
  }

  // Format for other dates
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
};