import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LoginForm from "../components/LoginForm";

function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (email: string, password: string) => {
    await login(email, password);
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
        <h1 className="mb-2 text-center text-2xl font-bold">ログイン</h1>

        <p className="mb-6 text-center text-sm text-gray-500">
          家計簿アプリへようこそ
        </p>

        <LoginForm onSubmit={handleLogin} />

        <p className="mt-6 text-center text-sm text-gray-500">
          アカウントをお持ちでない方は
          <Link
            to="/register"
            className="ml-1 font-medium text-blue-600 hover:underline"
          >
            新規登録
          </Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
