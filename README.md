# SMT — מערכת פנימית לניהול הסעות לילדים עם צרכים מיוחדים

## מהות
SMT היא מערכת פנימית לצוות התפעול. אין אפליקציה לנהגים בשלב ראשון. היעד הוא להחליף דפים ושיחות לממשק מסודר, בעברית ימין־לשמאל, עם זרימות עבודה יומיות פשוטות וברורות.

## עקרונות
- **ילד במרכז**: כל הישויות תלויות בילד.  
- **פשטות לפני עומק**: מתחילים ב־CRUD נקי, מוסיפים אוטומציות רק אחרי שיש דאטה.  
- **RTL מלא**: ממשק בעברית, סיידבר מימין, תוכן משמאל.  
- **שדות מתקדמים**: נתונים לא יומיומיים ורגישים מסתתרים ב־Accordion סגור.  
- **ללא Auth בשלב ראשון**: נוסיף בהמשך אחרי MVP יציב.  
- **נהגים**: נוסף ממשק UI מלא. אינטגרציה עם DB תבוא בשלבים מאוחרים יותר.

## טכנולוגיות
- Frontend: Next.js 14 (App Router) + TypeScript + Tailwind + shadcn/ui בהמשך.  
- נתונים: Supabase דרך MCP של Cursor.  
- תשתית שינויי סכימה: `advanced_json` לכל ישות כדי להימנע ממיגרציות כבדות מוקדם.

## כללי RTL קבועים
- בכל קובץ Layout עליון: `<html dir="rtl" lang="he">`.  
- Sidebar קבוע מימין במסכים רחבים.  
- טפסים בעמודה אחת, מרווחי שדות נדיבים.  
- בטבלאות מציגים רק שדות יומיומיים. שדות רגישים לא מוצגים בטבלאות.

## ישויות נתונים V1
- **Children**: first_name, last_name, gender, phone, home_address, notes_sensitive, advanced_json.  
  - `advanced_json`: { birth_year, disability_notes, school_id?, escort_id?, guardians? }  
- **Guardians**: first_name, last_name, relation_type, phones[], address, advanced_json.  
- **Escorts**: first_name, last_name, phone.  
- **Institutions**: name, type, letter_code, address, phone, subtype, contacts[].  
- **Supervisors**: first_name, last_name, phone_mobile, phone_office, email, area, authority.  
- **Drivers (נהגים)**: first_name, last_name, phone, phone_secondary, vehicle_type, vehicle_number, is_active, license_expiry, preferred_area, notes.  
  - UI בלבד בשלב זה. אינטגרציה עם DB תתווסף בשלבים הבאים.
- **Assignments**: date, slot (בוקר/צהריים), child_id, driver_name, pickup_time, dropoff_time, pickup_point, dropoff_point, status, notes.

> שדות רגישים: `notes_sensitive`, `advanced_json.disability_notes`. לא מוצגים בטבלאות.

## מסכים עיקריים ל־MVP
- דף בית קצר.  
- ילדים: רשימה + יצירה/עריכה.  
- הורים, מלווים, מוסדות, מפקחים: Placeholder בשלב מוקדם.  
- נהגים: רשימה + יצירה (UI בלבד, `/drivers`, `/drivers/new`). שדות: פרופיל, רכב, סטטוס פעיל, שדות מתקדמים.  
- שיבוצים: תצוגת יום עם ברירת מחדל "היום" וטוגל "מחר".  
- "נשאר": יתווסף אחרי שיש ילדים ושיבוצים.

## כללי עבודה עם Cursor Agent
- מדברים בשפה פשוטה. מבקשים שה־Agent יחשוב, לא רק יבצע.  
- אין שמירה או דחיפה לגיטהאב ללא הוראה מפורשת “commit” או “push”.  
- שימוש ב־MCP של Supabase לכל בדיקת חיבור, יצירת טבלאות וקריאות DB.  
- בכל שלב להדפיס למסוף: מה השתנה, אילו קבצים נוספו, אילו מסלולים קיימים.

## שלבי בנייה והקריטריונים
1) **Step 0 — Bootstrap**  
   - פרויקט נקי רץ, RTL מלא, דף בית “SMT”, `/api/health`.  
   - MCP מזהה את Supabase ומחזיר פרטי פרויקט.  
2) **Step 1 — Shell RTL**  
   - Layout כללי, סיידבר מימין, עמודים ריקים לכל ישות, טפסי Placeholder עם “שדות מתקדמים” סגור.  
3) **Step 2 — Children CRUD**  
   - חיבור MCP ל־Supabase, טבלת `children`, דפי רשימה/יצירה/עריכה/מחיקה אמיתיים.  
4) **Step 3 — Placeholders ליתר הישויות**  
   - טפסים בסיסיים ללא DB, רק שלד.  
5) **Step 4 — Assignments Day**  
   - קריאה אמיתית ל־DB, יצירה מהירה, מסנן “היום/מחר”.  
6) **Step 5 — “נשאר” בסיסי**  
   - מסך יומי עם כללים: כניסה כשאין שיבוץ, יציאה בעת יצירת שיבוץ, עדיפות, “העבר למחר”.  
7) **Step 6 — Polish**  
   - Toasts, שגיאות ידידותיות, ייבוא CSV בתחילת שנה, הכנה ל־Auth.

## Git
- אין קומיט/פוש אוטומטי.  
- ענפים לפי שלבים: `feat/step-0-bootstrap`, `feat/step-1-shell`, וכן הלאה.  
- בסוף כל שלב: PR ל־main ו־Tag ייעודי.

## קבצי סביבה
- `.env.local` מקומי בלבד. לא מקומיטים.  
- ה־Agent כותב לשם את SUPABASE_URL ו־SUPABASE_ANON_KEY דרך MCP.

## אבטחה ופרטיות
- אין Auth בשלב ראשון.  
- שדות רגישים לא מוצגים ברשימות, רק בטפסים תחת “שדות מתקדמים”.
