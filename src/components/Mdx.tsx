import { MDXRemote } from "next-mdx-remote/rsc";
import { Diagram } from "./Diagram";
import { Todo } from "./Todo";

// แปลง [TODO: ...] ในไฟล์ MDX ให้แสดงเป็นแถบสีเหลืองเหมือนส่วนอื่นของเว็บ
const markTodos = (s: string) => s.replace(/\[TODO:\s*([^\]]+)\]/g, (_, x: string) => `<Todo>${x}</Todo>`);

export function Mdx({ source }: { source: string }) {
  return (
    <div className="prose prose-invert max-w-3xl prose-headings:font-bold prose-a:text-accent">
      <MDXRemote source={markTodos(source)} components={{ Todo, Diagram }} />
    </div>
  );
}
