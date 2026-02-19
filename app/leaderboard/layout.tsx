import RequireAuth from "@/components/require-auth";

export default function LeaderboardLayout({ children }: { children: React.ReactNode }) {
    return <RequireAuth>{children}</RequireAuth>;
}
