import { NotFoundException } from "@nestjs/common";
import { LocalFileService } from "./local.service";

describe("LocalFileService share scoping", () => {
  const findFirst = jest.fn();
  const prisma: any = { file: { findFirst } };
  const service = new LocalFileService(prisma, {} as any);

  beforeEach(() => findFirst.mockReset());

  it("get() looks the file up inside the authorised share", async () => {
    findFirst.mockResolvedValue(null);
    await expect(service.get("shareA", "file-of-B")).rejects.toThrow(
      NotFoundException,
    );
    expect(findFirst).toHaveBeenCalledWith({
      where: { id: "file-of-B", shareId: "shareA" },
    });
  });

  it("remove() looks the file up inside the authorised share", async () => {
    findFirst.mockResolvedValue(null);
    await expect(service.remove("shareA", "file-of-B")).rejects.toThrow(
      NotFoundException,
    );
    expect(findFirst).toHaveBeenCalledWith({
      where: { id: "file-of-B", shareId: "shareA" },
    });
  });
});
