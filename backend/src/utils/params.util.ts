import { Request } from "express";

/** Express 5 types path params as string | string[]. Ours are always one string. */
export function getParam(request: Request, name: string): string {
  const value = request.params[name];
  return Array.isArray(value) ? value[0] : value;
}

/** Share routes name the param either `shareId` or `id`. */
export function getShareId(request: Request): string {
  return Object.prototype.hasOwnProperty.call(request.params, "shareId")
    ? getParam(request, "shareId")
    : getParam(request, "id");
}
