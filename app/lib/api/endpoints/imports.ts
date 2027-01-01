import { authedEndpoint } from "../builder";
import {
  ImportJsonRequestSchema,
  ImportJsonResponseSchema,
  ImportPhpRequestSchema,
  ImportPhpResponseSchema,
  type ImportJsonRequest,
  type ImportPhpRequest,
  ImportPoRequestSchema,
  ImportPoResponseSchema,
  type ImportPoRequest,
  ImportZipRequestSchema,
  ImportZipResponseSchema,
  type ImportZipRequest,
} from "../schemas/parlance/v1/ImportSchema";

// Large files take the server a while, so an import waits as long as the server
// may take to answer: its write timeout, 120 s.
const importTimeout = 120_000;

export const imports = {
  po: authedEndpoint.mutate(
    (data: ImportPoRequest) => ({
      method: "post",
      url: "/parlance.v1.ImportService/ImportPo",
      json: data,
      timeout: importTimeout,
    }),
    { input: ImportPoRequestSchema, output: ImportPoResponseSchema },
  ),
  json: authedEndpoint.mutate(
    (data: ImportJsonRequest) => ({
      method: "post",
      url: "/parlance.v1.ImportService/ImportJson",
      json: data,
      timeout: importTimeout,
    }),
    { input: ImportJsonRequestSchema, output: ImportJsonResponseSchema },
  ),
  php: authedEndpoint.mutate(
    (data: ImportPhpRequest) => ({
      method: "post",
      url: "/parlance.v1.ImportService/ImportPhp",
      json: data,
      timeout: importTimeout,
    }),
    { input: ImportPhpRequestSchema, output: ImportPhpResponseSchema },
  ),
  importZip: authedEndpoint.mutate(
    (data: ImportZipRequest) => ({
      method: "post",
      url: "/parlance.v1.ImportService/ImportZip",
      json: data,
      timeout: importTimeout,
    }),
    { input: ImportZipRequestSchema, output: ImportZipResponseSchema },
  ),
};
