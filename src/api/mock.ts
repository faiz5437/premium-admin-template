import MockAdapter from 'axios-mock-adapter';
import apiClient from './client';
import { API_ENDPOINTS } from './endpoints';

export const setupMocks = () => {
  const mock = new MockAdapter(apiClient, { delayResponse: 800 });

  // Auth Mocks
  mock.onPost(API_ENDPOINTS.AUTH.LOGIN).reply(200, {
    user: {
      id: '1',
      name: 'Muhamad Faiz',
      email: 'faiz@example.com',
      role: 'Super Admin',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Faiz',
    },
    token: 'mock-jwt-token-12345',
  });

  mock.onPost(API_ENDPOINTS.AUTH.REGISTER).reply(200, {
    message: 'Registration successful. Please verify your email.',
  });

  mock.onPost(API_ENDPOINTS.AUTH.VERIFY_OTP).reply(200, {
    user: {
      id: '1',
      name: 'Muhamad Faiz',
      email: 'faiz@example.com',
      role: 'Super Admin',
    },
    token: 'mock-jwt-token-12345',
  });

  // Dashboard Mocks
  mock.onGet(API_ENDPOINTS.DASHBOARD.STATS).reply(200, {
    revenue: { value: '$124,592', trend: '+12.5%' },
    users: { value: '14,292', trend: '+3.2%' },
    signups: { value: '+423', trend: '+18.1%' },
    engagement: { value: '64%', trend: '-2.4%' },
  });

  mock.onGet(API_ENDPOINTS.DASHBOARD.ACTIVITIES).reply(200, [
    { id: 1, user: 'John Doe', action: 'updated project settings', time: '2 hours ago', avatar: 'JD' },
    { id: 2, user: 'Sarah Smith', action: 'uploaded new assets', time: '4 hours ago', avatar: 'SS' },
    { id: 3, user: 'Mike Ross', action: 'deleted a draft', time: 'Yesterday', avatar: 'MR' },
    { id: 4, user: 'Jane Doe', action: 'joined the team', time: '2 days ago', avatar: 'JD' },
  ]);

  return mock;
};
