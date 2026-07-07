export class Pool<T> {
  private items: T[] = [];
  private factory: () => T;

  constructor(factory: () => T, initial = 0) {
    this.factory = factory;
    for (let i = 0; i < initial; i++) this.items.push(this.factory());
  }

  acquire(): T {
    return this.items.pop() ?? this.factory();
  }

  release(item: T) {
    this.items.push(item);
  }
}
