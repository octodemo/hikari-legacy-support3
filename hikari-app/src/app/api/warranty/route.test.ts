import { describe, it, expect } from "vitest";
import { POST } from "./route";

function createRequest(data: unknown) {
  return new Request("http://localhost/api/warranty", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

describe("POST /api/warranty", () => {
  it("登録済みシリアル番号で製品情報を返す", async () => {
    const req = createRequest({ serialNumber: "SN-2005-00142" });

    const res = await POST(req as never);
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.found).toBe(true);
    expect(body.registration.productName).toBe("CRYSTA LC-32LE600E");
  });

  it("未登録のシリアル番号でfound:falseを返す", async () => {
    const req = createRequest({ serialNumber: "SN-9999-99999" });

    const res = await POST(req as never);
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.found).toBe(false);
  });

  it("空のシリアル番号で400を返す", async () => {
    const req = createRequest({ serialNumber: "" });

    const res = await POST(req as never);
    expect(res.status).toBe(400);
  });
});
