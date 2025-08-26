import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const InstagramCallback: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState<"loading" | "success" | "error">("loading");
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const code = searchParams.get("code");
    const errorParam = searchParams.get("error");

    if (errorParam) {
      setStatus("error");
      setError(errorParam);
      return;
    }

    if (code) {
      // إرسال الكود للـ backend
      fetch("/auth/instagram/callback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ code }),
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            setStatus("success");
            // يمكنك هنا إعادة توجيه المستخدم أو تحديث state
            console.log("Instagram login successful:", data);
          } else {
            setStatus("error");
            setError(data.message || "Authentication failed");
          }
        })
        .catch((err) => {
          setStatus("error");
          setError("Network error occurred");
          console.error("Instagram callback error:", err);
        });
    }
  }, [searchParams]);

  if (status === "loading") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p className="text-gray-600">جاري معالجة تسجيل الدخول...</p>
        </div>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="text-red-500 text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">خطأ في تسجيل الدخول</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <button
            onClick={() => window.location.href = "/"}
            className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-2 rounded-lg transition-colors"
          >
            العودة للصفحة الرئيسية
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <div className="text-green-500 text-6xl mb-4">✅</div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">تم تسجيل الدخول بنجاح!</h2>
        <p className="text-gray-600 mb-4">تم ربط حساب Instagram بنجاح</p>
        <button
          onClick={() => window.location.href = "/"}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition-colors"
        >
          المتابعة
        </button>
      </div>
    </div>
  );
};

export default InstagramCallback;

