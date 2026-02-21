import { useQuery } from "react-query";

type User = {
  id: number;
  name: string;
  avatar_url: string;
  bio: string;
};

export function useGithubUser(username: string | null) {
  const { data, isLoading, error, refetch } = useQuery<User | Error>({
    queryKey: ["users", username],
    queryFn: async () => {
      if (!username) {
        throw new Error();
      }

      const response = await fetch(`https://api.github.com/users/${username}`);

      if (!response.ok) {
        throw new Error(response.statusText);
      }

      return response.json();
    },
  });

  return { user: data, loading: isLoading, error, refetch: refetch };
}
