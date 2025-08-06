import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "../../services/apiAuth";

export function useUser() {
  const { isLoading, data: user } = useQuery({
    queryKey: ["user"],
    queryFn: getCurrentUser,
  });

  return { isLoading, user, isAuthenticated: user?.role === "authenticated" };
}

// import { useQuery } from "@tanstack/react-query";
// import { getCurrentUser } from "../../services/apiAuth";

// export function useUser() {
//   // Temporary development override
//   if (process.env.NODE_ENV === "development") {
//     const mockUser = {
//       id: "dev-mock-id",
//       email: "dev@example.com",
//       role: "authenticated",
//       user_metadata: { name: "Dev User" },
//       // Add any other properties your app expects
//     };

//     return {
//       isLoading: false,
//       user: mockUser,
//       isAuthenticated: true,
//     };
//   }
// }
