# 🚀 UniOps Frontend (React + Vite)

هذا هو الجزء الخاص بواجهة المستخدم (Frontend) لمشروع UniOps. تم بناء المشروع باستخدام **React** و **Vite** لضمان أفضل أداء وتجربة تطوير سريعة.  
تم فصل هذا المشروع بنجاح من بيئة Replit Monorepo ليعمل كبيئة تطوير محلية (Local Environment) مستقلة.

---

## 🛠️ المتطلبات الأساسية (Prerequisites)

قبل البدء، تأكد من تثبيت البرامج التالية على جهازك:

- **Node.js** (يفضل الإصدار 18 أو أحدث)
- **npm** أو **yarn**
- **Git**

---

## ⚙️ التثبيت والتشغيل (Installation & Setup)

### 1. سحب المشروع (Clone the repository)
```bash
git clone <REPO_URL>
cd UniOps
```

### 2. تثبيت الحزم (Install dependencies)
```bash
npm install
```

### 3. تشغيل خادم التطوير (Start development server)
```bash
npm run dev
```

بعد تشغيل الأمر، افتح الرابط:
👉 http://localhost:5173

---

## ⚠️ Troubleshooting

### ❌ مشكلة Path Aliases

**Error:**
```
ERROR: @workspace/api-client-react is missing
```

**الحل:**

📌 vite.config.ts
```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
});
```

📌 tsconfig.json
```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

---

### ❌ مشكلة Tailwind + PostCSS

**Error:**
```
Unknown word "use strict"
```

**الحل:**

### 1. إنشاء ملفات الإعداد
```bash
npx tailwindcss init -p
```

### 2. تحديث tailwind.config.js
```js
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

### 3. تحديث src/index.css
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

---

## 🎯 Notes

- تأكد من تشغيل Node.js version حديث
- يفضل استخدام npm clean install عند وجود مشاكل
- تأكد من عدم وجود إعدادات Monorepo قديمة

---

## 💡 Author

UniOps Team
