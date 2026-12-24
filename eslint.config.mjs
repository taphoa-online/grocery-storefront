import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

// Chữ cái có dấu riêng của tiếng Việt, và dấu tách rời (NFD, hay gặp khi dán từ macOS).
// Chuỗi chứa một trong các ký tự này coi là chữ giao diện.
const VI = "àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ";
const VI_CHARS = `[${VI}${VI.toUpperCase()}\\u0300-\\u036f]`;
const NO_VI_MESSAGE =
  "Không viết chữ giao diện thẳng trong code: đưa vào src/locales/vi.ts rồi dùng t.xxx.";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    // Chặn chữ tiếng Việt viết thẳng (JSX, chuỗi, template). Comment không bị chặn.
    // Giới hạn: chữ không dấu ("Luu") lọt qua — để code review bắt.
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/locales/**", "src/**/*.test.{ts,tsx}", "src/test/**"],
    rules: {
      "no-restricted-syntax": [
        "error",
        { selector: `JSXText[value=/${VI_CHARS}/]`, message: NO_VI_MESSAGE },
        { selector: `Literal[value=/${VI_CHARS}/]`, message: NO_VI_MESSAGE },
        { selector: `TemplateElement[value.raw=/${VI_CHARS}/]`, message: NO_VI_MESSAGE },
      ],
    },
  },
]);

export default eslintConfig;
