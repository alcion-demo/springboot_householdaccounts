export type UserResponse = {
  id: number;
  email: string;
  displayName: string;
};

// Basic認証ヘッダーを生成
export const createAuthHeader = (email: string, password: string) => {
  return "Basic " + btoa(`${email}:${password}`);
};

// ログイン確認
export async function login(
  email: string,
  password: string,
): Promise<UserResponse> {
  const response = await fetch("/api/users/me", {
    headers: {
      Authorization: createAuthHeader(email, password),
    },
  });

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error("メールアドレスまたはパスワードが違います。");
    }

    throw new Error("ログインに失敗しました。");
  }

  return response.json();
}

// 新規登録
export async function register(
  email: string,
  password: string,
  displayName: string,
): Promise<UserResponse> {
  const response = await fetch("/api/users/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
      displayName,
    }),
  });

  if (!response.ok) {
    throw new Error("ユーザー登録に失敗しました。");
  }

  return response.json();
}
