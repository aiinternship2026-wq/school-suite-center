export type ChatMessage = {
  id: string;
  author: string;
  body: string;
  time: string;
  own?: boolean;
};

export type Conversation = {
  id: string;
  name: string;
  description: string;
  members: number;
  unread: number;
  messages: ChatMessage[];
};

export type CommunityPost = {
  id: string;
  author: string;
  role: string;
  audience: string;
  body: string;
  time: string;
  likes: number;
  comments: number;
  liked: boolean;
};

export type Meeting = {
  id: string;
  title: string;
  date: string;
  time: string;
  duration: string;
  attendees: string;
  room: string;
  status: "scheduled" | "cancelled";
};

export const initialConversations: Conversation[] = [
  {
    id: "leadership",
    name: "Leadership Team",
    description: "School leadership and coordinators",
    members: 8,
    unread: 2,
    messages: [
      { id: "lt-1", author: "Neha Kapoor", body: "Good morning. The weekly operations review is ready for everyone.", time: "09:12" },
      { id: "lt-2", author: "You", body: "Thanks, Neha. I will review the admission and finance updates before our call.", time: "09:16", own: true },
      { id: "lt-3", author: "Vikram Shah", body: "I have added the staffing summary as well. Please share any blockers here.", time: "09:24" },
    ],
  },
  {
    id: "admissions",
    name: "Admissions Team",
    description: "Enquiries, agents and enrolments",
    members: 14,
    unread: 1,
    messages: [
      { id: "ad-1", author: "Aarav Sharma", body: "Today's campus visits have been assigned to the counsellors.", time: "10:05" },
      { id: "ad-2", author: "Priya Nair", body: "The fee concession requests are ready for review in Agent Panel.", time: "10:18" },
    ],
  },
  {
    id: "finance",
    name: "Finance Desk",
    description: "Fees, receipts and settlements",
    members: 6,
    unread: 0,
    messages: [
      { id: "fd-1", author: "Karan Mehta", body: "The pending receipts have been reconciled for this week.", time: "Yesterday" },
      { id: "fd-2", author: "You", body: "Great. Please flag any unmatched bank entries before closing.", time: "Yesterday", own: true },
    ],
  },
  {
    id: "priya",
    name: "Priya Nair",
    description: "Admission counsellor",
    members: 2,
    unread: 0,
    messages: [
      { id: "pn-1", author: "Priya Nair", body: "Could we discuss the new parent enquiry process after lunch?", time: "Mon" },
      { id: "pn-2", author: "You", body: "Yes, 2:30 PM works for me.", time: "Mon", own: true },
    ],
  },
];

export const initialPosts: CommunityPost[] = [
  {
    id: "post-1",
    author: "Neha Kapoor",
    role: "Academic Coordinator",
    audience: "Whole school",
    body: "Our teachers shared some excellent project-based learning ideas this week. Please add your classroom highlights so every department can learn from them.",
    time: "25 min ago",
    likes: 18,
    comments: 4,
    liked: false,
  },
  {
    id: "post-2",
    author: "Vikram Shah",
    role: "HR Manager",
    audience: "Staff only",
    body: "The staff wellbeing session is open for registration. It will cover practical ways to balance busy academic schedules and protect focused work time.",
    time: "2 hr ago",
    likes: 12,
    comments: 2,
    liked: true,
  },
  {
    id: "post-3",
    author: "Aarav Sharma",
    role: "Admission Manager",
    audience: "Whole school",
    body: "Thank you to everyone who supported today's campus tours. Families appreciated meeting the subject teachers and seeing student work across the school.",
    time: "Yesterday",
    likes: 24,
    comments: 7,
    liked: false,
  },
];

export const initialMeetings: Meeting[] = [
  {
    id: "meeting-1",
    title: "Weekly operations review",
    date: "2026-12-10",
    time: "14:30",
    duration: "45 minutes",
    attendees: "Leadership Team",
    room: "operations-review",
    status: "scheduled",
  },
  {
    id: "meeting-2",
    title: "Admission follow-up planning",
    date: "2026-12-11",
    time: "10:00",
    duration: "30 minutes",
    attendees: "Admissions Team",
    room: "admission-planning",
    status: "scheduled",
  },
  {
    id: "meeting-3",
    title: "Academic council check-in",
    date: "2026-12-12",
    time: "11:30",
    duration: "60 minutes",
    attendees: "Academic Council",
    room: "academic-council",
    status: "scheduled",
  },
];

export function initials(name: string) {
  return name.split(" ").map((part) => part[0]).slice(0, 2).join("").toUpperCase();
}

export function formatMeetingDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return value;
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${day} ${months[month - 1]} ${year}`;
}

export function formatMeetingTime(value: string) {
  const [hours, minutes] = value.split(":").map(Number);
  if (hours === undefined || minutes === undefined || Number.isNaN(hours) || Number.isNaN(minutes)) return value;
  const suffix = hours >= 12 ? "PM" : "AM";
  const hour = hours % 12 || 12;
  return `${hour}:${String(minutes).padStart(2, "0")} ${suffix}`;
}

export function makeRoomCode(title: string) {
  const slug = title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  return `${slug || "staff-meeting"}-${Date.now().toString(36).slice(-4)}`;
}
