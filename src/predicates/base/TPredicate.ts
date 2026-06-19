export type TPredicate<
  TPredicateValue = unknown,
  TPredicateName extends EPredicateIdentifier = EPredicateIdentifier,
> = {
  [key in TPredicateName]?: TPredicateValue;
};

export type Primitives = string | number | undefined | boolean | bigint;

export type EPredicateIdentifier =
  | "empty"
  | keyof PredicateMatcher.CustomPredicateTypes;

type CustomPredicateUnion<T> = {
  [K in keyof PredicateMatcher.CustomPredicateTypes<T>]: {
    [P in K]: PredicateMatcher.CustomPredicateTypes<T>[K];
  };
}[keyof PredicateMatcher.CustomPredicateTypes<T>];

export type TUnionPredicate<T> = CustomPredicateUnion<T>;

export type TObjectCondition<T> = {
  [P in TPathAccessor<T>]?: PathValue<T, P>;
};

export type PathValue<
  T,
  P extends string,
> = P extends `${infer K}.${infer Rest}`
  ? K extends keyof T
    ? PathValue<T[K], Rest>
    : K extends `[${TArrayIndex}]`
      ? T extends readonly (infer U)[]
        ? PathValue<U, Rest>
        : never
      : never
  : P extends keyof T
    ? T[P]
    : P extends `[${TArrayIndex}]`
      ? T extends readonly (infer U)[]
        ? U
        : never
      : never;

export type TArrayIndex = number | "$last" | "$first";

type TArrayAccessor = `[${TArrayIndex}]`;

export type TPathAccessor<T> = T extends Function
  ? never
  : T extends readonly (infer U)[]
    ? TArrayAccessor | `${TArrayAccessor}.${TPathAccessor<U>}`
    : T extends object
      ? {
          [K in keyof T & string]: T[K] extends readonly (infer U)[]
            ?
                | K
                | `${K}.${TArrayAccessor}`
                | `${K}.${TArrayAccessor}.${TPathAccessor<U>}`
            : T[K] extends object
              ? K | `${K}.${TPathAccessor<T[K]>}`
              : K;
        }[keyof T & string]
      : never;
