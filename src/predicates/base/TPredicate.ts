export type TPredicate<
  TPredicateValue = unknown,
  TPredicateName extends EPredicateIdentifier = EPredicateIdentifier,
> = {
  [key in TPredicateName]?: TPredicateValue;
};

export type Primitives = string | number | undefined | boolean | bigint;

export enum EPredicateIdentifier {
  EQUAL = "equal",
  AND = "and",
  LESS_THAN = "lessThan",
}

// export type TPrimitiveTypeCondition<
//   TPredicateName extends EPredicateIdentifier,
//   T,
// > = {
//   [key in TPredicateName]: T;
// };

// export type TReferenceTypeCondition<
//   TPredicateName extends EPredicateIdentifier,
//   T,
// > = {
//   [key in TPredicateName]: {
//     [P in TPathAccessor<T>]?: PathValue<T, P>;
//   };
// };

export type TObjectCondition<T> = {
  [P in TPathAccessor<T>]?: PathValue<T, P>;
};

// export type TLeafTypeCondition<T> =
//   // Handle arrays first
//   T extends readonly (infer U)[]
//     ? { [P in TPathAccessor<T>]?: PathValue<T, P> }
//     : // Handle objects (but exclude built-ins)
//       T extends object
//       ? T extends string | number | boolean | Function | Date | RegExp
//         ? T
//         : { [P in TPathAccessor<T>]?: PathValue<T, P> }
//       : // Handle primitives
//         T;

// export type TCombiningTypeCondition<
//   TPredicateName extends EPredicateIdentifier,
//   T,
// > = {
//   [key in TPredicateName]: TPredicate<T>[];
// };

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
