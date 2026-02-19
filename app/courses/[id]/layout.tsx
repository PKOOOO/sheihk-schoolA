import RequireAuth from "@/components/require-auth";

export default function CourseDetailLayout({ children }: { children: React.ReactNode }) {
    return <RequireAuth>{children}</RequireAuth>;
}
