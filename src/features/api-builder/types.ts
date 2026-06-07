export type HttpMethod = "GET" | "POST";

export type CodeTarget = "fetch" | "curl" | "next";

export type ApiBuilderState = {
  method: HttpMethod;
  route: string;
  responseBody: string;
  codeTarget: CodeTarget;
};

export type JsonValidationResult =
  | {
      valid: true;
      parsed: unknown;
      formatted: string;
    }
  | {
      valid: false;
      message: string;
    };
