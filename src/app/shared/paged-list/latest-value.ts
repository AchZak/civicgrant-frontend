import { linkedSignal, Resource, Signal } from '@angular/core';

// A resource drops its value as soon as it loads another one; a list keeps showing it meanwhile.
export function latestValue<T>(resource: Resource<T | undefined>): Signal<T | undefined> {
  return linkedSignal<T | undefined, T | undefined>({
    source: () => (resource.hasValue() ? resource.value() : undefined),
    computation: (value, previous) => value ?? previous?.value,
  }).asReadonly();
}
