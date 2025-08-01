export class ConfigTransformError extends Error {
  public static readonly Code = 'CONFIG_TRANSFORM_FAIL';

  constructor(
    private readonly details: {
      readonly key: string;
      readonly reason: unknown;
    },
  ) {
    super();
  }

  public get name(): string {
    return ConfigTransformError.Code;
  }

  public get message(): string {
    return `Failed to transform env "${this.details.key}": ${this.details.reason}`;
  }
}
