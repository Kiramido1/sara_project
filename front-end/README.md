# Frontend System Deep Dive (For Backend Developer)

## Table of Contents
1. [Project Structure](#project-structure)
2. [Tech Stack](#tech-stack)
3. [App Bootstrapping & Entry Point](#app-bootstrapping--entry-point)
4. [Routing & Layout](#routing--layout)
5. [Authentication Flow](#authentication-flow)
6. [State Management & Data Fetching](#state-management--data-fetching)
7. [Integration Points (API Endpoints)](#integration-points-api-endpoints)
8. [Expected Data Structures](#expected-data-structures)
9. [How to Connect the Backend](#how-to-connect-the-backend)
10. [Mock Data & Fallbacks](#mock-data--fallbacks)
11. [Internationalization & Theming](#internationalization--theming)
12. [FAQ for Backend Dev](#faq-for-backend-dev)

---

## 1. Project Structure

- **Frontend root:** `client/`
- **Main code:** `client/src/`
- **Pages:** `client/src/pages/` (each route/page is a React component)
- **UI Components:** `client/src/components/ui/`
- **Layout Components:** `client/src/components/layout/`
- **Hooks:** `client/src/hooks/`
- **API/Query logic:** `client/src/lib/`
- **Assets:** `client/public/attached_assets/`

---

## 2. Tech Stack
- **React** (with TypeScript)
- **React Router** (for routing)
- **React Query** (for data fetching/caching)
- **Tailwind CSS** (for styling)
- **Custom Theming & Language Providers**

---

## 3. App Bootstrapping & Entry Point
- **`client/src/main.tsx`**: Mounts `<App />` to the DOM.
- **`client/src/App.tsx`**: Main app logic, handles:
  - Loading state
  - Authentication state (from `localStorage`)
  - User role (admin/store_owner)
  - Routing (with `<Routes>` and `<Route>`) and layout
  - Providers: Theme, Language, QueryClient

---

## 4. Routing & Layout
- **Routing is handled by React Router.**
- **Main layout:**
  - **Sidebar:** Navigation, changes based on user role
  - **TopBar:** Language, theme, logout, search
  - **Main Content:** Renders the current page
- **Routes are role-based:**
  - **Not authenticated:** Only Landing, Auth, SelectPlan, StoreInfoForm
  - **Admin:** Dashboard, Messages, Analytics, Stores, Subscriptions, Tickets, etc.
  - **Store Owner:** StoreDashboard, StoreSettings, AI Agent, Products, Customers, etc.

---

## 5. Authentication Flow
- **Currently, authentication is mocked using `localStorage`.**
- **Login/Register:**
  - On login/register, the role and auth state are saved to `localStorage`.
  - No real API calls yet (must be replaced with real backend endpoints).
- **What you need to do:**
  - Implement real `/api/login`, `/api/register`, `/api/logout` endpoints.
  - Return JWT/session and user role; frontend should store token and role.
  - Update frontend to use real API instead of localStorage.

---

## 6. State Management & Data Fetching
- **React Query** is used for all data fetching and caching.
- **API logic is in `client/src/lib/queryClient.ts`:**
  - `apiRequest(method, url, data?)`: Generic fetch wrapper
  - `getQueryFn`: Used as the default query function for React Query
- **Example usage in a page:**
  ```ts
  const { data: messages, isLoading } = useQuery({
    queryKey: ["/api/messages"],
  });
  ```
- **All API endpoints are expected to be RESTful and return JSON.**

---

## 7. Integration Points (API Endpoints)

**Every page that needs data expects a specific endpoint. Examples:**

| Page                | Endpoint             | Method | Description                        |
|---------------------|---------------------|--------|------------------------------------|
| Messages            | `/api/messages`     | GET    | Get all messages                   |
| AI Replies          | `/api/ai-replies`   | GET    | Get all AI replies                 |
| Feedback            | `/api/feedback`     | GET    | Get feedback for AI replies        |
| Stores              | `/api/stores`       | GET    | Get all stores                     |
| Store Dashboard     | `/api/stores/:id`   | GET    | Get store details                  |
| Store Products      | `/api/products`     | GET    | Get products for a store           |
| Store Customers     | `/api/customers`    | GET    | Get customers for a store          |
| Tickets             | `/api/tickets`      | GET    | Get support tickets                |
| Notifications       | `/api/notifications`| GET    | Get notifications                  |
| Auth                | `/api/login`        | POST   | Login                              |
| Auth                | `/api/register`     | POST   | Register                           |

- **All endpoints must return data in the structure expected by the frontend (see below).**

---

## 8. Expected Data Structures

### Example: Message
```json
{
  "id": 1,
  "storeId": 101,
  "platform": "whatsapp",
  "senderId": "user1",
  "senderName": "أحمد محمد",
  "content": "مرحبًا، أريد معرفة تفاصيل المنتج.",
  "messageType": "promotional",
  "isAiReply": false,
  "sentiment": null,
  "createdAt": "2024-06-01T12:00:00Z"
}
```

### Example: AI Reply
```json
{
  "id": 1,
  "reply": "مرحبًا! كيف يمكنني مساعدتك اليوم؟",
  "tone": "friendly",
  "confidence": 0.98,
  "createdAt": "2024-06-01T10:00:00Z",
  "usage": 42,
  "rating": 4.7,
  "success": 92
}
```

### Example: Store
```json
{
  "id": 1,
  "name": "متجر الإلكترونيات الحديثة",
  "owner": "أحمد محمد",
  "city": "الرياض",
  "status": "active",
  "subscriptionType": "premium",
  "registrationDate": "2024-01-15",
  "expiresAt": "2024-12-31"
}
```

- **For each endpoint, check the corresponding page in `client/src/pages/` for the expected data structure.**
- **If you need more details, ask the frontend dev or check the mock data in each page.**

---

## 9. How to Connect the Backend

1. **Implement all required endpoints (see above).**
2. **Ensure the returned JSON matches the expected structure.**
3. **Support authentication (JWT/session) and return user role.**
4. **Handle CORS and credentials (frontend uses `credentials: include`).**
5. **Test each page by running the frontend and checking if real data appears instead of mock data.**
6. **If you change any field names or structures, coordinate with the frontend dev.**

---

## 10. Mock Data & Fallbacks
- **If the API does not return data, the frontend will show mock data (see each page for details).**
- **This is for development only; in production, real data must be returned.**

---

## 11. Internationalization & Theming
- **The app supports Arabic and English.**
- **Use the `useLanguage` hook and translation keys for all user-facing text.**
- **Theming is handled by a ThemeProvider; you don't need to worry about this for the backend.**

---

## 12. FAQ for Backend Dev

**Q: What happens if I don't implement an endpoint?**
- The frontend will show mock data or fallback UI.

**Q: What if my API returns a different structure?**
- The frontend will break or show empty data. You must match the expected structure exactly.

**Q: How does authentication work?**
- Currently mocked. You must implement `/api/login` and `/api/register` to return a token/session and user role. Frontend will store this and use it for subsequent requests.

**Q: How do I test my backend with the frontend?**
- Run the frontend (`npm run dev` in `client/`), implement the endpoints, and check if real data appears in the UI.

**Q: Where do I find the expected data for each page?**
- Check the corresponding file in `client/src/pages/` and look for the `useQuery` or mock data.

---

## Final Notes
- **Coordinate with the frontend developer if you have any doubts about data shape or endpoints.**
- **Stick to the endpoint names and data structures as shown above for a smooth integration.**
- **If you want to add new features, discuss the API contract first!** 