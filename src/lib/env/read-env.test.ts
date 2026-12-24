import { describe, expect, it } from "vitest"

import { readEnv } from "@/lib/env/read-env"
import { t } from "@/locales"

const read = (value?: string) => readEnv({ API_BASE_URL: value }, t.env)

describe("readEnv", () => {
  it.each([
    ["http://localhost:8080", "http://localhost:8080"],
    ["http://localhost:8080/", "http://localhost:8080"],
    ["  https://api.example.com  ", "https://api.example.com"],
    ["https://api.example.com:443", "https://api.example.com"],
  ])("%j → %s", (value, apiBaseUrl) => {
    expect(read(value)).toEqual({ apiBaseUrl })
  })

  it.each([[undefined], [""], ["   "]])("%j → báo thiếu", (value) => {
    expect(() => read(value)).toThrow(t.env.missing("API_BASE_URL"))
  })

  it.each([
    "/api",
    "localhost:8080",
    "ftp://localhost",
    "http://localhost:8080/api",
    "http://localhost:8080?x=1",
    "http://user:pass@localhost:8080",
    "http://",
  ])("%j → báo sai", (value) => {
    expect(() => read(value)).toThrow(t.env.invalid("API_BASE_URL"))
  })
})
