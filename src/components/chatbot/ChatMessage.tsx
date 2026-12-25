"use client";

/* eslint-disable @typescript-eslint/no-unused-vars -- the `node` prop of markdown
   elements is intentionally destructured out so it is never forwarded to the DOM */
import type { ChatMessage } from "./chatbot.types";
import { User, Bot, Clock } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Components } from "react-markdown";

interface ChatMessageProps {
  message: ChatMessage;
  avatarColor : string
}

/**
 * Only allow safe URL protocols in rendered links.
 * Blocks `javascript:`, `data:`, `vbscript:` and any other exotic scheme,
 * while allowing http(s), mailto, tel and relative/anchor links.
 */
function isSafeUrl(url: string): boolean {
  const value = url.trim().toLowerCase();
  if (/^(https?|mailto|tel|xmpp):/.test(value)) return true;
  // Any other explicit scheme (javascript:, data:, vbscript:, ...) is unsafe
  if (/^[a-z][a-z0-9+.-]*:/.test(value)) return false;
  // Relative paths, in-page anchors and protocol-relative URLs
  return true;
}

/**
 * Markdown component map: styles AI (assistant) markdown output so it matches
 * the existing chatbot design, in both light and dark themes.
 * Raw HTML is never rendered (react-markdown does not enable rehype-raw).
 */
const markdownComponents: Components = {
  h1: ({ node: _n1, ...props }) => (
    <h1
      className="mt-4 mb-2 text-lg font-bold leading-snug break-words text-foreground dark:text-gray-100"
      {...props}
    />
  ),
  h2: ({ node: _n2, ...props }) => (
    <h2
      className="mt-3.5 mb-2 text-base font-bold leading-snug break-words text-foreground dark:text-gray-100"
      {...props}
    />
  ),
  h3: ({ node: _n3, ...props }) => (
    <h3
      className="mt-3 mb-1.5 text-[15px] font-semibold leading-snug break-words text-foreground dark:text-gray-100"
      {...props}
    />
  ),
  h4: ({ node: _n4, ...props }) => (
    <h4
      className="mt-2.5 mb-1.5 text-sm font-semibold leading-snug break-words text-foreground dark:text-gray-100"
      {...props}
    />
  ),
  h5: ({ node: _n5, ...props }) => (
    <h5
      className="mt-2 mb-1 text-xs font-semibold uppercase tracking-wide break-words text-foreground/80 dark:text-gray-300"
      {...props}
    />
  ),
  h6: ({ node: _n6, ...props }) => (
    <h6
      className="mt-2 mb-1 text-xs font-semibold break-words text-muted-foreground dark:text-muted-foreground/70"
      {...props}
    />
  ),
  p: ({ node: _np, ...props }) => (
    <p className="my-2 break-words first:mt-0 last:mb-0" {...props} />
  ),
  strong: ({ node: _ns, ...props }) => (
    <strong className="font-bold text-foreground dark:text-gray-100" {...props} />
  ),
  em: ({ node: _ne, ...props }) => <em className="italic" {...props} />,
  del: ({ node: _nd, ...props }) => (
    <del className="line-through text-muted-foreground dark:text-muted-foreground/70" {...props} />
  ),
  ul: ({ node: _nu, ...props }) => (
    <ul
      className="my-2 list-outside list-disc space-y-1 pl-5 marker:text-muted-foreground/70 dark:marker:text-muted-foreground"
      {...props}
    />
  ),
  ol: ({ node: _no, ...props }) => (
    <ol
      className="my-2 list-outside list-decimal space-y-1 pl-5 marker:font-medium marker:text-muted-foreground dark:marker:text-muted-foreground/70"
      {...props}
    />
  ),
  li: ({ node: _nl, ...props }) => (
    <li
      className="break-words pl-0.5 [&>ol]:mt-1 [&>ul]:mt-1"
      {...props}
    />
  ),
  a: ({ node: _na, href, children, ...props }) => {
    const url = (href ?? "").trim();
    // Empty href means react-markdown's default urlTransform already
    // blocked an unsafe protocol (e.g. `javascript:`) — render as plain text.
    if (!url || !isSafeUrl(url)) {
      return (
        <span className="break-words text-muted-foreground dark:text-muted-foreground/70">
          {children}
        </span>
      );
    }
    const isExternal = /^https?:/i.test(url.trim());
    return (
      <a
        href={url}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="font-medium break-words text-[#117A66] underline underline-offset-2 hover:no-underline dark:text-[#4ecdc4]"
        {...props}
      >
        {children}
      </a>
    );
  },
  code: ({ node: _nc, className, children, ...props }) => {
    // Inside a <pre> block this gets overridden by the pre styles below;
    // here we only style standalone (inline) code.
    return (
      <code
        className={`rounded bg-muted px-1.5 py-0.5 font-mono text-[0.85em] break-words text-rose-700 dark:bg-gray-800 dark:text-rose-300 ${
          className ?? ""
        }`}
        {...props}
      >
        {children}
      </code>
    );
  },
  pre: ({ node: _npre, children, ...props }) => (
    <pre
      className="my-2 overflow-x-auto rounded-lg border border-border bg-muted p-3 text-xs leading-relaxed text-foreground dark:border-gray-700 dark:bg-gray-950 dark:text-gray-200 [&_code]:rounded-none [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-inherit [&_code]:whitespace-pre [&_code]:break-normal"
      {...props}
    >
      {children}
    </pre>
  ),
  blockquote: ({ node: _nb, children, ...props }) => (
    <blockquote
      className="my-2 border-l-4 border-[#117A66]/40 py-0.5 pr-2 pl-3 text-muted-foreground italic dark:border-[#117A66]/60 dark:text-gray-300 [&_p]:my-1"
      {...props}
    >
      {children}
    </blockquote>
  ),
  hr: ({ node: _nhr, ...props }) => (
    <hr className="my-3 border-border dark:border-gray-700" {...props} />
  ),
  table: ({ node: _nt, children, ...props }) => (
    <div className="my-2 overflow-x-auto rounded-lg border border-border dark:border-gray-700">
      <table
        className="w-full min-w-full border-collapse text-xs"
        {...props}
      >
        {children}
      </table>
    </div>
  ),
  thead: ({ node: _nth, ...props }) => (
    <thead className="bg-muted dark:bg-gray-800" {...props} />
  ),
  tr: ({ node: _ntr, ...props }) => <tr {...props} />,
  th: ({ node: _nth2, ...props }) => (
    <th
      className="border-b border-border px-3 py-2 text-left font-semibold break-words text-foreground dark:border-gray-700 dark:text-gray-100"
      {...props}
    />
  ),
  td: ({ node: _ntd, ...props }) => (
    <td
      className="border-b border-border/70 px-3 py-2 align-top break-words text-foreground/80 dark:border-gray-700 dark:text-gray-300"
      {...props}
    />
  ),
  input: ({ node: _ni, ...props }) => (
    <input className="mr-1.5 align-middle accent-[#117A66]" {...props} />
  ),
};

export function ChatMessage({ message , avatarColor}: ChatMessageProps) {
  const isUser = message.role === "user";
  const isAssistant = message.role === "assistant";

  return (
    <div
      className={`flex ${isUser ? "flex-row-reverse" : "flex-row"} gap-3 mb-4`}
    >
      {/* Avatar */}
      {!isUser && (
        <div className={`${avatarColor} w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0`}>
          <Bot size={16} />
        </div>
      )}

      {/* Message bubble */}
      <div className="flex gap-3">
        <div
          className={`max-w-[80%] rounded-2xl p-3 break-words ${
            isUser
              ? "bg-[#117A66] text-white ml-auto"
              : "bg-muted border border-border text-foreground dark:bg-gray-900 dark:border-gray-700 dark:text-gray-100"
          }`}
        >
          <div
            className={`flex items-center gap-1 text-xs ${isUser ? "text-gray-300" : "text-muted-foreground dark:text-muted-foreground/70"} mb-1"`}
          >
            {isUser ? "You" : "Assistant"}
            <Clock size={10} />
            <span className="text-[10px]">
              {new Date(message.timestamp).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </span>
          </div>

          {isAssistant ? (
            /* AI responses: render Markdown (bold, headings, lists, code,
               tables, links, blockquotes, ...) instead of plain text. */
            <div className="text-sm leading-relaxed [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={markdownComponents}
                skipHtml
              >
                {message.content}
              </ReactMarkdown>
            </div>
          ) : (
            <p className="text-sm leading-relaxed whitespace-pre-wrap">
              {message.content}
            </p>
          )}
        </div>
        {/* Avatar */}
        {isUser && (
          <div className="w-8 h-8 rounded-full bg-[#117A66] flex items-center justify-center text-white flex-shrink-0">
            <User size={16} />
          </div>
        )}
      </div>
    </div>
  );
}
