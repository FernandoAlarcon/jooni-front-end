const API_BASE_URL: string = 'http://127.0.0.1:8000';

interface AuthTokenResult {
  token?: string;
  [key: string]: any; // Para permitir otras propiedades si son necesarias
}

export async function getAuthToken(): Promise<AuthTokenResult> {
  const user = auth.currentUser;
  if (!user) return {};

  const token: string = await user.getIdToken(/* forceRefresh */ true);

  return { token };
}

export default API_BASE_URL;