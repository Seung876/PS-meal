// App.jsx
import { useEffect, useState } from "react";

const API_KEY = "4fd2245aed554f60a3facf91ebe6e257"; // NEIS API 키
const ATPT_CODE = "J10";        // 경기교육청 코드
const SCHOOL_CODE = "7530213";  // 풍생고등학교 코드

function App() {
  const [date, setDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split("T")[0]; // yyyy-MM-dd
  });
  const [meal, setMeal] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const setToday = () => {
    const today = new Date();
    setDate(today.toISOString().split("T")[0]);
  };

  useEffect(() => {
    const formattedDate = date.replaceAll("-", ""); // yyyyMMdd

    const url =
      "https://open.neis.go.kr/hub/mealServiceDietInfo" +
      `?KEY=${API_KEY}` +
      `&Type=json` +
      `&ATPT_OFCDC_SC_CODE=${ATPT_CODE}` +
      `&SD_SCHUL_CODE=${SCHOOL_CODE}` +
      `&MLSV_YMD=${formattedDate}`;

    setLoading(true);
    setError("");
    setMeal("");

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        console.log("NEIS 응답:", data);

        if (data.RESULT) {
          setError(`${data.RESULT.CODE} - ${data.RESULT.MESSAGE}`);
          setMeal("");
          return;
        }

        if (!data.mealServiceDietInfo) {
          setError("급식 데이터(mealServiceDietInfo)가 없습니다.");
          setMeal("");
          return;
        }

        try {
          const info = data.mealServiceDietInfo[1];
          const rows = info.row;

          if (!rows || rows.length === 0) {
            setError("급식 row 데이터가 없습니다.");
            setMeal("");
            return;
          }

          const dishRaw = rows[0].DDISH_NM || "";

          const pretty = dishRaw
            .replace(/<br\/>/g, "\n")
            .replace(/<br \/>/g, "\n")
            .replace(/\([0-9.]*\)/g, "");

          setMeal(pretty.trim());
          setError("");
        } catch (e) {
          console.error(e);
          setError("급식 데이터 파싱 중 오류가 발생했습니다.");
          setMeal("");
        }
      })
      .catch((e) => {
        console.error(e);
        setError("API 호출 오류가 발생했습니다.");
        setMeal("");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [date]);

  // 스타일 객체들
  const styles = {
    app: {
  minHeight: "100vh",
  margin: 0,
      padding: "24px",
      paddingTop: "20px",   // ← 이거만 수정! 지금보다 약 80px 위로 올라옴
      boxSizing: "border-box",
      fontFamily:
        "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      background:
        "linear-gradient(135deg, #A8C5FF 0%, #F5F7FF 40%, #FFE1F0 100%)",
      display: "flex",
      alignItems: "flex-start",   // ✔ 위쪽 정렬
      justifyContent: "center",
    },

    card: {
      width: "100%",
      maxWidth: "520px",
      background: "rgba(255, 255, 255, 0.9)",
      borderRadius: "18px",
      padding: "22px 24px 18px",
      boxShadow: "0 18px 40px rgba(15, 23, 42, 0.18)",
      backdropFilter: "blur(12px)",
    },
    headerRow: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: "10px",
    },
    titleLeft: {
      display: "flex",
      alignItems: "center",
      gap: "8px",
    },
    emojiBadge: {
      width: "32px",
      height: "32px",
      borderRadius: "999px",
      background: "#fef3c7",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "18px",
    },
    title: {
      margin: 0,
      fontSize: "20px",
      fontWeight: 700,
      color: "#111827",
    },
    subtitle: {
      margin: 0,
      fontSize: "12px",
      color: "#6b7280",
    },
    tag: {
      padding: "4px 10px",
      borderRadius: "999px",
      background: "#eff6ff",
      fontSize: "11px",
      color: "#1d4ed8",
      fontWeight: 600,
      border: "1px solid #bfdbfe",
    },
    sectionLabel: {
      fontSize: "12px",
      fontWeight: 600,
      color: "#6b7280",
      marginBottom: "6px",
      marginTop: "10px",
    },
    dateRow: {
      display: "flex",
      gap: "8px",
      alignItems: "center",
      marginBottom: "10px",
    },
    dateInput: {
      flex: 1,
      padding: "8px 10px",
      borderRadius: "10px",
      border: "1px solid #d1d5db",
      fontSize: "13px",
      outline: "none",
      transition: "all 0.15s ease",
    },
    todayButton: {
      padding: "8px 10px",
      borderRadius: "10px",
      border: "none",
      fontSize: "12px",
      fontWeight: 600,
      background: "#3b82f6",
      color: "#ffffff",
      cursor: "pointer",
      whiteSpace: "nowrap",
    },
    statusRow: {
      minHeight: "24px",
      marginBottom: "8px",
      fontSize: "12px",
      display: "flex",
      alignItems: "center",
      gap: "6px",
      color: "#6b7280",
    },
    spinnerDot: {
      width: "8px",
      height: "8px",
      borderRadius: "999px",
      background: "#3b82f6",
      animation: "pulse 1s infinite alternate",
    },
    errorBox: {
      marginBottom: "10px",
      padding: "10px 11px",
      borderRadius: "10px",
      background: "#fef2f2",
      border: "1px solid #fecaca",
      fontSize: "12px",
      color: "#b91c1c",
      whiteSpace: "pre-wrap",
      display: "flex",
      alignItems: "flex-start",
      gap: "6px",
    },
    errorIcon: {
      marginTop: "2px",
      fontSize: "14px",
    },
    mealCard: {
      marginTop: "8px",
      padding: "14px 14px 12px",
      borderRadius: "14px",
      background: "#f9fafb",
      border: "1px solid #e5e7eb",
    },
    mealHeaderRow: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "6px",
    },
    mealTitle: {
      fontSize: "13px",
      fontWeight: 600,
      color: "#374151",
    },
    mealDateText: {
      fontSize: "11px",
      color: "#6b7280",
    },
    mealText: {
      margin: 0,
      whiteSpace: "pre-wrap",
      fontSize: "14px",
      color: "#111827",
      lineHeight: 1.5,
    },
    emptyText: {
      margin: 0,
      whiteSpace: "pre-wrap",
      fontSize: "13px",
      color: "#9ca3af",
    },
    footer: {
      marginTop: "14px",
      textAlign: "right",
      fontSize: "10px",
      color: "#9ca3af",
    },
  };

  // 날짜 예쁘게 표시용 (YYYY-MM-DD → YYYY.MM.DD)
  const prettyDate = date.replaceAll("-", ".");

  return (
    <div style={styles.app}>
      {/* 간단한 애니메이션용 keyframes (Spinner dot) */}
      <style>
        {`
          @keyframes pulse {
            from { transform: scale(0.9); opacity: 0.5; }
            to { transform: scale(1.1); opacity: 1; }
          }
          input[type="date"]:focus {
            outline: none;
            border-color: #3b82f6 !important;
            box-shadow: 0 0 0 1px rgba(59,130,246,0.2);
          }
          button:active {
            transform: translateY(1px);
          }
        `}
      </style>

      <div style={styles.card}>
        {/* 상단 헤더 */}
        <div style={styles.headerRow}>
          <div style={styles.titleLeft}>
            <div style={styles.emojiBadge}>🍽️</div>
            <div>
              <h1 style={styles.title}>풍생고 급식 조회</h1>
              <p style={styles.subtitle}>NEIS 급식 OPEN API · 경기교육청</p>
            </div>
          </div>
          <span style={styles.tag}>FSP Highschool</span>
        </div>

        {/* 날짜 선택 */}
        <div>
          <div style={styles.sectionLabel}>급식 날짜</div>
          <div style={styles.dateRow}>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              style={styles.dateInput}
            />
            <button type="button" onClick={setToday} style={styles.todayButton}>
              오늘
            </button>
          </div>
        </div>

        {/* 상태/로딩 표시 */}
        <div style={styles.statusRow}>
          {loading && (
            <>
              <div style={styles.spinnerDot} />
              <span>급식 정보를 불러오는 중입니다...</span>
            </>
          )}
          {!loading && !error && !meal && (
            <span>날짜를 선택하면 해당 일자의 급식 정보를 보여줍니다.</span>
          )}
        </div>

        {/* 에러 박스 */}
        {error && (
          <div style={styles.errorBox}>
            <span style={styles.errorIcon}>⚠️</span>
            <span>에러: {error}</span>
          </div>
        )}

        {/* 급식 카드 */}
        <div style={styles.mealCard}>
          <div style={styles.mealHeaderRow}>
            <div style={styles.mealTitle}>급식 메뉴</div>
            <div style={styles.mealDateText}>{prettyDate}</div>
          </div>
          {meal ? (
            <pre style={styles.mealText}>{meal}</pre>
          ) : (
            !loading && (
              <p style={styles.emptyText}>
                {error
                  ? "오류로 인해 급식 정보를 가져오지 못했습니다."
                  : "해당 날짜의 급식 정보가 없습니다."}
              </p>
            )
          )}
        </div>

        <div style={styles.footer}>데이터 출처: NEIS 교육정보 OPEN API</div>
      </div>
    </div>
  );
}

export default App;
