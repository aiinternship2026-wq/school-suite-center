import { useMemo, useState, type FormEvent } from "react";
import { Hash, MessageCircle, Search, Send, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCloudState } from "@/lib/cloud-state";
import { cn } from "@/lib/utils";
import { initialConversations, initials } from "./data";

export function Chats() {
  const [conversations, setConversations] = useCloudState("workspace.conversations", initialConversations);
  const [selectedId, setSelectedId] = useState(initialConversations[0].id);
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");

  const filtered = useMemo(() => {
    const search = query.trim().toLowerCase();
    return conversations.filter((conversation) => conversation.name.toLowerCase().includes(search));
  }, [conversations, query]);
  const active = conversations.find((conversation) => conversation.id === selectedId) ?? conversations[0];

  function selectConversation(id: string) {
    setSelectedId(id);
    setConversations((all) => all.map((conversation) => conversation.id === id ? { ...conversation, unread: 0 } : conversation));
  }

  function sendMessage(event: FormEvent) {
    event.preventDefault();
    const body = draft.trim();
    if (!body || !active) return;
    const time = new Intl.DateTimeFormat("en", { hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
    setConversations((all) => all.map((conversation) => conversation.id === active.id ? {
      ...conversation,
      messages: [...conversation.messages, { id: `message-${Date.now()}`, author: "You", body, time, own: true }],
    } : conversation));
    setDraft("");
  }

  return (
    <section aria-labelledby="chats-title" className="grid overflow-hidden rounded-2xl border border-border bg-card/85 shadow-card lg:min-h-[590px] lg:grid-cols-[300px_minmax(0,1fr)]">
      <aside className="border-b border-border bg-secondary/25 p-4 lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 id="chats-title" className="text-lg font-bold">Chats</h2>
            <p className="text-xs text-muted-foreground">Team and direct conversations</p>
          </div>
          <span className="grid size-9 place-items-center rounded-xl bg-primary/10 text-primary"><MessageCircle className="size-4" /></span>
        </div>
        <label className="mt-4 flex h-10 items-center gap-2 rounded-xl border border-input bg-background px-3 focus-within:ring-1 focus-within:ring-ring">
          <Search className="size-4 text-muted-foreground" />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search conversations" aria-label="Search conversations" className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground" />
        </label>
        <div className="mt-3 grid max-h-56 gap-1 overflow-y-auto lg:max-h-[450px]">
          {filtered.map((conversation) => {
            const lastMessage = conversation.messages[conversation.messages.length - 1];
            return (
              <button key={conversation.id} type="button" onClick={() => selectConversation(conversation.id)} className={cn("flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors", active?.id === conversation.id ? "bg-primary/10 ring-1 ring-primary/20" : "hover:bg-accent")}>
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-xs font-bold text-primary">{initials(conversation.name)}</span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="truncate text-sm font-semibold">{conversation.name}</span>
                    {conversation.unread > 0 && <span className="grid size-5 shrink-0 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">{conversation.unread}</span>}
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-muted-foreground">{lastMessage?.body ?? "No messages yet"}</span>
                </span>
              </button>
            );
          })}
          {filtered.length === 0 && <p className="p-5 text-center text-sm text-muted-foreground">No conversations found.</p>}
        </div>
      </aside>

      {active ? (
        <div className="flex min-h-[520px] min-w-0 flex-col lg:min-h-[590px]">
          <div className="flex items-center gap-3 border-b border-border px-4 py-4 sm:px-5">
            <span className="grid size-10 place-items-center rounded-xl bg-primary text-xs font-bold text-primary-foreground">{initials(active.name)}</span>
            <div className="min-w-0 flex-1">
              <h3 className="truncate font-bold">{active.name}</h3>
              <p className="truncate text-xs text-muted-foreground">{active.description}</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-xs text-muted-foreground"><Users className="size-3.5" />{active.members}</span>
          </div>
          <div aria-live="polite" className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
            <div className="flex items-center gap-2 text-xs text-muted-foreground"><Hash className="size-3.5" /> Conversation history saved in this browser</div>
            {active.messages.map((message) => (
              <div key={message.id} className={cn("flex gap-2.5", message.own && "justify-end")}>
                {!message.own && <span className="grid size-8 shrink-0 place-items-center rounded-full bg-secondary text-[10px] font-bold">{initials(message.author)}</span>}
                <div className={cn("max-w-[82%] sm:max-w-[70%]", message.own && "text-right")}>
                  {!message.own && <p className="mb-1 text-xs font-semibold">{message.author}</p>}
                  <div className={cn("rounded-2xl px-4 py-2.5 text-left text-sm leading-relaxed", message.own ? "rounded-br-md bg-primary text-primary-foreground" : "rounded-bl-md bg-secondary text-secondary-foreground")}>{message.body}</div>
                  <p className="mt-1 text-[11px] text-muted-foreground">{message.time}</p>
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={sendMessage} className="flex items-end gap-2 border-t border-border p-4">
            <Input value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={1000} placeholder={`Message ${active.name}`} aria-label={`Message ${active.name}`} className="h-11 rounded-xl" />
            <Button type="submit" size="icon" disabled={!draft.trim()} aria-label="Send message" className="size-11 shrink-0 rounded-xl"><Send className="size-4" /></Button>
          </form>
        </div>
      ) : <p className="p-8 text-sm text-muted-foreground">No conversation selected.</p>}
    </section>
  );
}
