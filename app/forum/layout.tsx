import RequireAuth from "@/components/require-auth";

export default function ForumLayout({ children }: { children: React.ReactNode }) {
    return <RequireAuth>{children}</RequireAuth>;
}
