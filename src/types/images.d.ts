declare module '*.jpg' {
  const value: string | { src: string; width?: number; height?: number; format?: string };
  export default value;
}

declare module '*.jpeg' {
  const value: string | { src: string; width?: number; height?: number; format?: string };
  export default value;
}

declare module '*.png' {
  const value: string | { src: string; width?: number; height?: number; format?: string };
  export default value;
}

declare module '*.gif';

declare module '*.jfif';
