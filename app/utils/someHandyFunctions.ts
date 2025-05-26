export const isImageUrlValid = (url:string) => (url.match(/\.(jpeg|jpg|gif|png)$/) != null);

export const debounce = <T extends (...args: any[]) => any>(func: T, delay: number): (...args: Parameters<T>) => void => {
  let clearTimer: NodeJS.Timeout;
  return function (...args: Parameters<T>): void {
    // eslint-disable-next-line @typescript-eslint/no-this-alias
    const context = this;
    clearTimeout(clearTimer);
    clearTimer = setTimeout(() => func.apply(context, args), delay);
  };
};