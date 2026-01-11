import { fetchAllUsers } from './userService';
import { fetchAllMessages } from './messageService';
import { fetchAllReports } from './reportService';
import { fetchDollarRate } from './dollarRateService';
import { fetchKwPrice } from './kwPriceService';
import { fetchAllPayments } from './paymentService';

export const fetchDashboardKPIs = async () => {
  const [users, messages, reports, dollarRate, kwPrice, payments] = await Promise.all([
    fetchAllUsers(),
    fetchAllMessages(),
    fetchAllReports(),
    fetchDollarRate(),
    fetchKwPrice(),
    fetchAllPayments()
  ]);

  const pendingPayments = payments.data.data.filter(payment => payment.status === 'pending');
  const totalPendingAmount = pendingPayments.reduce((total, payment) => total + payment.amount, 0);

  return {
    users: users.data,
    messages: messages.data,
    reports: reports.data,
    dollarRate: dollarRate.data.data ? dollarRate.data.data.value : null,
    kwPrice: kwPrice.data.data ? kwPrice.data.data.value : null,
    pendingPayments: {
      count: pendingPayments.length,
      totalAmount: totalPendingAmount
    }
  };
};
