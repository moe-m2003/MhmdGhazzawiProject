import { fetchAllUsers } from './userService';
import { fetchAllMessages } from './messageService';
import { fetchAllReports } from './reportService';

export const fetchKPIs = async () => {
  const [users, messages, reports] = await Promise.all([
    fetchAllUsers(),
    fetchAllMessages(),
    fetchAllReports()
  ]);
  return {
    userCount: users.data.length,
    messageCount: messages.data.length,
    reportCount: reports.data.length
  };
};
