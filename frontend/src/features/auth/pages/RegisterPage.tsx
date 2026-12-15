import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { register } from "../../auth/api/authApi";
import RegisterForm from "../components/RegisterForm";

function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleRegister = async (
    email: string,
    password: string,
    displayName: string,
  ) => {
    await register(email, password, displayName);

    // 登録成功後に自動ログイン
    await login(email, password);

    // ホーム画面へ遷移
    navigate("/", { replace: true });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-2xl font-bold text-gray-800">家計簿アプリ</h1>

        <p className="mb-6 text-gray-600">新規登録</p>

        <RegisterForm onSubmit={handleRegister} />

        <p className="mt-6 text-center text-sm text-gray-500">
          アカウントをお持ちの方は
          <Link
            to="/login"
            className="ml-1 font-medium text-blue-600 hover:underline"
          >
            ログイン
          </Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;
